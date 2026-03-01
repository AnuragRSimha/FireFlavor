from werkzeug.security import *
from flask import Blueprint, jsonify, request
from setupTables import db, User, TokenBlocklist
from flask_jwt_extended import *
from setupTables import db, User, TokenBlocklist, LikeDislikeFood

jwt = JWTManager()

useroperations_bp = Blueprint('useroperations', __name__)

@useroperations_bp.route('/signup', methods=['POST'])
def signup():
    data = request.get_json()
    favFoods = None
    allergies = None

    if isinstance(data, list):
        data = data[0] if len(data) > 0 else {}

    if not data or not data.get('email') or not data.get('password'):
        return jsonify({"error": "Email and password required"}), 400
    
    if data.get('favoriteFoods') or data.get('allergies'):
        favFoods = data.get("favoriteFoods")
        allergies = data.get("allergies")

    if User.query.filter_by(email=data['email']).first():
        return jsonify({"error": "User already exists"}), 409

    new_user = User(email=data.get('email'), firstname=data['firstName'], lastname=data['lastName'], favoriteFoods=favFoods, allergies=allergies)
    new_user.set_password(data['password'])

    try:
        db.session.add(new_user)
        db.session.commit()
        return jsonify({"message": "User created successfully", "user_id": new_user.id}), 201
    except Exception as e:
        db.session.rollback()
        return jsonify({"error": str(e)}), 500

@useroperations_bp.route('/savedata', methods=['POST'])
@jwt_required()
def savedata():
    data = request.get_json()
    current_user_email = get_jwt_identity() 
    user = User.query.filter_by(email=current_user_email).first()

    if not user:
        return jsonify({"error": "User not found"}), 404

    if 'favoriteFoods' in data:
        user.favoriteFoods = data.get('favoriteFoods')
    if 'allergies' in data:
        user.allergies = data.get('allergies')

    try:
        db.session.commit()
        # Return the updated user info directly in the success response
        return jsonify({
            "message": "User preferences updated successfully",
            "user": {
                "firstName": user.firstname,
                "lastName": user.lastname,
                "email": user.email,
                "allergies": user.allergies,
                "favoriteFoods": user.favoriteFoods
            }
        }), 200
    except Exception as e:
        db.session.rollback()
        return jsonify({"error": str(e)}), 500

@useroperations_bp.route('/getusers', methods=['GET'])
def get_users():
    users = User.query.all()
    
    user_list = []
    for user in users:
        user_list.append({
            'id': user.id,
            'firstName': user.firstname,
            'lastName': user.lastname,
            'email': user.email,
            "favoriteFoods": user.favoriteFoods,
            "allergies": user.allergies
        })
    return jsonify(user_list)

@useroperations_bp.route('/login', methods=['POST'])
def login():
    data = request.get_json()
    if isinstance(data, list):
        data = data[0] if len(data) > 0 else {}
    user = User.query.filter_by(email=data['email']).first()
    if user and check_password_hash(user.password_hash, data['password']):
        access_token = create_access_token(identity=user.email)
        return jsonify({
            'message': 'Login successful',
            'access_token': access_token
        }), 200
    else:
        return jsonify({'message': 'Invalid username or password'}), 401
    
@useroperations_bp.route('/verifytoken', methods=['GET'])
@jwt_required()
def verify_token():
    current_user_email = get_jwt_identity() 
    user = User.query.filter_by(email=current_user_email).first()
    
    if user:
        return jsonify({
            "logged_in": True,
            "user": {
                "firstName": user.firstname,
                "lastName": user.lastname,
                "email": user.email,
                "allergies": user.allergies,
                "favoriteFoods": user.favoriteFoods
            }
        }), 200
    return jsonify({"logged_in": False}), 401

@jwt.token_in_blocklist_loader
def check_if_token_revocated(jwt_header, jwt_payload: dict):
    jti = jwt_payload["jti"]
    token = db.session.query(TokenBlocklist.id).filter_by(jti=jti).scalar()
    return token is not None

@useroperations_bp.route('/logout', methods=['DELETE'])
@jwt_required()
def logout():
    jti = get_jwt()["jti"]
    db.session.add(TokenBlocklist(jti=jti))
    db.session.commit()
    return jsonify({"message": "Access token revoked"}), 200  


@useroperations_bp.route('/delete', methods=['DELETE'])
@jwt_required()
def delete_user():
    current_user_email = get_jwt_identity() 
    jti = get_jwt()["jti"] 
    user = User.query.filter_by(email=current_user_email).first()
    
    if not user:
        return jsonify({"error": "User not found"}), 404
        
    try:
        LikeDislikeFood.query.filter_by(user_id=user.id).delete()
        db.session.delete(user)
        db.session.add(TokenBlocklist(jti=jti))
        db.session.commit()
        return jsonify({"message": "User deleted and token revoked successfully"}), 200
        
    except Exception as e:
        db.session.rollback()
        return jsonify({"error": str(e)}), 500