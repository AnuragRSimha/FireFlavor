from werkzeug.security import *
from flask import Blueprint, jsonify, request
from setup_tables import db, User, LikeDislikeFood
from flask_jwt_extended import *

uiinteractions_bp = Blueprint('uiinteractions', __name__)

@uiinteractions_bp.route('/likeordislike', methods=['POST'])
@jwt_required()
def likeOrDislike():
    data = request.get_json()
    foodId = data.get("food_id")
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
    
@uiinteractions_bp.route('/getlikedislike', methods=['GET'])
def getlikedislike():
    likedislike = LikeDislikeFood.query.all()
    
    user_list = []
    for user in likedislike:
        user_list.append({
            'id': user.id,
            'user_id': user.user_id,
            'food_id': user.food_id,
            'liked': user.liked,
            'disliked': user.disliked
        })
    return jsonify(user_list)