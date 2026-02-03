from flask import Blueprint, request, jsonify
from flask_jwt_extended import create_access_token
from app.models import Admin

auth_bp = Blueprint('auth', __name__)

@auth_bp.route('/login', methods=['POST'])
def login():
    data = request.get_json()
    
    if not data:
        return jsonify({'error': 'No data provided'}), 400
    
    email = data.get('email')
    password = data.get('password')
    
    if not email or not password:
        return jsonify({'error': 'Email and password are required'}), 400
    
    admin = Admin.query.filter_by(email=email).first()
    
    if not admin:
        return jsonify({'error': 'Invalid email or password'}), 401
    
    if not admin.check_password(password):
        return jsonify({'error': 'Invalid email or password'}), 401
    
    if admin.status != 'active':
        return jsonify({'error': 'Account is inactive'}), 403
    
    access_token = create_access_token(identity=admin.id)
    
    return jsonify({
        'message': 'Login successful',
        'token': access_token,
        'user': admin.to_dict()
    }), 200
