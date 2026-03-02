import random
import pandas as pd
from flask import Blueprint, jsonify, request
from setupTables import db, Foods

dishes_bp = Blueprint('dishes', __name__)

@dishes_bp.route('/getdishes', methods=['GET'])
def get_dishes():
    try:
        foods = Foods.query.all()
        food_list = [{
            "id": food.id,
            "category": food.category,
            "country": food.country,
            "description": food.description,
            "dish_name": food.dish_name,
            "ingredients": food.ingredients,
            "recipe": food.recipe,
            "timestamp": food.timestamp
        } for food in foods]
        return jsonify(food_list)
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@dishes_bp.route('/getdishbyid/<int:dish_id>', methods=['GET'])
def get_dish_by_id(dish_id):
    try:
        food = Foods.query.get(dish_id)
        if food:
            return jsonify({
                "id": food.id,
                "category": food.category,
                "country": food.country,
                "description": food.description,
                "dish_name": food.dish_name,
                "ingredients": food.ingredients,
                "recipe": food.recipe,
                "timestamp": food.timestamp
            }), 200
        else:
            return jsonify({"message": "Dish not found"}), 404
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@dishes_bp.route('/storedishes', methods=['GET'])
def store_dishes():
    try:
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
        return jsonify({"message": "Database updated successfully!"}), 201
    except FileNotFoundError:
        return jsonify({"message": "File not found!"}), 404
    except Exception as e:
        db.session.rollback()
        return jsonify({"error": str(e)}), 500

@dishes_bp.route('/randomdish', methods=['GET'])
def getRandomDish():
    try:
        idTuple = db.session.query(Foods.id).all()
        if not idTuple:
            return jsonify({"message": "No dishes found in the database."}), 404
        
        food_ids = [i[0] for i in idTuple]
        random_id = random.choice(food_ids)
        random_food = Foods.query.get(random_id)
        
        return jsonify({
            "id": random_food.id,
            "category": random_food.category,
            "country": random_food.country,
            "description": random_food.description,
            "dish_name": random_food.dish_name,
            "ingredients": random_food.ingredients,
            "recipe": random_food.recipe,
            "timestamp": random_food.timestamp
        }), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 500