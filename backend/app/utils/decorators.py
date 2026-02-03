from functools import wraps
from flask import jsonify
from flask_jwt_extended import get_jwt_identity, verify_jwt_in_request
from app.models import Admin

def role_required(*roles):
    def decorator(fn):
        @wraps(fn)
        def wrapper(*args, **kwargs):
            verify_jwt_in_request()
            current_user_id = get_jwt_identity()
            admin = Admin.query.get(current_user_id)
            
            if not admin:
                return jsonify({'error': 'User not found'}), 404
            
            if admin.status != 'active':
                return jsonify({'error': 'Account is inactive'}), 403
            
            if admin.role not in roles:
                return jsonify({'error': 'Insufficient permissions'}), 403
            
            return fn(*args, **kwargs)
        return wrapper
    return decorator


def admin_required(fn):
    @wraps(fn)
    def wrapper(*args, **kwargs):
        verify_jwt_in_request()
        current_user_id = get_jwt_identity()
        admin = Admin.query.get(current_user_id)
        
        if not admin:
            return jsonify({'error': 'User not found'}), 404
        
        if admin.status != 'active':
            return jsonify({'error': 'Account is inactive'}), 403
        
        return fn(*args, **kwargs)
    return wrapper
