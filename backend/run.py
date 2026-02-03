from app import create_app, db
from app.models import Admin

app = create_app()

def update_super_admin_password():
    with app.app_context():
        admin = Admin.query.filter_by(email='admin@allegiancetek.com').first()
        if admin:
            admin.set_password('admin123')
            db.session.commit()
            print('Super admin password updated successfully!')
        else:
            print('Super admin not found.')

if __name__ == '__main__':
    app.run(debug=True, port=5001)
