from werkzeug.security import *
from flask import Blueprint, jsonify, request
from setupTables import db, User, LikeDislikeFood, Foods
from flask_jwt_extended import *
from recommeder import Recomender


uiinteractions_bp = Blueprint('uiinteractions', __name__)

recommender = Recomender()

@uiinteractions_bp.route('/likeordislike', methods=['POST'])
@jwt_required()
def likeOrDislike():
    data = request.get_json()
    foodId = data.get("foodId")
    action = data.get("action")
    current_user = get_jwt_identity()
    user = User.query.filter_by(email=current_user).first()

    if not foodId or action not in ['like', 'dislike']:
        return jsonify({"error": "Invalid data provided"}), 400

    interaction = LikeDislikeFood.query.filter_by(user_id=user.id, food_id=foodId).first()

    if interaction:
        if action == 'like':
            interaction.liked = True
            interaction.disliked = False
        else:
            interaction.liked = False
            interaction.disliked = True
    else:
        new_interaction = LikeDislikeFood(
            user_id=user.id,
            food_id=foodId,
            liked=(action == 'like'),
            disliked=(action == 'dislike')
        )
        db.session.add(new_interaction)

    try:
        db.session.commit()
        return jsonify({"message": f"Successfully {action}d the dish!"}), 200
    except Exception as e:
        db.session.rollback()
        return jsonify({"error": str(e)}), 500

@uiinteractions_bp.route('/getmylikesdislikes', methods=['GET'])
@jwt_required()
def getMyLikesDislikes():
    current_user = get_jwt_identity()
    user = User.query.filter_by(email=current_user).first()

    if not user:
        return jsonify({"error": "User not found"}), 404

    interactions = LikeDislikeFood.query.filter_by(user_id=user.id).all()
    
    result = []
    for interaction in interactions:
        result.append({
            'foodId': interaction.food_id,
            'liked': interaction.liked,
            'disliked': interaction.disliked
        })
    
    return jsonify(result), 200
    
@uiinteractions_bp.route('/getlikedislike', methods=['GET'])
def getlikedislike():
    likedislike = LikeDislikeFood.query.all()
    
    user_list = []
    for user in likedislike:
        user_list.append({
            'id': user.id,
            'userId': user.user_id,
            'foodId': user.food_id,
            'liked': user.liked,
            'disliked': user.disliked
        })
    return jsonify(user_list)

@uiinteractions_bp.route('/get_next_dish', methods=['POST'])
@jwt_required()
def get_next_dish():
    print("In Get Next Dish")
    data = request.get_json()
    curr_user = get_jwt_identity()
    user = User.query.filter_by(email=curr_user).first()
    print(data)

    current_dish_name = data['current_dish'].get('dishName') if isinstance(data['current_dish'], dict) else data['current_dish']
    food = Foods.query.filter_by(dish_name=current_dish_name).first()

    if not food:
        print(f"Warning: Current dish '{current_dish_name}' not found in database")
        return jsonify({"error": f"Dish '{current_dish_name}' not found"}), 404

    food_id = food.id

    new_interaction = LikeDislikeFood(
        user_id=user.id,
        food_id=food_id,
        liked=(data['liked'] == True),
        disliked=(data['liked'] == False)
    )
    db.session.add(new_interaction)

    try:
        db.session.commit()
    except Exception as e:
        db.session.rollback()
        print(f"Error saving interaction: {e}")
        return jsonify({"error": f"Failed to save interaction: {str(e)}"}), 500

    try:
        interactions = LikeDislikeFood.query.filter_by(user_id=user.id).all()

        liked_dishes_id = []
        disliked_dishes_id = []
        for interaction in interactions:
            if interaction.liked:
                liked_dishes_id.append(interaction.food_id)
            else:
                disliked_dishes_id.append(interaction.food_id)

        liked_dishes = []
        disliked_dishes = []
        for dish_id in liked_dishes_id:
            dish = Foods.query.filter_by(id=dish_id).first()
            if dish:
                liked_dishes.append(dish.dish_name)
        for dish_id in disliked_dishes_id:
            dish = Foods.query.filter_by(id=dish_id).first()
            if dish:
                disliked_dishes.append(dish.dish_name)

        suggested_dish = recommender.suggest(liked_dishes, disliked_dishes)
        print("Suggested Dish:", suggested_dish)

        if not suggested_dish:
            return jsonify({"error": "No suggestion available"}), 404

        suggested_dish_meta = Foods.query.filter_by(dish_name=suggested_dish).first()
        if not suggested_dish_meta:
            print(f"Warning: Suggested dish '{suggested_dish}' not found in database")
            return jsonify({"error": f"Suggested dish not found in database"}), 404

        return {
            'id': suggested_dish_meta.id,
            'dishName': suggested_dish_meta.dish_name,
            'description': suggested_dish_meta.description,
            'ingredients': suggested_dish_meta.ingredients
        }
    except Exception as e:
        print(f"Error in get_next_dish: {e}")
        return jsonify({"error": f"Error fetching next dish: {str(e)}"}), 500


@uiinteractions_bp.route('/get_random_dish', methods=['POST'])
@jwt_required()
def get_random_dish():
    print("In Get Random Dish")
    data = request.get_json()
    curr_user = get_jwt_identity()
    user = User.query.filter_by(email=curr_user).first()

    current_dish_name = data.get('current_dish', "")
    # if not current_dish_name:
    #     return jsonify({"error": "current_dish.dishName is required"}), 400

    if current_dish_name is None:
        current_dish_name = ""

    # Pick a random dish excluding the current one
    random_food = Foods.query.filter(Foods.dish_name != current_dish_name).order_by(db.func.random()).first()
    if not random_food:
        # Fall back to any dish if exclusion left none
        random_food = Foods.query.order_by(db.func.random()).first()
        if not random_food:
            return jsonify({"error": "No dishes available"}), 404

    return {
        'id': random_food.id,
        'dishName': random_food.dish_name,
        'description': random_food.description,
        'ingredients': random_food.ingredients
    }