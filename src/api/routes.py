"""
This module takes care of starting the API Server, Loading the DB and Adding the endpoints
"""
from flask import Flask, request, jsonify, url_for, Blueprint
from api.models import db, User
from api.utils import generate_sitemap, APIException
from flask_cors import CORS
from flask_jwt_extended import create_access_token, get_jwt_identity, jwt_required

api = Blueprint('api', __name__)

# Allow CORS requests to this API
CORS(api)


@api.route('/register', methods=['POST'])
def register():
    body = request.get_json()
    email = body.get('email')
    password = body.get('password')

    if not email or not password:
        raise APIException('Email and password are required', status_code=400)

    if email:
        existing_user = User.query.filter_by(email=email).first()
        if existing_user:
            raise APIException('User already exists', status_code=400)

    try:
        import uuid
        user_id = str(uuid.uuid4())
        user = User(id=user_id, email=email, password=password, is_active=True)
        db.session.add(user)
        db.session.commit()
    except Exception as e:
        db.session.rollback()
        raise APIException(e, status_code=500)

    return jsonify({'message': 'User registered successfully'}), 201

@api.route('/login', methods=['POST'])
def login():
    body = request.get_json()
    email = body.get('email')
    password = body.get('password')

    if not email or not password:
        raise APIException('Email and password are required', status_code=400)

    user = User.query.filter_by(email=email).first()
    if not user:
        raise APIException('Invalid email', status_code=401)
    
    if password != user.password:
        raise APIException('Invalid password', status_code=401)
    
    access_token = create_access_token(identity=user.id)
    return jsonify({'access_token': access_token}), 200

@api.route('/protected', methods=['GET'])
@jwt_required()
def protected():
    current_user_id = get_jwt_identity()
    user = User.query.get(current_user_id)
    
    if not user:
        raise APIException('Authentication failed', status_code=404)

    return jsonify({'email': user.email}), 200
