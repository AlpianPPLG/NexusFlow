-- Update Script untuk Database yang Sudah Ada
-- Jalankan script ini jika Anda sudah punya database nexusflow_db

USE nexusflow_db;

-- 1. Tambah kolom yang hilang di project_members
ALTER TABLE project_members 
ADD COLUMN IF NOT EXISTS role ENUM('ADMIN', 'MEMBER') DEFAULT 'MEMBER' AFTER user_id,
ADD COLUMN IF NOT EXISTS joined_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP AFTER role;

-- 2. Tambah kolom yang hilang di tasks
ALTER TABLE tasks 
ADD COLUMN IF NOT EXISTS created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP AFTER created_by_user_id,
ADD COLUMN IF NOT EXISTS updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP AFTER created_at;

-- 3. Tambah kolom yang hilang di users
ALTER TABLE users 
ADD COLUMN IF NOT EXISTS created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP AFTER role;

-- 4. Pastikan task_statuses ada dan terisi
CREATE TABLE IF NOT EXISTS task_statuses (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(50) UNIQUE NOT NULL,
    sort_order INT NOT NULL DEFAULT 0
);

-- Insert default statuses (akan skip jika sudah ada)
INSERT IGNORE INTO task_statuses (id, name, sort_order) VALUES 
(1, 'To Do', 1),
(2, 'In Progress', 2),
(3, 'Done', 3);

-- 5. Tambah kolom yang hilang di task_assignments
ALTER TABLE task_assignments 
ADD COLUMN IF NOT EXISTS assigned_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP AFTER user_id;

-- Verifikasi struktur tabel
SHOW COLUMNS FROM project_members;
SHOW COLUMNS FROM tasks;
SHOW COLUMNS FROM users;
SELECT * FROM task_statuses;
