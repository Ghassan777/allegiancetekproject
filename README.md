AllegianceTek Full-Stack Application

This is my solution for the AllegianceTek developer assessment. I built a full stack app with Flask backend and Angular frontend.

What it does:
- Login system with JWT tokens
- Manage admins (super admin, complex admin, building admin)
- Manage residential complexes
- Manage buildings within complexes
- Role based access control

Tech Stack:
- Backend: Flask, Flask-SQLAlchemy, Flask-JWT-Extended, PyMySQL
- Frontend: Angular 19
- Database: MySQL

How to run:

1. Database Setup
   Start mysql and run: CREATE DATABASE allegiancetek_db;

2. Backend Setup
   cd backend
   python3 -m venv venv
   source venv/bin/activate
   pip install -r requirments.txt
   python run.py
   
   Server runs on http://localhost:5001

3. Frontend Setup
   cd frontend/allegiancetek-app
   npm install
   ng serve
   
   App runs on http://localhost:4200

Login Credentials:
   Email: admin@allegiancetek.com
   Password: admin123

API Endpoints:
   POST /api/login - login and get JWT token
   GET /api/admins - get all admins (needs auth)
   POST /api/admins - create admin (super admin only)
   GET /api/complexes - get all complexes
   POST /api/complexes - create complex
   GET /api/buildings - get all buildings
   POST /api/buildings - create building
   DELETE /api/buildings/:id - delete building

User Roles:
   super_admin - can do everything
   complex_admin - can manage complexes and buildings
   building_admin - can only view stuff

Notes:
   - I used port 5001 for the backend because port 5000 was taken by AirPlay on my Mac
   - The frontend environment file has the API URL configured
   - JWT tokens expire after a while, just login again if that happens
   - Make sure MySQL is running before starting the backend

Folder Structure:
   backend/
      app/
         models/ - database models
         routes/ - API endpoints
         utils/ - helper functions like decorators
      config.py - configuration
      run.py - main entry point
   
   frontend/
      allegiancetek-app/
         src/app/
            components/ - UI components
            services/ - API calls
            guards/ - route protection
            interceptors/ - adds JWT to requests

I used the Postman collection to test the API. Import AllegianceTek_API.postman_collection.json into Postman.
