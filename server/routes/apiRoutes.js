const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const ProjectController = require('../controllers/ProjectController');
const TaskController = require('../controllers/TaskController');
const MessageController = require('../controllers/MessageController');

router.use(authMiddleware);

// ==================== PROJECT ROUTES ====================
// Create project
router.post('/projects', ProjectController.createProject);

// Get all user projects
router.get('/projects', ProjectController.getMyProjects);

// Get project details
router.get('/projects/:id', ProjectController.getProjectDetails);

// Update project
router.put('/projects/:id', ProjectController.updateProject);

// Delete project
router.delete('/projects/:id', ProjectController.deleteProject);

// Get project members
router.get('/projects/:id/members', ProjectController.getMembers);

// Add member to project
router.post('/projects/:id/members', ProjectController.addMember);

// Remove member from project
router.delete('/projects/:id/members', ProjectController.removeMember);

// ==================== TASK ROUTES ====================
// Create task
router.post('/tasks', TaskController.createTask);

// Get all tasks for a project
router.get('/projects/:projectId/tasks', TaskController.getProjectTasks);

// Get tasks by status (To Do=1, In Progress=2, Done=3)
router.get('/projects/:projectId/tasks/status/:statusId', TaskController.getTasksByStatus);

// Get single task
router.get('/tasks/:id', TaskController.getTask);

// Update task (full update)
router.put('/tasks/:id', TaskController.updateTask);

// Update task status only (for drag & drop)
router.put('/tasks/:id/status', TaskController.updateTaskStatus);

// Delete task
router.delete('/tasks/:id', TaskController.deleteTask);

// Assign user to task
router.post('/tasks/:id/assign', TaskController.assignUser);

// Unassign user from task
router.delete('/tasks/:id/assign', TaskController.unassignUser);

// ==================== MESSAGE/CHAT ROUTES ====================
// Send message
router.post('/messages', MessageController.createMessage);

// Get all messages for a project
router.get('/projects/:projectId/messages', MessageController.getProjectMessages);

// Get recent messages
router.get('/projects/:projectId/messages/recent', MessageController.getRecentMessages);

// Get single message
router.get('/messages/:id', MessageController.getMessage);

// Update message
router.put('/messages/:id', MessageController.updateMessage);

// Delete message
router.delete('/messages/:id', MessageController.deleteMessage);

module.exports = router;
