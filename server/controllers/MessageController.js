const Message = require('../models/MessageModel');
const Project = require('../models/ProjectModel');

// Create Message
exports.createMessage = async (req, res) => {
    try {
        const { project_id, content } = req.body;
        const userId = req.user.id;

        if (!content || !project_id) {
            return res.status(400).json({ message: 'Content and project_id are required' });
        }

        // Check if user is member
        const isMember = await Project.isMember(project_id, userId);
        if (!isMember) {
            return res.status(403).json({ message: 'Access denied' });
        }

        const messageId = await Message.create({
            project_id,
            user_id: userId,
            content
        });

        res.status(201).json({ message: 'Message sent', messageId });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Get All Messages for a Project
exports.getProjectMessages = async (req, res) => {
    try {
        const projectId = req.params.projectId;
        const userId = req.user.id;
        const limit = req.query.limit ? parseInt(req.query.limit) : 100;

        // Check if user is member
        const isMember = await Project.isMember(projectId, userId);
        if (!isMember) {
            return res.status(403).json({ message: 'Access denied' });
        }

        const messages = await Message.findAllByProjectId(projectId, limit);
        res.json(messages);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Get Recent Messages
exports.getRecentMessages = async (req, res) => {
    try {
        const projectId = req.params.projectId;
        const userId = req.user.id;
        const limit = req.query.limit ? parseInt(req.query.limit) : 50;

        // Check if user is member
        const isMember = await Project.isMember(projectId, userId);
        if (!isMember) {
            return res.status(403).json({ message: 'Access denied' });
        }

        const messages = await Message.getRecentMessages(projectId, limit);
        res.json(messages);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Get Single Message
exports.getMessage = async (req, res) => {
    try {
        const messageId = req.params.id;
        const userId = req.user.id;

        const message = await Message.findById(messageId);
        if (!message) {
            return res.status(404).json({ message: 'Message not found' });
        }

        // Check if user is member
        const isMember = await Project.isMember(message.project_id, userId);
        if (!isMember) {
            return res.status(403).json({ message: 'Access denied' });
        }

        res.json(message);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Update Message
exports.updateMessage = async (req, res) => {
    try {
        const messageId = req.params.id;
        const { content } = req.body;
        const userId = req.user.id;

        if (!content) {
            return res.status(400).json({ message: 'Content is required' });
        }

        const message = await Message.findById(messageId);
        if (!message) {
            return res.status(404).json({ message: 'Message not found' });
        }

        // Only message owner can update
        if (message.user_id !== userId) {
            return res.status(403).json({ message: 'You can only edit your own messages' });
        }

        const updated = await Message.update(messageId, content);

        if (!updated) {
            return res.status(400).json({ message: 'Failed to update message' });
        }

        res.json({ message: 'Message updated successfully' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Delete Message
exports.deleteMessage = async (req, res) => {
    try {
        const messageId = req.params.id;
        const userId = req.user.id;

        const message = await Message.findById(messageId);
        if (!message) {
            return res.status(404).json({ message: 'Message not found' });
        }

        // Only message owner can delete
        if (message.user_id !== userId) {
            return res.status(403).json({ message: 'You can only delete your own messages' });
        }

        const deleted = await Message.deleteByUser(messageId, userId);

        if (!deleted) {
            return res.status(400).json({ message: 'Failed to delete message' });
        }

        res.json({ message: 'Message deleted successfully' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};
