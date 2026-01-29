# 📚 Instant Connect - API Documentation

Complete REST API reference for Instant Connect backend.

## Base URL
```
http://localhost:5000
```

## Content Type
All requests and responses use `application/json`

---

## 🔐 Authentication Endpoints

### Register New User
```http
POST /api/auth/register
```

**Request Body:**
```json
{
  "username": "string",
  "email": "string",
  "password": "string",
  "name": "string"
}
```

**Response (201):**
```json
{
  "success": true,
  "userId": "uuid"
}
```

**Example:**
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "john_doe",
    "email": "john@example.com",
    "password": "secure123",
    "name": "John Doe"
  }'
```

---

### Login
```http
POST /api/auth/login
```

**Request Body:**
```json
{
  "email": "string",
  "password": "string"
}
```

**Response (200):**
```json
{
  "success": true,
  "user": {
    "id": "uuid",
    "username": "string",
    "email": "string",
    "name": "string",
    "bio": "string",
    "avatar_url": "string"
  }
}
```

**Example:**
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "secure123"
  }'
```

---

## 👥 User Endpoints

### Get All Users
```http
GET /api/users
```

**Response (200):**
```json
[
  {
    "id": "uuid",
    "name": "string",
    "bio": "string",
    "avatar_url": "string",
    "location": "string",
    "latitude": 0.0,
    "longitude": 0.0,
    "created_at": "ISO-8601"
  }
]
```

**Example:**
```bash
curl http://localhost:5000/api/users
```

---

### Get User Profile
```http
GET /api/users/:id
```

**Response (200):**
```json
{
  "id": "uuid",
  "username": "string",
  "email": "string",
  "name": "string",
  "bio": "string",
  "avatar_url": "string",
  "location": "string",
  "latitude": 0.0,
  "longitude": 0.0,
  "verified": 0,
  "created_at": "ISO-8601",
  "interests": ["string"]
}
```

---

### Update User Profile
```http
PUT /api/users/:id
```

**Request Body:**
```json
{
  "name": "string",
  "bio": "string",
  "avatar_url": "string",
  "location": "string",
  "latitude": 0.0,
  "longitude": 0.0
}
```

**Response (200):**
```json
{
  "success": true
}
```

**Example:**
```bash
curl -X PUT http://localhost:5000/api/users/user-id \
  -H "Content-Type: application/json" \
  -d '{
    "bio": "Love coffee and hiking!",
    "location": "San Francisco, CA"
  }'
```

---

## 📍 Plans/Activities Endpoints

### Create Plan
```http
POST /api/plans
```

**Request Body:**
```json
{
  "user_id": "uuid",
  "title": "string",
  "description": "string",
  "activity_type": "coffee|dinner|sports|movies|hiking|gaming|shopping|drinks",
  "location": "string",
  "latitude": 0.0,
  "longitude": 0.0,
  "start_time": "ISO-8601"
}
```

**Response (200):**
```json
{
  "success": true,
  "planId": "uuid"
}
```

**Example:**
```bash
curl -X POST http://localhost:5000/api/plans \
  -H "Content-Type: application/json" \
  -d '{
    "user_id": "user-uuid",
    "title": "Coffee at Starbucks",
    "description": "Casual coffee meetup",
    "activity_type": "coffee",
    "location": "Downtown Starbucks"
  }'
```

---

### Get All Active Plans
```http
GET /api/plans
```

**Response (200):**
```json
[
  {
    "id": "uuid",
    "user_id": "uuid",
    "title": "string",
    "description": "string",
    "activity_type": "string",
    "location": "string",
    "status": "active",
    "name": "string",
    "avatar_url": "string",
    "participant_count": 5,
    "created_at": "ISO-8601",
    "expires_at": "ISO-8601"
  }
]
```

---

### Join Plan
```http
POST /api/plans/:id/join
```

**Request Body:**
```json
{
  "user_id": "uuid"
}
```

**Response (200):**
```json
{
  "success": true
}
```

---

## 🔗 Connection Endpoints

### Create Connection Request
```http
POST /api/connections
```

**Request Body:**
```json
{
  "user_id_1": "uuid",
  "user_id_2": "uuid"
}
```

**Response (200):**
```json
{
  "success": true,
  "connectionId": "uuid"
}
```

---

### Accept Connection
```http
POST /api/connections/:id/accept
```

**Response (200):**
```json
{
  "success": true
}
```

---

### Get User Connections
```http
GET /api/users/:id/connections
```

**Response (200):**
```json
[
  {
    "id": "uuid",
    "user_id_1": "uuid",
    "user_id_2": "uuid",
    "status": "accepted",
    "created_at": "ISO-8601",
    "accepted_at": "ISO-8601"
  }
]
```

---

## 💬 Message Endpoints

### Send Message
```http
POST /api/messages
```

**Request Body:**
```json
{
  "connection_id": "uuid",
  "sender_id": "uuid",
  "receiver_id": "uuid",
  "content": "string"
}
```

**Response (200):**
```json
{
  "success": true,
  "messageId": "uuid"
}
```

**Example:**
```bash
curl -X POST http://localhost:5000/api/messages \
  -H "Content-Type: application/json" \
  -d '{
    "connection_id": "conn-uuid",
    "sender_id": "user1-uuid",
    "receiver_id": "user2-uuid",
    "content": "Hey! How are you?"
  }'
```

---

### Get Connection Messages
```http
GET /api/connections/:id/messages
```

**Response (200):**
```json
[
  {
    "id": "uuid",
    "connection_id": "uuid",
    "sender_id": "uuid",
    "receiver_id": "uuid",
    "content": "string",
    "read": 0,
    "created_at": "ISO-8601"
  }
]
```

---

### Mark Message as Read
```http
PUT /api/messages/:id/read
```

**Response (200):**
```json
{
  "success": true
}
```

---

## 🔄 WebSocket Events (Real-time)

### Connect to WebSocket
```javascript
const ws = new WebSocket('ws://localhost:5000');

// Authenticate
ws.send(JSON.stringify({
  type: 'auth',
  userId: 'your-user-id'
}));

// Send message
ws.send(JSON.stringify({
  type: 'message',
  receiverId: 'other-user-id',
  data: {
    content: 'Hello!'
  }
}));

// Receive messages
ws.onmessage = (event) => {
  const message = JSON.parse(event.data);
  console.log(message);
};
```

---

## ⚠️ Error Responses

All errors return appropriate HTTP status codes with error messages:

```json
{
  "error": "Error message describing what went wrong"
}
```

**Common Status Codes:**
- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `404` - Not Found
- `500` - Server Error

---

## 🧪 Testing with cURL

### Test if server is running
```bash
curl http://localhost:5000/api/users
```

### Create test user
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username":"testuser",
    "email":"test@test.com",
    "password":"test123",
    "name":"Test User"
  }'
```

### Create test plan
```bash
curl -X POST http://localhost:5000/api/plans \
  -H "Content-Type: application/json" \
  -d '{
    "user_id":"YOUR_USER_ID",
    "title":"Coffee Meetup",
    "description":"Let'\''s grab coffee",
    "activity_type":"coffee",
    "location":"Local Cafe"
  }'
```

---

## 📊 Database Schema

### Users Table
```sql
id (PRIMARY KEY)
username (UNIQUE)
email (UNIQUE)
password
name
bio
avatar_url
location
latitude
longitude
verified
created_at
updated_at
```

### Plans Table
```sql
id (PRIMARY KEY)
user_id (FOREIGN KEY)
title
description
activity_type
location
latitude
longitude
start_time
end_time
max_participants
status
expires_at
created_at
```

### Connections Table
```sql
id (PRIMARY KEY)
user_id_1 (FOREIGN KEY)
user_id_2 (FOREIGN KEY)
status (pending, accepted)
created_at
accepted_at
```

### Messages Table
```sql
id (PRIMARY KEY)
connection_id (FOREIGN KEY)
sender_id (FOREIGN KEY)
receiver_id (FOREIGN KEY)
content
read
created_at
```

---

## 🔐 Best Practices

1. **Always validate input** - Check data types and required fields
2. **Use HTTPS in production** - Not needed for localhost
3. **Store user IDs locally** - After login, save userId to localStorage
4. **Handle errors gracefully** - Show user-friendly error messages
5. **Rate limit requests** - In production, implement rate limiting
6. **Validate user sessions** - Don't trust client-side validation alone

---

## 📝 Notes

- All timestamps are in ISO-8601 format
- UUIDs are randomly generated for each resource
- Plans auto-expire after 24 hours
- Messages are only visible to connected users
- User connections must be accepted before messaging

---

For more information, see [README.md](README.md) and [GETTING_STARTED.md](GETTING_STARTED.md)
