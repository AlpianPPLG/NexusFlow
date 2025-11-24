const db = require('../config/db');

class Message {
    static async create(messageData) {
        const { project_id, user_id, content } = messageData;
        const [result] = await db.execute(
            'INSERT INTO messages (project_id, user_id, content) VALUES (?, ?, ?)',
            [project_id, user_id, content]
        );
        return result.insertId;
    }

    static async findAllByProjectId(projectId, limit = 100) {
        const [rows] = await db.execute(`
            SELECT m.*, u.full_name, u.username
            FROM messages m
            JOIN users u ON m.user_id = u.id
            WHERE m.project_id = ?
            ORDER BY m.sent_at ASC
            LIMIT ?
        `, [projectId, limit]);
        return rows;
    }

    static async findById(id) {
        const [rows] = await db.execute(`
            SELECT m.*, u.full_name, u.username
            FROM messages m
            JOIN users u ON m.user_id = u.id
            WHERE m.id = ?
        `, [id]);
        return rows[0];
    }

    static async update(id, content) {
        const [result] = await db.execute(
            'UPDATE messages SET content = ? WHERE id = ?',
            [content, id]
        );
        return result.affectedRows > 0;
    }

    static async delete(id) {
        const [result] = await db.execute('DELETE FROM messages WHERE id = ?', [id]);
        return result.affectedRows > 0;
    }

    static async deleteByUser(id, userId) {
        const [result] = await db.execute(
            'DELETE FROM messages WHERE id = ? AND user_id = ?',
            [id, userId]
        );
        return result.affectedRows > 0;
    }

    static async getRecentMessages(projectId, limit = 50) {
        const [rows] = await db.execute(`
            SELECT m.*, u.full_name, u.username
            FROM messages m
            JOIN users u ON m.user_id = u.id
            WHERE m.project_id = ?
            ORDER BY m.sent_at DESC
            LIMIT ?
        `, [projectId, limit]);
        return rows.reverse(); // Return in chronological order
    }
}

module.exports = Message;
