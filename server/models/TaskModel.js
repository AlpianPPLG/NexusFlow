const db = require('../config/db');

class Task {
    static async create(taskData) {
        const { project_id, title, description, due_date, status_id, priority, created_by_user_id } = taskData;
        const [result] = await db.execute(
            'INSERT INTO tasks (project_id, title, description, due_date, status_id, priority, created_by_user_id) VALUES (?, ?, ?, ?, ?, ?, ?)',
            [project_id, title, description, due_date, status_id, priority, created_by_user_id]
        );
        return result.insertId;
    }

    static async findAllByProjectId(projectId) {
        const [rows] = await db.execute(`
            SELECT t.*, u.full_name as creator_name, s.name as status_name
            FROM tasks t
            JOIN users u ON t.created_by_user_id = u.id
            JOIN task_statuses s ON t.status_id = s.id
            WHERE t.project_id = ?
            ORDER BY t.created_at DESC
        `, [projectId]);
        return rows;
    }

    static async findById(id) {
        const [rows] = await db.execute(`
            SELECT t.*, u.full_name as creator_name, s.name as status_name
            FROM tasks t
            JOIN users u ON t.created_by_user_id = u.id
            JOIN task_statuses s ON t.status_id = s.id
            WHERE t.id = ?
        `, [id]);
        return rows[0];
    }

    static async findByStatus(projectId, statusId) {
        const [rows] = await db.execute(`
            SELECT t.*, u.full_name as creator_name, s.name as status_name
            FROM tasks t
            JOIN users u ON t.created_by_user_id = u.id
            JOIN task_statuses s ON t.status_id = s.id
            WHERE t.project_id = ? AND t.status_id = ?
            ORDER BY t.created_at DESC
        `, [projectId, statusId]);
        return rows;
    }

    static async update(id, taskData) {
        const { title, description, due_date, status_id, priority } = taskData;
        const fields = [];
        const values = [];

        if (title !== undefined) {
            fields.push('title = ?');
            values.push(title);
        }
        if (description !== undefined) {
            fields.push('description = ?');
            values.push(description);
        }
        if (due_date !== undefined) {
            fields.push('due_date = ?');
            values.push(due_date);
        }
        if (status_id !== undefined) {
            fields.push('status_id = ?');
            values.push(status_id);
        }
        if (priority !== undefined) {
            fields.push('priority = ?');
            values.push(priority);
        }

        if (fields.length === 0) return false;

        values.push(id);
        const sql = `UPDATE tasks SET ${fields.join(', ')} WHERE id = ?`;
        const [result] = await db.execute(sql, values);
        return result.affectedRows > 0;
    }

    static async updateStatus(taskId, statusId) {
        const [result] = await db.execute('UPDATE tasks SET status_id = ? WHERE id = ?', [statusId, taskId]);
        return result.affectedRows > 0;
    }

    static async delete(id) {
        const [result] = await db.execute('DELETE FROM tasks WHERE id = ?', [id]);
        return result.affectedRows > 0;
    }

    static async assignUser(taskId, userId) {
        try {
            await db.execute(
                'INSERT INTO task_assignments (task_id, user_id) VALUES (?, ?)',
                [taskId, userId]
            );
            return true;
        } catch (error) {
            if (error.code === 'ER_DUP_ENTRY') {
                return false; // Already assigned
            }
            throw error;
        }
    }

    static async unassignUser(taskId, userId) {
        const [result] = await db.execute(
            'DELETE FROM task_assignments WHERE task_id = ? AND user_id = ?',
            [taskId, userId]
        );
        return result.affectedRows > 0;
    }

    static async getAssignedUsers(taskId) {
        const [rows] = await db.execute(`
            SELECT u.id, u.username, u.full_name, ta.assigned_at
            FROM task_assignments ta
            JOIN users u ON ta.user_id = u.id
            WHERE ta.task_id = ?
        `, [taskId]);
        return rows;
    }
}

module.exports = Task;
