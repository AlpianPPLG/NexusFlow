const Task = require('../models/TaskModel');
const Project = require('../models/ProjectModel');
const ActivityLog = require('../models/ActivityLogModel');

// Create Task
exports.createTask = async (req, res) => {
    try {
        const { project_id, title, description, due_date, status_id, priority } = req.body;
        const userId = req.user.id;

        if (!title || !project_id) {
            return res.status(400).json({ message: 'Title and project_id are required' });
        }

        // Check if user is member of project
        const isMember = await Project.isMember(project_id, userId);
        if (!isMember) {
            return res.status(403).json({ message: 'Access denied' });
        }

        const taskId = await Task.create({
            project_id,
            title,
            description,
            due_date,
            status_id: status_id || 1, // Default to "To Do"
            priority: priority || 'MEDIUM',
            created_by_user_id: userId
        });

        await ActivityLog.create({
            project_id,
            user_id: userId,
            action_description: `created task "${title}"`
        });

        res.status(201).json({ message: 'Task created', taskId });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Get All Tasks for a Project
exports.getProjectTasks = async (req, res) => {
    try {
        const projectId = req.params.projectId;
        const userId = req.user.id;

        // Check if user is member
        const isMember = await Project.isMember(projectId, userId);
        if (!isMember) {
            return res.status(403).json({ message: 'Access denied' });
        }

        const tasks = await Task.findAllByProjectId(projectId);
        res.json(tasks);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Get Tasks by Status (To Do, In Progress, Done)
exports.getTasksByStatus = async (req, res) => {
    try {
        const { projectId, statusId } = req.params;
        const userId = req.user.id;

        // Check if user is member
        const isMember = await Project.isMember(projectId, userId);
        if (!isMember) {
            return res.status(403).json({ message: 'Access denied' });
        }

        const tasks = await Task.findByStatus(projectId, statusId);
        res.json(tasks);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Get Single Task
exports.getTask = async (req, res) => {
    try {
        const taskId = req.params.id;
        const userId = req.user.id;

        const task = await Task.findById(taskId);
        if (!task) {
            return res.status(404).json({ message: 'Task not found' });
        }

        // Check if user is member of project
        const isMember = await Project.isMember(task.project_id, userId);
        if (!isMember) {
            return res.status(403).json({ message: 'Access denied' });
        }

        // Get assigned users
        const assignedUsers = await Task.getAssignedUsers(taskId);
        task.assigned_users = assignedUsers;

        res.json(task);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Update Task
exports.updateTask = async (req, res) => {
    try {
        const taskId = req.params.id;
        const userId = req.user.id;
        const { title, description, due_date, status_id, priority } = req.body;

        const task = await Task.findById(taskId);
        if (!task) {
            return res.status(404).json({ message: 'Task not found' });
        }

        // Check if user is member
        const isMember = await Project.isMember(task.project_id, userId);
        if (!isMember) {
            return res.status(403).json({ message: 'Access denied' });
        }

        const updated = await Task.update(taskId, { title, description, due_date, status_id, priority });

        if (!updated) {
            return res.status(400).json({ message: 'No changes made' });
        }

        await ActivityLog.create({
            project_id: task.project_id,
            user_id: userId,
            action_description: `updated task "${task.title}"`
        });

        res.json({ message: 'Task updated successfully' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Update Task Status (for drag & drop)
exports.updateTaskStatus = async (req, res) => {
    try {
        const taskId = req.params.id;
        const { status_id } = req.body;
        const userId = req.user.id;

        const task = await Task.findById(taskId);
        if (!task) {
            return res.status(404).json({ message: 'Task not found' });
        }

        // Check if user is member
        const isMember = await Project.isMember(task.project_id, userId);
        if (!isMember) {
            return res.status(403).json({ message: 'Access denied' });
        }

        await Task.updateStatus(taskId, status_id);

        // Get status name for logging
        const statusNames = { 1: 'To Do', 2: 'In Progress', 3: 'Done' };
        const statusName = statusNames[status_id] || 'Unknown';

        await ActivityLog.create({
            project_id: task.project_id,
            user_id: userId,
            action_description: `moved task "${task.title}" to ${statusName}`
        });

        res.json({ message: 'Task status updated' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Delete Task
exports.deleteTask = async (req, res) => {
    try {
        const taskId = req.params.id;
        const userId = req.user.id;

        const task = await Task.findById(taskId);
        if (!task) {
            return res.status(404).json({ message: 'Task not found' });
        }

        // Check if user is member
        const isMember = await Project.isMember(task.project_id, userId);
        if (!isMember) {
            return res.status(403).json({ message: 'Access denied' });
        }

        const deleted = await Task.delete(taskId);

        if (!deleted) {
            return res.status(400).json({ message: 'Failed to delete task' });
        }

        await ActivityLog.create({
            project_id: task.project_id,
            user_id: userId,
            action_description: `deleted task "${task.title}"`
        });

        res.json({ message: 'Task deleted successfully' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Assign User to Task
exports.assignUser = async (req, res) => {
    try {
        const taskId = req.params.id;
        const { user_id } = req.body;
        const currentUserId = req.user.id;

        const task = await Task.findById(taskId);
        if (!task) {
            return res.status(404).json({ message: 'Task not found' });
        }

        // Check if current user is member
        const isMember = await Project.isMember(task.project_id, currentUserId);
        if (!isMember) {
            return res.status(403).json({ message: 'Access denied' });
        }

        // Check if user to assign is member
        const isTargetMember = await Project.isMember(task.project_id, user_id);
        if (!isTargetMember) {
            return res.status(400).json({ message: 'User is not a member of this project' });
        }

        const assigned = await Task.assignUser(taskId, user_id);

        if (!assigned) {
            return res.status(400).json({ message: 'User is already assigned to this task' });
        }

        await ActivityLog.create({
            project_id: task.project_id,
            user_id: currentUserId,
            action_description: `assigned a user to task "${task.title}"`
        });

        res.status(201).json({ message: 'User assigned successfully' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Unassign User from Task
exports.unassignUser = async (req, res) => {
    try {
        const taskId = req.params.id;
        const { user_id } = req.body;
        const currentUserId = req.user.id;

        const task = await Task.findById(taskId);
        if (!task) {
            return res.status(404).json({ message: 'Task not found' });
        }

        // Check if current user is member
        const isMember = await Project.isMember(task.project_id, currentUserId);
        if (!isMember) {
            return res.status(403).json({ message: 'Access denied' });
        }

        const unassigned = await Task.unassignUser(taskId, user_id);

        if (!unassigned) {
            return res.status(400).json({ message: 'User is not assigned to this task' });
        }

        await ActivityLog.create({
            project_id: task.project_id,
            user_id: currentUserId,
            action_description: `unassigned a user from task "${task.title}"`
        });

        res.json({ message: 'User unassigned successfully' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};
