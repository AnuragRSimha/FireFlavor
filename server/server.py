from flask import *
from flask_cors import CORS
from setupTables import *
from werkzeug.security import *
from dishStaticOperations import dishes_bp
from userOperations import jwt, useroperations_bp
from uiInteractions import uiinteractions_bp
import os
import pandas as pd

app = Flask(__name__)
CORS(app)



basedir = os.path.abspath(os.path.dirname(__file__))
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///' + os.path.join(basedir, 'site.db')
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

app.config["JWT_SECRET_KEY"] = "jwt-secret-key-for-fire-flavor"


db.init_app(app)
jwt.init_app(app)

with app.app_context():
    db.create_all()
    if False:
        # Read the CSV file using pandas
        csv_file_path = 'dishes_dataset.csv'
        df = pd.read_csv(csv_file_path)

        for index, row in df.iterrows():
            new_food = Foods(
                category=row['category'],
                country=row['country'],
                dish_name=row['dish_name'],
                description=row['description'],
                ingredients=row['ingredients'],
                recipe=row['recipe'],
                timestamp=row['timestamp']
            )
            db.session.add(new_food)
        db.session.commit()

app.register_blueprint(dishes_bp)
app.register_blueprint(useroperations_bp)
app.register_blueprint(uiinteractions_bp)
    
if __name__ == '__main__':
    app.run(host='localhost', port=8080, debug=True)