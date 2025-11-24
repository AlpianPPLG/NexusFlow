let socket;

function initSocket(projectId) {
    socket = io();

    socket.on('connect', () => {
        console.log('Connected to socket server');
        socket.emit('joinProject', projectId);
    });

    socket.on('receiveMessage', (data) => {
        appendMessage(data);
    });

    socket.on('taskUpdated', (data) => {
        // Refresh tasks or move element
        console.log('Task updated:', data);
        loadTasks(projectId); // Simple reload for now, can be optimized to move DOM elements
    });
}

function sendMessage(projectId, userId, content, senderName) {
    if (socket) {
        socket.emit('sendMessage', { projectId, userId, content, senderName });
    }
}

function notifyTaskUpdate(projectId, taskId, statusId) {
    if (socket) {
        socket.emit('updateTask', { projectId, taskId, statusId });
    }
}
