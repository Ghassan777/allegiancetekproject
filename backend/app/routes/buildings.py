from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required
from app import db
from app.models import Admin, Building, ResidentialComplex
from app.utils.decorators import role_required, admin_required

buildings_bp = Blueprint('buildings', __name__)

@buildings_bp.route('/buildings', methods=['GET'])
@jwt_required()
@admin_required
def get_buildings():
    page = request.args.get('page', 1, type=int)
    per_page = request.args.get('per_page', 10, type=int)
    complex_id = request.args.get('complex_id', type=int)
    
    query = Building.query
    
    if complex_id:
        query = query.filter_by(complex_id=complex_id)
    
    paginated = query.order_by(Building.created_at.desc()).paginate(
        page=page, per_page=per_page, error_out=False
    )
    
    return jsonify({
        'buildings': [b.to_dict() for b in paginated.items],
        'total': paginated.total,
        'pages': paginated.pages,
        'current_page': page,
        'per_page': per_page
    }), 200


@buildings_bp.route('/buildings', methods=['POST'])
@jwt_required()
@role_required('super_admin', 'complex_admin')
def create_building():
    data = request.get_json()
    
    if not data:
        return jsonify({'error': 'No data provided'}), 400
    
    if not data.get('name'):
        return jsonify({'error': 'name is required'}), 400
    if not data.get('complex_id'):
        return jsonify({'error': 'complex_id is required'}), 400
    
    complex_obj = ResidentialComplex.query.get(data['complex_id'])
    if not complex_obj:
        return jsonify({'error': 'Residential complex not found'}), 404
    
    admin_id = data.get('admin_id')
    
    if data.get('create_admin') and data.get('admin_email'):
        if Admin.query.filter_by(email=data['admin_email']).first():
            return jsonify({'error': 'Admin email already exists'}), 409
        
        new_admin = Admin(
            civility=data.get('admin_civility'),
            first_name=data.get('admin_first_name', 'Building'),
            last_name=data.get('admin_last_name', 'Admin'),
            email=data['admin_email'],
            phone=data.get('admin_phone'),
            role='building_admin',
            status='active'
        )
        new_admin.set_password(data.get('admin_password', 'defaultpassword123'))
        
        db.session.add(new_admin)
        db.session.flush()
        admin_id = new_admin.id
    
    new_building = Building(
        name=data['name'],
        complex_id=data['complex_id'],
        admin_id=admin_id
    )
    
    db.session.add(new_building)
    db.session.commit()
    
    return jsonify({
        'message': 'Building created successfully',
        'building': new_building.to_dict()
    }), 201


@buildings_bp.route('/buildings/<int:id>', methods=['DELETE'])
@jwt_required()
@role_required('super_admin', 'complex_admin')
def delete_building(id):
    building = Building.query.get_or_404(id)
    
    db.session.delete(building)
    db.session.commit()
    
    return jsonify({'message': 'Building deleted successfully'}), 200


@buildings_bp.route('/buildings/<int:id>', methods=['GET'])
@jwt_required()
@admin_required
def get_building(id):
    building = Building.query.get_or_404(id)
    return jsonify({'building': building.to_dict()}), 200
