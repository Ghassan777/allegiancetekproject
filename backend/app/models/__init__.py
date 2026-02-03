from app import db
from werkzeug.security import generate_password_hash, check_password_hash
from datetime import datetime

class Admin(db.Model):
    __tablename__ = 'admins'
    
    id = db.Column(db.Integer, primary_key=True)
    civility = db.Column(db.String(10))
    first_name = db.Column(db.String(100), nullable=False)
    last_name = db.Column(db.String(100), nullable=False)
    email = db.Column(db.String(255), unique=True, nullable=False)
    phone = db.Column(db.String(20))
    role = db.Column(db.Enum('super_admin', 'complex_admin', 'building_admin'), nullable=False)
    status = db.Column(db.Enum('active', 'inactive'), default='active')
    password = db.Column(db.String(255), nullable=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    
    complexes = db.relationship('ResidentialComplex', backref='admin', lazy=True)
    buildings = db.relationship('Building', backref='admin', lazy=True)
    
    def set_password(self, password):
        self.password = generate_password_hash(password)
    
    def check_password(self, password):
        return check_password_hash(self.password, password)
    
    def to_dict(self):
        return {
            'id': self.id,
            'civility': self.civility,
            'first_name': self.first_name,
            'last_name': self.last_name,
            'email': self.email,
            'phone': self.phone,
            'role': self.role,
            'status': self.status,
            'created_at': self.created_at.isoformat() if self.created_at else None
        }


class ResidentialComplex(db.Model):
    __tablename__ = 'residential_complexes'
    
    id = db.Column(db.Integer, primary_key=True)
    identity = db.Column(db.String(255), nullable=False)
    address = db.Column(db.Text)
    campaign_info = db.Column(db.Text)
    admin_id = db.Column(db.Integer, db.ForeignKey('admins.id'))
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    
    buildings = db.relationship('Building', backref='complex', lazy=True, cascade='all, delete-orphan')
    
    def to_dict(self, include_buildings=False):
        data = {
            'id': self.id,
            'identity': self.identity,
            'address': self.address,
            'campaign_info': self.campaign_info,
            'admin_id': self.admin_id,
            'admin': self.admin.to_dict() if self.admin else None,
            'created_at': self.created_at.isoformat() if self.created_at else None
        }
        if include_buildings:
            data['buildings'] = [b.to_dict() for b in self.buildings]
        return data


class Building(db.Model):
    __tablename__ = 'buildings'
    
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(255), nullable=False)
    complex_id = db.Column(db.Integer, db.ForeignKey('residential_complexes.id'), nullable=False)
    admin_id = db.Column(db.Integer, db.ForeignKey('admins.id'))
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    
    def to_dict(self):
        return {
            'id': self.id,
            'name': self.name,
            'complex_id': self.complex_id,
            'complex': self.complex.identity if self.complex else None,
            'admin_id': self.admin_id,
            'admin': self.admin.to_dict() if self.admin else None,
            'created_at': self.created_at.isoformat() if self.created_at else None
        }
