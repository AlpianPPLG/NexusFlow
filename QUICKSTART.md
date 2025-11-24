# Quick Start Guide - NexusFlow

## 🚀 Panduan Cepat Memulai

### Langkah 1: Persiapan Database

1. **Jalankan XAMPP**
   - Buka XAMPP Control Panel
   - Start Apache dan MySQL

2. **Import Database**
   - Buka browser: `http://localhost/phpmyadmin`
   - Klik tab "SQL"
   - Copy seluruh isi file `script/database.sql`
   - Paste dan klik "Go"

### Langkah 2: Install Dependencies

Buka terminal di folder project:
```bash
cd c:/xampp/htdocs/NexusFlow
npm install
```

### Langkah 3: Build CSS

```bash
npm run build:css
```

Atau untuk development dengan auto-rebuild, buka terminal terpisah:
```bash
npm run build:css
```

### Langkah 4: Start Server

Buka terminal baru (jika CSS builder masih running):
```bash
npm start
```

Untuk development mode dengan auto-restart:
```bash
npm run dev
```

### Langkah 5: Akses Aplikasi

Buka browser dan kunjungi:
```
http://localhost:3000
```

## 📝 First Time Setup

### 1. Register Akun Pertama
- Klik "Sign up"
- Isi form:
  - Full Name: `Admin User`
  - Username: `admin`
  - Email: `admin@nexusflow.com`
  - Password: `admin123`
- Klik "Sign up"

### 2. Login
- Klik "Sign in"
- Email: `admin@nexusflow.com`
- Password: `admin123`
- Klik "Sign in"

### 3. Buat Project Pertama
- Di dashboard, klik "New Project"
- Project Name: `My First Project`
- Description: `Testing NexusFlow features`
- Klik "Create"

### 4. Buat Task
- Klik project yang baru dibuat
- Klik tombol "+" di kolom "To Do"
- Isi form:
  - Title: `Setup development environment`
  - Description: `Install all required tools`
  - Priority: `High`
  - Due Date: (pilih tanggal)
- Klik "Add"

### 5. Test Drag & Drop
- Drag task dari "To Do" ke "In Progress"
- Task akan berpindah kolom secara real-time

### 6. Test Chat
- Klik icon chat di navbar (icon pesan)
- Ketik pesan: `Hello team!`
- Tekan Enter atau klik tombol kirim

## 🔧 Development Workflow

### Recommended Terminal Setup

**Terminal 1 - CSS Builder (Optional, untuk development):**
```bash
npm run build:css
```

**Terminal 2 - Server:**
```bash
npm run dev
```

### File yang Sering Diedit

**Frontend:**
- `public/index.html` - Login/Register page
- `public/dashboard.html` - Dashboard
- `public/project_board.html` - Kanban board
- `public/assets/js/main.js` - Global JS
- `public/assets/css/input.css` - Custom CSS

**Backend:**
- `server/controllers/` - Business logic
- `server/models/` - Database queries
- `server/routes/` - API endpoints
- `server/sockets/socketHandler.js` - WebSocket logic

## 🐛 Common Issues

### Issue: Port 3000 already in use
**Solution:**
```bash
# Edit .env file
PORT=3001
```

### Issue: Database connection failed
**Solution:**
1. Pastikan MySQL running di XAMPP
2. Cek credentials di `.env`
3. Pastikan database `nexusflow_db` sudah dibuat

### Issue: CSS tidak berubah
**Solution:**
```bash
# Rebuild CSS
npm run build:css
```

### Issue: Socket.io tidak connect
**Solution:**
1. Pastikan server running
2. Clear browser cache
3. Cek browser console untuk error

## 📱 Testing Real-time Features

### Test dengan 2 Browser

1. **Browser 1:**
   - Login sebagai User A
   - Buka project

2. **Browser 2:**
   - Login sebagai User B (register user baru dulu)
   - Buka project yang sama

3. **Test:**
   - Di Browser 1: Pindahkan task
   - Di Browser 2: Lihat task otomatis berpindah
   - Di Browser 1: Kirim chat message
   - Di Browser 2: Lihat message muncul real-time

## 🎯 Next Steps

1. **Explore Features:**
   - Buat multiple projects
   - Invite team members
   - Test different task priorities
   - Use chat for collaboration

2. **Customize:**
   - Edit Tailwind config untuk custom colors
   - Modify database schema untuk additional fields
   - Add custom features

3. **Deploy:**
   - Setup production database
   - Configure environment variables
   - Deploy to hosting service

## 📞 Need Help?

- Check `README.md` untuk dokumentasi lengkap
- Review code comments
- Check browser console untuk errors
- Check server terminal untuk logs

---

**Happy Building! 🚀**
