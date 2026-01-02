# Simple Blog App (CRUD + Relationships)

A simple **blog backend** built with **Node.js, Express.js, MongoDB, and Mongoose**.  
This project supports **user authentication**, and full **CRUD operations for posts** with author relationships.

---

## Features

### Authentication
- User signup (`POST /api/auth/signup`)
- User login (`POST /api/auth/login`)
- JWT-based authentication
- Protected routes for creating, updating, and deleting posts

### Posts
- Create post (`POST /api/posts`) – protected
- Get all posts (`GET /api/posts`) – public
- Get single post by ID (`GET /api/posts/:id`) – public
- Update post (`PUT /api/posts/:id`) – protected, only author
- Delete post (`DELETE /api/posts/:id`) – protected, only author
- Author info populated in posts (name & email)

---

## Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT (jsonwebtoken)
- bcryptjs

---

