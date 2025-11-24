const db = require('../config/db');

class Project {
    static async create(projectData) {
        const { name, description, created_by_user_id } = projectData;
        const [result] = await db.execute(
            'INSERT INTO projects (name, description, created_by_user_id) VALUES (?, ?, ?)',
            [name, description, created_by_user_id]
        );
        return result.insertId;
    }

    static async findAllByUserId(userId) {
        // Find projects where user is creator or member
        const sql = `
            SELECT p.*, u.full_name as creator_name, u.username as creator_username
            FROM projects p
            LEFT JOIN project_members pm ON p.id = pm.project_id
            LEFT JOIN users u ON p.created_by_user_id = u.id
            WHERE p.created_by_user_id = ? OR pm.user_id = ?
            GROUP BY p.id
            ORDER BY p.created_at DESC
        `;
        const [rows] = await db.execute(sql, [userId, userId]);
        return rows;
    }

    static async findById(id) {
        const [rows] = await db.execute(`
            SELECT p.*, u.full_name as creator_name, u.username as creator_username
            FROM projects p
            LEFT JOIN users u ON p.created_by_user_id = u.id
            WHERE p.id = ?
        `, [id]);
        return rows[0];
    }

    static async update(id, projectData) {
        const { name, description, status } = projectData;
        const fields = [];
        const values = [];

        if (name !== undefined) {
            fields.push('name = ?');
            values.push(name);
        }
        if (description !== undefined) {
            fields.push('description = ?');
            values.push(description);
        }
        if (status !== undefined) {
            fields.push('status = ?');
            values.push(status);
        }

        if (fields.length === 0) return false;

        values.push(id);
        const sql = `UPDATE projects SET ${fields.join(', ')} WHERE id = ?`;
        const [result] = await db.execute(sql, values);
        return result.affectedRows > 0;
    }

    static async delete(id) {
        const [result] = await db.execute('DELETE FROM projects WHERE id = ?', [id]);
        return result.affectedRows > 0;
    }

    static async addMember(projectId, userId, role = 'MEMBER') {
        try {
            await db.execute(
                'INSERT INTO project_members (project_id, user_id, role) VALUES (?, ?, ?)',
                [projectId, userId, role]
            );
            return true;
        } catch (error) {
            if (error.code === 'ER_DUP_ENTRY') {
                return false; // Already a member
            }
            throw error;
        }
    }

    static async removeMember(projectId, userId) {
        const [result] = await db.execute(
            'DELETE FROM project_members WHERE project_id = ? AND user_id = ?',
            [projectId, userId]
        );
        return result.affectedRows > 0;
    }

    static async getMembers(projectId) {
        const [rows] = await db.execute(`
            SELECT u.id, u.username, u.email, u.full_name, pm.role, pm.joined_at
            FROM project_members pm
            JOIN users u ON pm.user_id = u.id
            WHERE pm.project_id = ?
            ORDER BY pm.joined_at ASC
        `, [projectId]);
        return rows;
    }

    static async isMember(projectId, userId) {
        const [rows] = await db.execute(`
            SELECT 1 FROM project_members 
            WHERE project_id = ? AND user_id = ?
            UNION
            SELECT 1 FROM projects 
            WHERE id = ? AND created_by_user_id = ?
        `, [projectId, userId, projectId, userId]);
        return rows.length > 0;
    }
}

module.exports = Project;
