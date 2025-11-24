const Project = require('../models/ProjectModel');
const ActivityLog = require('../models/ActivityLogModel');

// Create Project
exports.createProject = async (req, res) => {
    try {
        const { name, description } = req.body;
        const userId = req.user.id;

        if (!name) {
            return res.status(400).json({ message: 'Project name is required' });
        }

        const projectId = await Project.create({ name, description, created_by_user_id: userId });
        await Project.addMember(projectId, userId, 'ADMIN');

        await ActivityLog.create({
            project_id: projectId,
            user_id: userId,
            action_description: `created project "${name}"`
        });

        res.status(201).json({ message: 'Project created', projectId });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Get All User Projects
exports.getMyProjects = async (req, res) => {
    try {
        const userId = req.user.id;
        const projects = await Project.findAllByUserId(userId);
        res.json(projects);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Get Project Details
exports.getProjectDetails = async (req, res) => {
    try {
        const projectId = req.params.id;
        const userId = req.user.id;

        // Check if user is member
        const isMember = await Project.isMember(projectId, userId);
        if (!isMember) {
            return res.status(403).json({ message: 'Access denied' });
        }

        const project = await Project.findById(projectId);
        if (!project) {
            return res.status(404).json({ message: 'Project not found' });
        }

        // Get members
        const members = await Project.getMembers(projectId);
        project.members = members;

        res.json(project);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Update Project
exports.updateProject = async (req, res) => {
    try {
        const projectId = req.params.id;
        const userId = req.user.id;
        const { name, description, status } = req.body;

        // Check if user is member
        const isMember = await Project.isMember(projectId, userId);
        if (!isMember) {
            return res.status(403).json({ message: 'Access denied' });
        }

        const updated = await Project.update(projectId, { name, description, status });

        if (!updated) {
            return res.status(400).json({ message: 'No changes made' });
        }

        await ActivityLog.create({
            project_id: projectId,
            user_id: userId,
            action_description: `updated project details`
        });

        res.json({ message: 'Project updated successfully' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Delete Project
exports.deleteProject = async (req, res) => {
    try {
        const projectId = req.params.id;
        const userId = req.user.id;

        const project = await Project.findById(projectId);
        if (!project) {
            return res.status(404).json({ message: 'Project not found' });
        }

        // Only creator can delete
        if (project.created_by_user_id !== userId) {
            return res.status(403).json({ message: 'Only project creator can delete' });
        }

        const deleted = await Project.delete(projectId);

        if (!deleted) {
            return res.status(400).json({ message: 'Failed to delete project' });
        }

        res.json({ message: 'Project deleted successfully' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Add Member to Project
exports.addMember = async (req, res) => {
    try {
        const projectId = req.params.id;
        const { user_id, role } = req.body;
        const currentUserId = req.user.id;

        // Check if current user is member
        const isMember = await Project.isMember(projectId, currentUserId);
        if (!isMember) {
            return res.status(403).json({ message: 'Access denied' });
        }

        const added = await Project.addMember(projectId, user_id, role || 'MEMBER');

        if (!added) {
            return res.status(400).json({ message: 'User is already a member' });
        }

        await ActivityLog.create({
            project_id: projectId,
            user_id: currentUserId,
            action_description: `added a new member to the project`
        });

        res.status(201).json({ message: 'Member added successfully' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Remove Member from Project
exports.removeMember = async (req, res) => {
    try {
        const projectId = req.params.id;
        const { user_id } = req.body;
        const currentUserId = req.user.id;

        const project = await Project.findById(projectId);
        if (!project) {
            return res.status(404).json({ message: 'Project not found' });
        }

        // Only creator can remove members
        if (project.created_by_user_id !== currentUserId) {
            return res.status(403).json({ message: 'Only project creator can remove members' });
        }

        // Cannot remove creator
        if (user_id === project.created_by_user_id) {
            return res.status(400).json({ message: 'Cannot remove project creator' });
        }

        const removed = await Project.removeMember(projectId, user_id);

        if (!removed) {
            return res.status(400).json({ message: 'Member not found' });
        }

        await ActivityLog.create({
            project_id: projectId,
            user_id: currentUserId,
            action_description: `removed a member from the project`
        });

        res.json({ message: 'Member removed successfully' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Get Project Members
exports.getMembers = async (req, res) => {
    try {
        const projectId = req.params.id;
        const userId = req.user.id;

        // Check if user is member
        const isMember = await Project.isMember(projectId, userId);
        if (!isMember) {
            return res.status(403).json({ message: 'Access denied' });
        }

        const members = await Project.getMembers(projectId);
        res.json(members);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};
