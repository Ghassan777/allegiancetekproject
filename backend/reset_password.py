from app import create_app, db
from app.models import Admin

app = create_app()
with app.app_context():
    admin = Admin.query.filter_by(email='admin@allegiancetek.com').first()
    if admin:
        print(f'Admin found: {admin.email}')
        print(f'Role: {admin.role}')
        print(f'Status: {admin.status}')
        admin.set_password('admin123')
        db.session.commit()
        print('Password has been reset to admin123')
    else:
        print('Admin not found - creating one...')
        new_admin = Admin(
            civility='Mr',
            first_name='Super',
            last_name='Admin',
            email='admin@allegiancetek.com',
            phone='1234567890',
            role='super_admin',
            status='active'
        )
        new_admin.set_password('admin123')
        db.session.add(new_admin)
        db.session.commit()
        print('Super admin created successfully')
