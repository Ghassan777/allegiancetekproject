from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required
from app import db
from app.models import Admin, ResidentialComplex
from app.utils.decorators import role_required, admin_required

complexes_bp = Blueprint('complexes', __name__)

@complexes_bp.route('/complexes', methods=['GET'])
@jwt_required()
@admin_required
def get_complexes():
    page = request.args.get('page', 1, type=int)
    per_page = request.args.get('per_page', 10, type=int)
    search = request.args.get('search', '')
    
    query = ResidentialComplex.query
    
    if search:
        search_filter = '%' + search + '%'
        query = query.filter(
            db.or_(
                ResidentialComplex.identity.ilike(search_filter),
                ResidentialComplex.address.ilike(search_filter)
            )
        )
    
    paginated = query.order_by(ResidentialComplex.created_at.desc()).paginate(
        page=page, per_page=per_page, error_out=False
    )
    
    return jsonify({
        'complexes': [c.to_dict(include_buildings=True) for c in paginated.items],
        'total': paginated.total,
        'pages': paginated.pages,
        'current_page': page,
        'per_page': per_page
    }), 200


@complexes_bp.route('/complexes', methods=['POST'])
@jwt_required()
@role_required('super_admin', 'complex_admin')
def create_complex():
    data = request.get_json()
    
    if not data:
        return jsonify({'error': 'No data provided'}), 400
    
    if not data.get('identity'):
        return jsonify({'error': 'identity is required'}), 400
    
    admin_id = data.get('admin_id')
    
    if data.get('create_admin') and data.get('admin_email'):
        if Admin.query.filter_by(email=data['admin_email']).first():
            return jsonify({'error': 'Admin email already exists'}), 409
        
        new_admin = Admin(
            civility=data.get('admin_civility'),
            first_name=data.get('admin_first_name', 'Complex'),
            last_name=data.get('admin_last_name', 'Admin'),
            email=data['admin_email'],
            phone=data.get('admin_phone'),
            role='complex_admin',
            status='active'
        )
        new_admin.set_password(data.get('admin_password', 'defaultpassword123'))
        
        db.session.add(new_admin)
        db.session.flush()
        admin_id = new_admin.id
    
    new_complex = ResidentialComplex(
        identity=data['identity'],
        address=data.get('address'),
        campaign_info=data.get('campaign_info'),
        admin_id=admin_id
    )
    
    db.session.add(new_complex)
    db.session.commit()
    
    return jsonify({
        'message': 'Residential complex created successfully',
        'complex': new_complex.to_dict()
    }), 201


@complexes_bp.route('/complexes/<int:id>', methods=['GET'])
@jwt_required()
@admin_required
def get_complex(id):
    complex_obj = ResidentialComplex.query.get_or_404(id)
    return jsonify({'complex': complex_obj.to_dict(include_buildings=True)}), 200
