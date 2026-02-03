from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from app import db
from app.models import Admin
from app.utils.decorators import role_required, admin_required

admins_bp = Blueprint('admins', __name__)

@admins_bp.route('/admins', methods=['GET'])
@jwt_required()
@admin_required
def get_admins():
    search = request.args.get('search', '')
    page = request.args.get('page', 1, type=int)
    per_page = request.args.get('per_page', 10, type=int)
    
    query = Admin.query
    
    if search:
        search_filter = '%' + search + '%'
        query = query.filter(
            db.or_(
                Admin.first_name.ilike(search_filter),
                Admin.last_name.ilike(search_filter),
                Admin.email.ilike(search_filter),
                Admin.phone.ilike(search_filter)
            )
        )
    
    paginated = query.order_by(Admin.created_at.desc()).paginate(
        page=page, per_page=per_page, error_out=False
    )
    
    return jsonify({
        'admins': [admin.to_dict() for admin in paginated.items],
        'total': paginated.total,
        'pages': paginated.pages,
        'current_page': page,
        'per_page': per_page
    }), 200


@admins_bp.route('/admins', methods=['POST'])
@jwt_required()
@role_required('super_admin')
def create_admin():
    data = request.get_json()
    
    if not data:
        return jsonify({'error': 'No data provided'}), 400
    
    required_fields = ['first_name', 'last_name', 'email', 'password', 'role']
    for field in required_fields:
        if not data.get(field):
            return jsonify({'error': field + ' is required'}), 400
    
    if Admin.query.filter_by(email=data['email']).first():
        return jsonify({'error': 'Email already exists'}), 409
    
    valid_roles = ['super_admin', 'complex_admin', 'building_admin']
    if data['role'] not in valid_roles:
        return jsonify({'error': 'Invalid role'}), 400
    
    new_admin = Admin(
        civility=data.get('civility'),
        first_name=data['first_name'],
        last_name=data['last_name'],
        email=data['email'],
        phone=data.get('phone'),
        role=data['role'],
        status=data.get('status', 'active')
    )
    new_admin.set_password(data['password'])
    
    db.session.add(new_admin)
    db.session.commit()
    
    return jsonify({
        'message': 'Admin created successfully',
        'admin': new_admin.to_dict()
    }), 201


@admins_bp.route('/admins/<int:id>', methods=['GET'])
@jwt_required()
@admin_required
def get_admin(id):
    admin = Admin.query.get_or_404(id)
    return jsonify({'admin': admin.to_dict()}), 200
