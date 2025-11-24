const Message = require('../models/MessageModel');

module.exports = (io) => {
    io.on('connection', (socket) => {
        console.log('New client connected:', socket.id);

        // Join a project room
        socket.on('joinProject', (projectId) => {
            socket.join(`project_${projectId}`);
            console.log(`Socket ${socket.id} joined project_${projectId}`);
        });

        // Handle new message
        socket.on('sendMessage', async (data) => {
            // data: { projectId, userId, content, senderName }
            try {
                // Save to database
                await Message.create({
                    project_id: data.projectId,
                    user_id: data.userId,
                    content: data.content
                });

                // Broadcast to everyone in the project room
                io.to(`project_${data.projectId}`).emit('receiveMessage', data);
            } catch (error) {
                console.error('Error saving message:', error);
            }
        });

        // Handle task update
        socket.on('updateTask', (data) => {
            // data: { projectId, taskId, statusId, ... }
            io.to(`project_${data.projectId}`).emit('taskUpdated', data);
        });

        socket.on('disconnect', () => {
            console.log('Client disconnected:', socket.id);
        });
    });
};
