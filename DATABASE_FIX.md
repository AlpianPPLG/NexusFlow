# Database Fix Guide - NexusFlow

## 🔧 Cara Memperbaiki Error Database

Anda mengalami error karena struktur database yang lama tidak memiliki beberapa kolom yang diperlukan. Ada 2 cara untuk memperbaikinya:

---

## ✅ **Opsi 1: Update Database yang Sudah Ada (RECOMMENDED)**

Gunakan ini jika Anda sudah punya data dan tidak ingin kehilangan data.

### Langkah-langkah:

1. **Buka phpMyAdmin**
   ```
   http://localhost/phpmyadmin
   ```

2. **Pilih database `nexusflow_db`**

3. **Klik tab "SQL"**

4. **Copy dan jalankan script berikut:**

```sql
USE nexusflow_db;

-- Tambah kolom yang hilang di project_members
ALTER TABLE project_members 
ADD COLUMN role ENUM('ADMIN', 'MEMBER') DEFAULT 'MEMBER' AFTER user_id;

ALTER TABLE project_members 
ADD COLUMN joined_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP AFTER role;

-- Tambah kolom yang hilang di tasks
ALTER TABLE tasks 
ADD COLUMN created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP AFTER created_by_user_id;

ALTER TABLE tasks 
ADD COLUMN updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP AFTER created_at;

-- Tambah kolom yang hilang di users (jika belum ada)
ALTER TABLE users 
ADD COLUMN created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP AFTER role;

-- Tambah kolom di projects (jika belum ada)
ALTER TABLE projects 
ADD COLUMN updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP AFTER created_at;

-- Pastikan task_statuses terisi
INSERT IGNORE INTO task_statuses (id, name, sort_order) VALUES 
(1, 'To Do', 1),
(2, 'In Progress', 2),
(3, 'Done', 3);

-- Tambah kolom di task_assignments (jika belum ada)
ALTER TABLE task_assignments 
ADD COLUMN assigned_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP AFTER user_id;
```

5. **Klik "Go"**

6. **Restart server Node.js**
   - Stop server (Ctrl+C di terminal)
   - Jalankan lagi: `npm start`

---

## 🔄 **Opsi 2: Reset Database Lengkap (Kehilangan Data)**

Gunakan ini jika Anda tidak keberatan kehilangan semua data.

### Langkah-langkah:

1. **Buka phpMyAdmin**
   ```
   http://localhost/phpmyadmin
   ```

2. **Drop database lama**
   - Pilih database `nexusflow_db`
   - Klik tab "Operations"
   - Scroll ke bawah, klik "Drop the database"
   - Konfirmasi

3. **Import database baru**
   - Klik "New" untuk membuat database baru
   - Nama: `nexusflow_db`
   - Klik "Create"
   - Pilih database yang baru dibuat
   - Klik tab "Import"
   - Klik "Choose File"
   - Pilih file: `c:/xampp/htdocs/NexusFlow/script/database.sql`
   - Klik "Go"

4. **Restart server Node.js**
   ```bash
   npm start
   ```

---

## 📝 **Verifikasi Perbaikan**

Setelah menjalankan salah satu opsi di atas, verifikasi dengan query ini:

```sql
-- Cek struktur project_members
SHOW COLUMNS FROM project_members;
-- Harus ada: project_id, user_id, role, joined_at

-- Cek struktur tasks
SHOW COLUMNS FROM tasks;
-- Harus ada: id, project_id, title, description, due_date, status_id, priority, created_by_user_id, created_at, updated_at

-- Cek task_statuses
SELECT * FROM task_statuses;
-- Harus ada 3 baris: To Do, In Progress, Done
```

---

## 🎯 **Error yang Diperbaiki**

### Error 1: Unknown column 'pm.role'
**Penyebab:** Tabel `project_members` tidak punya kolom `role` dan `joined_at`  
**Solusi:** Tambahkan kolom tersebut dengan ALTER TABLE

### Error 2: Unknown column 't.created_at'
**Penyebab:** Tabel `tasks` tidak punya kolom `created_at` dan `updated_at`  
**Solusi:** Tambahkan kolom tersebut dengan ALTER TABLE

### Error 3: Foreign key constraint fails
**Penyebab:** Tabel `task_statuses` kosong atau tidak ada data  
**Solusi:** Insert data default (To Do, In Progress, Done)

---

## 🚀 **Setelah Perbaikan**

1. **Restart server:**
   ```bash
   npm start
   ```

2. **Test di browser:**
   ```
   http://localhost:3000
   ```

3. **Semua fitur harus berfungsi:**
   - ✅ Login/Register
   - ✅ Create Project
   - ✅ Create Task
   - ✅ Drag & Drop Task
   - ✅ Chat

---

## 💡 **Tips**

- Selalu backup database sebelum melakukan perubahan
- Gunakan **Opsi 1** jika sudah ada data penting
- Gunakan **Opsi 2** jika masih development/testing
- Setelah perbaikan, error tidak akan muncul lagi

---

## 📞 **Jika Masih Error**

Jika masih ada error setelah mengikuti panduan ini:

1. **Cek apakah semua kolom sudah ditambahkan:**
   ```sql
   SHOW COLUMNS FROM project_members;
   SHOW COLUMNS FROM tasks;
   ```

2. **Cek apakah task_statuses terisi:**
   ```sql
   SELECT * FROM task_statuses;
   ```

3. **Restart MySQL di XAMPP**

4. **Restart Node.js server**

---

**Database akan berfungsi normal setelah perbaikan! ✅**
