from werkzeug.security import *
from flask import Blueprint, jsonify, request
from setuptables import db, User, LikeDislikeFood
from flask_jwt_extended import *

uiinteractions_bp = Blueprint('uiinteractions', __name__)

@uiinteractions_bp.route('/likeordislike', methods=['POST'])
@jwt_required()
def likeOrDislike():
    data = request.get_json()
    foodId = data.get("foodId")
    action = data.get("action")
    current_user = get_jwt_identity()
    user = User.query.filter_by(username=current_user).first()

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
            'User ID': user.user_id,
            'Food ID': user.food_id,
            'Liked': user.liked,
            'Disliked': user.disliked
        })
    return jsonify(user_list)