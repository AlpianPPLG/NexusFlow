# NexusFlow: Collaborative Workflow & Task Manager

![NexusFlow](https://img.shields.io/badge/NexusFlow-v1.0.0-blue)
![Node.js](https://img.shields.io/badge/Node.js-v18+-green)
![MySQL](https://img.shields.io/badge/MySQL-8.0+-orange)

**NexusFlow** adalah platform manajemen proyek dan kolaborasi tim yang menyediakan papan Kanban interaktif dan real-time chat yang terintegrasi. Dibangun dengan teknologi modern untuk mendukung komunikasi real-time menggunakan WebSocket/Socket.io, otentikasi JWT yang aman, dan manajemen data relasional yang kompleks.

## 🚀 Fitur Utama

### 1. **Real-time Communication (WebSocket/Socket.io)**
- **Chat Antar Proyek**: Setiap proyek memiliki ruang chat terpisah
- **Real-time Task Update**: Perubahan status tugas langsung tersinkronisasi ke semua pengguna
- **Instant Notifications**: Notifikasi real-time untuk aktivitas tim

### 2. **Project & Task Management (Kanban Board)**
- **Papan Kanban Interaktif**: Drag-and-drop yang mulus
- **Manajemen Tugas (CRUD)**: Tambah, edit, hapus tugas dengan detail lengkap
- **Penugasan Tugas**: Assign tugas ke anggota tim
- **Prioritas & Due Date**: Kelola prioritas dan tenggat waktu

### 3. **User & Team Management**
- **Authentication & Authorization (JWT)**: Login/Register yang aman
- **Manajemen Tim**: Admin dapat mengundang dan menghapus anggota
- **Role-based Access**: MANAGER dan MEMBER roles

### 4. **Dashboard & Reporting**
- **Dashboard Utama**: Ringkasan proyek dan tugas
- **Activity Feed**: Log aktivitas terbaru di semua proyek
- **Project Overview**: Statistik dan status proyek

## 📋 Prerequisites

Pastikan Anda telah menginstall:
- **Node.js** (v18 atau lebih tinggi)
- **MySQL** (v8.0 atau lebih tinggi)
- **XAMPP** atau server MySQL lainnya
- **npm** atau **yarn**

## 🛠️ Installation & Setup

### 1. Clone atau Download Project
```bash
cd c:/xampp/htdocs/NexusFlow
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Setup Database
1. Jalankan XAMPP dan start MySQL
2. Buka phpMyAdmin atau MySQL CLI
3. Import database schema:
```bash
mysql -u root -p < script/database.sql
```

Atau manual:
- Buka `script/database.sql`
- Copy dan jalankan di phpMyAdmin

### 4. Configure Environment Variables
File `.env` sudah dibuat dengan konfigurasi default:
```env
DB_HOST=localhost
DB_USER=root
DB_PASS=
DB_NAME=nexusflow_db
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
PORT=3000
```

**PENTING**: Ganti `JWT_SECRET` dengan string random yang kuat untuk production!

### 5. Build Tailwind CSS
```bash
npm run build:css
```

Untuk development dengan auto-rebuild:
```bash
npm run build:css
```
(Biarkan terminal ini tetap berjalan)

### 6. Start Server
Buka terminal baru dan jalankan:
```bash
npm run dev
```

Atau untuk production:
```bash
npm start
```

## 🌐 Akses Aplikasi

Buka browser dan akses:
```
http://localhost:3000
```

## 📁 Struktur Proyek

```
nexusflow/
├── node_modules/
├── public/                 # Frontend files
│   ├── assets/
│   │   ├── css/
│   │   │   ├── input.css
│   │   │   └── tailwind.css
│   │   └── js/
│   │       ├── main.js
│   │       └── socket_client.js
│   ├── index.html          # Login/Register Page
│   ├── dashboard.html      # Dashboard
│   └── project_board.html  # Kanban Board
│
├── server/                 # Backend Node.js/Express
│   ├── config/
│   │   ├── db.js           # MySQL Configuration
│   │   └── auth.js         # JWT Configuration
│   ├── controllers/
│   │   ├── AuthController.js
│   │   ├── ProjectController.js
│   │   ├── TaskController.js
│   │   └── MessageController.js
│   ├── models/
│   │   ├── UserModel.js
│   │   ├── ProjectModel.js
│   │   ├── TaskModel.js
│   │   ├── MessageModel.js
│   │   └── ActivityLogModel.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── apiRoutes.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── sockets/
│   │   └── socketHandler.js
│   └── index.js            # Express Entry Point
│
├── script/
│   └── database.sql        # Database Schema
├── .env                    # Environment Variables
├── .gitignore
├── package.json
├── tailwind.config.js
└── README.md
```

## 🔑 API Endpoints

### Authentication
- `POST /api/auth/register` - Register user baru
- `POST /api/auth/login` - Login user

### Projects
- `GET /api/projects` - Get semua proyek user
- `POST /api/projects` - Buat proyek baru
- `GET /api/projects/:id` - Get detail proyek

### Tasks
- `POST /api/tasks` - Buat task baru
- `GET /api/projects/:projectId/tasks` - Get semua task di proyek
- `PUT /api/tasks/:id/status` - Update status task

### Messages
- `POST /api/messages` - Kirim pesan
- `GET /api/projects/:projectId/messages` - Get semua pesan di proyek

## 🔌 WebSocket Events

### Client → Server
- `joinProject` - Join project room
- `sendMessage` - Kirim pesan chat
- `updateTask` - Update task status

### Server → Client
- `receiveMessage` - Terima pesan baru
- `taskUpdated` - Notifikasi task diupdate

## 🎨 Tech Stack

### Frontend
- **HTML5** - Structure
- **Tailwind CSS** - Styling
- **Vanilla JavaScript** - Logic
- **Socket.io Client** - Real-time communication

### Backend
- **Node.js** - Runtime
- **Express.js** - Web framework
- **Socket.io** - WebSocket server
- **MySQL2** - Database driver
- **JWT** - Authentication
- **bcryptjs** - Password hashing

## 📝 Usage Guide

### 1. Register & Login
1. Buka `http://localhost:3000`
2. Klik "Sign up" untuk register
3. Isi form dan submit
4. Login dengan credentials yang baru dibuat

### 2. Membuat Project
1. Di dashboard, klik "New Project"
2. Isi nama dan deskripsi project
3. Klik "Create"

### 3. Mengelola Tasks
1. Klik project untuk membuka Kanban board
2. Klik tombol "+" di kolom untuk menambah task
3. Drag-and-drop task antar kolom untuk mengubah status
4. Task akan tersinkronisasi real-time ke semua user

### 4. Team Chat
1. Di project board, klik icon chat di navbar
2. Ketik pesan dan kirim
3. Semua anggota project akan melihat pesan secara real-time

## 🔒 Security Features

- **JWT Authentication**: Semua API protected dengan JWT
- **Password Hashing**: Menggunakan bcryptjs
- **SQL Injection Prevention**: Menggunakan prepared statements
- **CORS Protection**: Configured CORS middleware
- **Input Validation**: Server-side validation

## 🚧 Development

### Run in Development Mode
```bash
# Terminal 1 - Build CSS (watch mode)
npm run build:css

# Terminal 2 - Run server with nodemon
npm run dev
```

### Database Management
Untuk reset database:
```bash
mysql -u root -p nexusflow_db < script/database.sql
```

## 📊 Database Schema

Database terdiri dari 8 tabel utama:
- `users` - Data pengguna
- `projects` - Data proyek
- `project_members` - Relasi proyek-anggota
- `task_statuses` - Status tugas (To Do, In Progress, Done)
- `tasks` - Data tugas
- `task_assignments` - Penugasan tugas ke user
- `messages` - Pesan chat
- `activity_logs` - Log aktivitas

## 🐛 Troubleshooting

### Port sudah digunakan
```bash
# Ganti PORT di .env
PORT=3001
```

### Database connection error
- Pastikan MySQL sudah running
- Cek credentials di `.env`
- Pastikan database `nexusflow_db` sudah dibuat

### Tailwind CSS tidak ter-generate
```bash
npm run build:css
```

### Socket.io tidak connect
- Pastikan server sudah running
- Cek console browser untuk error
- Pastikan tidak ada firewall yang blocking

## 🎯 Future Enhancements

- [ ] File attachments untuk tasks
- [ ] Email notifications
- [ ] Advanced reporting & analytics
- [ ] Mobile responsive improvements
- [ ] Dark mode
- [ ] Task comments
- [ ] User profile customization
- [ ] Project templates
- [ ] Export data (PDF, Excel)
- [ ] Integration dengan third-party tools

## 📄 License

This project is licensed under the ISC License.

## 👨‍💻 Author

Developed with ❤️ for modern team collaboration

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

---

**Happy Collaborating with NexusFlow! 🚀**
