const db = require('../config/db');

class ActivityLog {
    static async create(logData) {
        const { project_id, user_id, action_description } = logData;
        await db.execute(
            'INSERT INTO activity_logs (project_id, user_id, action_description) VALUES (?, ?, ?)',
            [project_id, user_id, action_description]
        );
    }

    static async getRecent(limit = 10) {
        const [rows] = await db.execute(`
            SELECT l.*, u.username, p.name as project_name
            FROM activity_logs l
            JOIN users u ON l.user_id = u.id
            JOIN projects p ON l.project_id = p.id
            ORDER BY l.created_at DESC
            LIMIT ?
        `, [limit]);
        return rows;
    }
}

module.exports = ActivityLog;
