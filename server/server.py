from flask import *
from flask_cors import CORS
from setup_tables import *
from werkzeug.security import *
from dish_static_operations import dishes_bp
from user_operations import jwt, useroperations_bp
from ui_interactions import uiinteractions_bp
import os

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

app.register_blueprint(dishes_bp)
app.register_blueprint(useroperations_bp)
app.register_blueprint(uiinteractions_bp)
    
if __name__ == '__main__':
    app.run(host='localhost', port=8080, debug=True)