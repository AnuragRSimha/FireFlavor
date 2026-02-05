from flask import *
import pandas as pd
from flask import Flask, jsonify, request
from flask_sqlalchemy import SQLAlchemy
from werkzeug.security import *
from flask_jwt_extended import *
import os

app = Flask(__name__)

basedir = os.path.abspath(os.path.dirname(__file__))
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///' + os.path.join(basedir, 'site.db')
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

app.config["JWT_SECRET_KEY"] = "jwt-secret-key-for-fire-flavor" 
jwt = JWTManager(app)

db = SQLAlchemy(app)

class User(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    username = db.Column(db.String(80), unique=True, nullable=False)
    firstname = db.Column(db.String(80), nullable=False)
    lastname = db.Column(db.String(80), nullable=False)
    email = db.Column(db.String(120), unique=True, nullable=False)
    password_hash = db.Column(db.String(128))

    def set_password(self, password):
        self.password_hash = generate_password_hash(password)

class Foods(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    category = db.Column(db.String(80))
    country = db.Column(db.String(80))
    description = db.Column(db.String(80))
    dish_name = db.Column(db.String(120))
    ingredients = db.Column(db.String(120))
    recipe = db.Column(db.String(2000))
    timestamp = db.Column(db.String(80))

class TokenBlocklist(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    jti = db.Column(db.String(36), nullable=False, index=True)
    created_at = db.Column(db.DateTime, server_default=db.func.now(), nullable=False)

with app.app_context():
    db.create_all()

@app.route('/getdishes', methods=['GET'])
def get_dishes():
    try:
        foods = Foods.query.all()
        food_list = []
        for food in foods:
            food_list.append({
                "id": food.id,
                "category": food.category,
                "country": food.country,
                "description": food.description,
                "dish_name": food.dish_name,
                "ingredients": food.ingredients,
                "recipe": food.recipe,
                "timestamp": food.timestamp
            })
            
        return jsonify(food_list)
    
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/storedishes', methods = ['GET'])
def store_dishes():
    try:
        print("Seeding database from CSV...")
        df = pd.read_csv('dishes_dataset.csv')
        df = df.where(pd.notnull(df), None)
        for _, row in df.iterrows():
            new_food = Foods(
                category=row['category'],
                country=row['country'],
                description=row['description'],
                dish_name=row['dish_name'],
                ingredients=row['ingredients'],
                recipe=row['recipe'],
                timestamp=row['timestamp']
            )
            db.session.add(new_food)
        db.session.commit()
        return jsonify({"message":"Database updated successfully!"}), 201
            
    except FileNotFoundError:
        return jsonify({"message":"File not found!"}), 404
    except Exception as e:
        db.session.rollback()
        return jsonify({"error": str(e)}), 500

@app.route('/signup', methods=['POST'])
def signup():
    data = request.get_json()

    if not data or not data.get('username') or not data.get('password'):
        return jsonify({"error": "Username and password required"}), 400
    
    if User.query.filter_by(username=data['username']).first():
        return jsonify({"error": "Username already exists"}), 409

    new_user = User(username=data['username'], email=data.get('email'), firstname=data['firstname'], lastname=data['lastname'])
    new_user.set_password(data['password'])

    try:
        db.session.add(new_user)
        db.session.commit()
        return jsonify({"message": "User created successfully", "user_id": new_user.id}), 201
    except Exception as e:
        db.session.rollback()
        return jsonify({"error": str(e)}), 500

@app.route('/getusers', methods=['GET'])
def get_users():
    users = User.query.all()
    
    user_list = []
    for user in users:
        user_list.append({
            'id': user.id,
            'username': user.username,
            'firstname': user.firstname,
            'lastname': user.lastname,
            'email': user.email,
            'password': user.password_hash
        })
    return jsonify(user_list)

@app.route('/login', methods=['POST'])
def login():
    data = request.get_json()
    user = User.query.filter_by(username=data['username']).first()
    if user and check_password_hash(user.password_hash, data['password']):
        access_token = create_access_token(identity=user.username)
        return jsonify({
            'message': 'Login successful',
            'access_token': access_token
        }), 200
    else:
        return jsonify({'message': 'Invalid username or password'}), 401
    
@app.route('/verifytoken', methods=['GET'])
@jwt_required()
def verify_token():
    current_user_username = get_jwt_identity()
    user = User.query.filter_by(username=current_user_username).first()
    
    if user:
        return jsonify({
            "logged_in": True,
            "user": {
                "username": user.username,
                "firstname": user.firstname,
                "lastname": user.lastname,
                "email": user.email
            }
        }), 200
    return jsonify({"logged_in": False}), 401

@jwt.token_in_blocklist_loader
def check_if_token_revocated(jwt_header, jwt_payload: dict):
    jti = jwt_payload["jti"]
    token = db.session.query(TokenBlocklist.id).filter_by(jti=jti).scalar()
    return token is not None

@app.route('/logout', methods=['DELETE'])
@jwt_required()
def logout():
    jti = get_jwt()["jti"]
    db.session.add(TokenBlocklist(jti=jti))
    db.session.commit()
    return jsonify({"msg": "Access token revoked"}), 200
            

if __name__ == '__main__':
    app.run(host='localhost', port=8080, debug=True)