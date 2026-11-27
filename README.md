# Experiment 9 - User Authentication (Node.js, Express.js, MongoDB, JWT)

A web app with register, login and logout. Passwords are hashed with bcrypt and login gives a JWT token, which is needed to open the protected profile route.

## Technologies
Node.js, Express.js, MongoDB (Mongoose), bcryptjs, JSON Web Token (JWT), Bootstrap 5

## How to run
1. Install and start MongoDB (or use a free MongoDB Atlas database).
2. Create a `.env` file in this folder:
```
PORT=3000
MONGO_URI=mongodb://127.0.0.1:27017/authdb
JWT_SECRET=mysecretkey123
```
3. Run:
```
npm install
npm start
```
4. Open http://localhost:3000

## API routes
| Method | URL | Description |
|--------|-----|-------------|
| POST | /api/register | Create a new user |
| POST | /api/login | Login and get a token |
| GET | /api/profile | Get user details (token required) |

Logout is done in the browser by removing the token from local storage.

## Author
Hardik Yadav | Roll No: J250212068 | GitHub: techieboi
