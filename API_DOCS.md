# API Documentation - NexusFlow (Enhanced CRUD)

## Base URL
```
http://localhost:3000/api
```

## Authentication

Semua endpoint (kecuali `/auth/register` dan `/auth/login`) memerlukan JWT token di header:

```
Authorization: Bearer <your_jwt_token>
```

---

## 🔐 Authentication Endpoints

### Register User
**POST** `/auth/register`

**Request Body:**
```json
{
  "username": "johndoe",
  "email": "john@example.com",
  "password": "password123",
  "full_name": "John Doe"
}
```

**Response (201):**
```json
{
  "message": "User registered successfully",
  "userId": 1
}
```

---

### Login
**POST** `/auth/login`

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response (200):**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "username": "johndoe",
    "email": "john@example.com",
    "full_name": "John Doe"
  }
}
```

---

## 📁 Project CRUD Endpoints

### Create Project
**POST** `/projects`

**Request Body:**
```json
{
  "name": "Mobile App Development",
  "description": "Build iOS and Android apps"
}
```

**Response (201):**
```json
{
  "message": "Project created",
  "projectId": 2
}
```

---

### Get All Projects
**GET** `/projects`

**Response (200):**
```json
[
  {
    "id": 1,
    "name": "Website Redesign",
    "description": "Redesign company website",
    "created_by_user_id": 1,
    "status": "ACTIVE",
    "created_at": "2024-11-24T09:00:00.000Z",
    "creator_name": "John Doe",
    "creator_username": "johndoe"
  }
]
```

---

### Get Project Details
**GET** `/projects/:id`

**Response (200):**
```json
{
  "id": 1,
  "name": "Website Redesign",
  "description": "Redesign company website",
  "created_by_user_id": 1,
  "status": "ACTIVE",
  "created_at": "2024-11-24T09:00:00.000Z",
  "creator_name": "John Doe",
  "members": [
    {
      "id": 1,
      "username": "johndoe",
      "full_name": "John Doe",
      "role": "ADMIN",
      "joined_at": "2024-11-24T09:00:00.000Z"
    }
  ]
}
```

---

### Update Project
**PUT** `/projects/:id`

**Request Body:**
```json
{
  "name": "Website Redesign v2",
  "description": "Updated description",
  "status": "COMPLETED"
}
```

**Response (200):**
```json
{
  "message": "Project updated successfully"
}
```

---

### Delete Project
**DELETE** `/projects/:id`

**Response (200):**
```json
{
  "message": "Project deleted successfully"
}
```

**Note:** Only project creator can delete.

---

### Get Project Members
**GET** `/projects/:id/members`

**Response (200):**
```json
[
  {
    "id": 1,
    "username": "johndoe",
    "email": "john@example.com",
    "full_name": "John Doe",
    "role": "ADMIN",
    "joined_at": "2024-11-24T09:00:00.000Z"
  }
]
```

---

### Add Member to Project
**POST** `/projects/:id/members`

**Request Body:**
```json
{
  "user_id": 2,
  "role": "MEMBER"
}
```

**Response (201):**
```json
{
  "message": "Member added successfully"
}
```

---

### Remove Member from Project
**DELETE** `/projects/:id/members`

**Request Body:**
```json
{
  "user_id": 2
}
```

**Response (200):**
```json
{
  "message": "Member removed successfully"
}
```

---

## ✅ Task CRUD Endpoints

### Create Task
**POST** `/tasks`

**Request Body:**
```json
{
  "project_id": 1,
  "title": "Design homepage mockup",
  "description": "Create high-fidelity mockup for homepage",
  "due_date": "2024-12-01",
  "status_id": 1,
  "priority": "HIGH"
}
```

**Field Details:**
- `status_id`: 1 = To Do, 2 = In Progress, 3 = Done
- `priority`: "LOW", "MEDIUM", "HIGH"

**Response (201):**
```json
{
  "message": "Task created",
  "taskId": 5
}
```

---

### Get All Project Tasks
**GET** `/projects/:projectId/tasks`

**Response (200):**
```json
[
  {
    "id": 1,
    "project_id": 1,
    "title": "Design homepage mockup",
    "description": "Create high-fidelity mockup",
    "due_date": "2024-12-01",
    "status_id": 1,
    "status_name": "To Do",
    "priority": "HIGH",
    "created_by_user_id": 1,
    "creator_name": "John Doe",
    "created_at": "2024-11-24T10:00:00.000Z",
    "updated_at": "2024-11-24T10:00:00.000Z"
  }
]
```

---

### Get Tasks by Status
**GET** `/projects/:projectId/tasks/status/:statusId`

**Example:** `/projects/1/tasks/status/1` (Get all "To Do" tasks)

**Response (200):**
```json
[
  {
    "id": 1,
    "title": "Design homepage mockup",
    "status_id": 1,
    "status_name": "To Do",
    ...
  }
]
```

---

### Get Single Task
**GET** `/tasks/:id`

**Response (200):**
```json
{
  "id": 1,
  "project_id": 1,
  "title": "Design homepage mockup",
  "description": "Create high-fidelity mockup",
  "due_date": "2024-12-01",
  "status_id": 1,
  "status_name": "To Do",
  "priority": "HIGH",
  "created_by_user_id": 1,
  "creator_name": "John Doe",
  "assigned_users": [
    {
      "id": 2,
      "username": "janedoe",
      "full_name": "Jane Doe",
      "assigned_at": "2024-11-24T11:00:00.000Z"
    }
  ]
}
```

---

### Update Task (Full Update)
**PUT** `/tasks/:id`

**Request Body:**
```json
{
  "title": "Updated title",
  "description": "Updated description",
  "due_date": "2024-12-15",
  "status_id": 2,
  "priority": "MEDIUM"
}
```

**Response (200):**
```json
{
  "message": "Task updated successfully"
}
```

---

### Update Task Status (Drag & Drop)
**PUT** `/tasks/:id/status`

**Request Body:**
```json
{
  "status_id": 2
}
```

**Response (200):**
```json
{
  "message": "Task status updated"
}
```

---

### Delete Task
**DELETE** `/tasks/:id`

**Response (200):**
```json
{
  "message": "Task deleted successfully"
}
```

---

### Assign User to Task
**POST** `/tasks/:id/assign`

**Request Body:**
```json
{
  "user_id": 2
}
```

**Response (201):**
```json
{
  "message": "User assigned successfully"
}
```

---

### Unassign User from Task
**DELETE** `/tasks/:id/assign`

**Request Body:**
```json
{
  "user_id": 2
}
```

**Response (200):**
```json
{
  "message": "User unassigned successfully"
}
```

---

## 💬 Message/Chat CRUD Endpoints

### Send Message
**POST** `/messages`

**Request Body:**
```json
{
  "project_id": 1,
  "content": "Hello team! Let's discuss the design."
}
```

**Response (201):**
```json
{
  "message": "Message sent",
  "messageId": 10
}
```

---

### Get All Project Messages
**GET** `/projects/:projectId/messages?limit=100`

**Query Parameters:**
- `limit` (optional): Number of messages to retrieve (default: 100)

**Response (200):**
```json
[
  {
    "id": 1,
    "project_id": 1,
    "user_id": 1,
    "content": "Hello team!",
    "sent_at": "2024-11-24T11:00:00.000Z",
    "full_name": "John Doe",
    "username": "johndoe"
  }
]
```

---

### Get Recent Messages
**GET** `/projects/:projectId/messages/recent?limit=50`

**Query Parameters:**
- `limit` (optional): Number of recent messages (default: 50)

**Response (200):**
```json
[
  {
    "id": 10,
    "project_id": 1,
    "user_id": 1,
    "content": "Latest message",
    "sent_at": "2024-11-24T12:00:00.000Z",
    "full_name": "John Doe",
    "username": "johndoe"
  }
]
```

---

### Get Single Message
**GET** `/messages/:id`

**Response (200):**
```json
{
  "id": 1,
  "project_id": 1,
  "user_id": 1,
  "content": "Hello team!",
  "sent_at": "2024-11-24T11:00:00.000Z",
  "full_name": "John Doe",
  "username": "johndoe"
}
```

---

### Update Message
**PUT** `/messages/:id`

**Request Body:**
```json
{
  "content": "Updated message content"
}
```

**Response (200):**
```json
{
  "message": "Message updated successfully"
}
```

**Note:** Only message owner can update.

---

### Delete Message
**DELETE** `/messages/:id`

**Response (200):**
```json
{
  "message": "Message deleted successfully"
}
```

**Note:** Only message owner can delete.

---

## 🔌 WebSocket Events

### Connection
```javascript
const socket = io('http://localhost:3000');
```

### Join Project Room
**Emit:** `joinProject`
```javascript
socket.emit('joinProject', projectId);
```

### Send Message
**Emit:** `sendMessage`
```javascript
socket.emit('sendMessage', {
  projectId: 1,
  userId: 1,
  content: "Hello!",
  senderName: "John Doe"
});
```

**Listen:** `receiveMessage`
```javascript
socket.on('receiveMessage', (data) => {
  console.log(data);
});
```

### Update Task
**Emit:** `updateTask`
```javascript
socket.emit('updateTask', {
  projectId: 1,
  taskId: 5,
  statusId: 2
});
```

**Listen:** `taskUpdated`
```javascript
socket.on('taskUpdated', (data) => {
  console.log(data);
});
```

---

## 📊 Status & Priority Reference

### Task Statuses
```
1 = To Do
2 = In Progress
3 = Done
```

### Task Priority
```
LOW = Low priority
MEDIUM = Medium priority
HIGH = High priority
```

### Project Status
```
ACTIVE = Currently active
COMPLETED = Finished
ARCHIVED = Archived
```

### User Roles (Project)
```
ADMIN = Project admin
MEMBER = Regular member
```

---

## 🔒 Error Codes

| Code | Description |
|------|-------------|
| 200 | Success |
| 201 | Created |
| 400 | Bad Request |
| 401 | Unauthorized |
| 403 | Forbidden |
| 404 | Not Found |
| 500 | Server Error |

---

## 📝 Complete CRUD Summary

### Projects
- ✅ Create (POST /projects)
- ✅ Read All (GET /projects)
- ✅ Read One (GET /projects/:id)
- ✅ Update (PUT /projects/:id)
- ✅ Delete (DELETE /projects/:id)
- ✅ Manage Members (POST/DELETE /projects/:id/members)

### Tasks
- ✅ Create (POST /tasks)
- ✅ Read All (GET /projects/:projectId/tasks)
- ✅ Read by Status (GET /projects/:projectId/tasks/status/:statusId)
- ✅ Read One (GET /tasks/:id)
- ✅ Update (PUT /tasks/:id)
- ✅ Update Status (PUT /tasks/:id/status)
- ✅ Delete (DELETE /tasks/:id)
- ✅ Assign/Unassign Users (POST/DELETE /tasks/:id/assign)

### Messages/Chat
- ✅ Create (POST /messages)
- ✅ Read All (GET /projects/:projectId/messages)
- ✅ Read Recent (GET /projects/:projectId/messages/recent)
- ✅ Read One (GET /messages/:id)
- ✅ Update (PUT /messages/:id)
- ✅ Delete (DELETE /messages/:id)

---

**API Version:** 2.0.0 (Enhanced CRUD)  
**Last Updated:** 2024-11-24
