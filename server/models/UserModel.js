const db = require('../config/db');

class User {
    static async create(userData) {
        const { username, email, password_hash, full_name } = userData;
        const [result] = await db.execute(
            'INSERT INTO users (username, email, password_hash, full_name) VALUES (?, ?, ?, ?)',
            [username, email, password_hash, full_name]
        );
        return result.insertId;
    }

    static async findByEmail(email) {
        const [rows] = await db.execute('SELECT * FROM users WHERE email = ?', [email]);
        return rows[0];
    }

    static async findById(id) {
        const [rows] = await db.execute('SELECT id, username, email, full_name, role FROM users WHERE id = ?', [id]);
        return rows[0];
    }
}

module.exports = User;
