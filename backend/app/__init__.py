from flask import Flask
from flask_sqlalchemy import SQLAlchemy
from flask_jwt_extended import JWTManager
from flask_cors import CORS
from config import Config

db = SQLAlchemy()
jwt = JWTManager()

def create_app():
    app = Flask(__name__)
    app.config.from_object(Config)
    
    db.init_app(app)
    jwt.init_app(app)
    CORS(app, resources={r"/api/*": {"origins": "*"}}, supports_credentials=True)
    
    from app.routes.auth import auth_bp
    from app.routes.admins import admins_bp
    from app.routes.complexes import complexes_bp
    from app.routes.buildings import buildings_bp
    
    app.register_blueprint(auth_bp, url_prefix='/api')
    app.register_blueprint(admins_bp, url_prefix='/api')
    app.register_blueprint(complexes_bp, url_prefix='/api')
    app.register_blueprint(buildings_bp, url_prefix='/api')
    
    return app
