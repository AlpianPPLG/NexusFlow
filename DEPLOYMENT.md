# Deployment Guide - NexusFlow

## 🚀 Production Deployment

### Prerequisites
- VPS/Cloud Server (Ubuntu 20.04+ recommended)
- Domain name (optional but recommended)
- SSL Certificate (Let's Encrypt recommended)
- MySQL 8.0+
- Node.js 18+
- Nginx (recommended as reverse proxy)

---

## Step 1: Server Setup

### 1.1 Update System
```bash
sudo apt update
sudo apt upgrade -y
```

### 1.2 Install Node.js
```bash
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs
node --version  # Verify installation
```

### 1.3 Install MySQL
```bash
sudo apt install mysql-server -y
sudo mysql_secure_installation
```

### 1.4 Install Nginx
```bash
sudo apt install nginx -y
sudo systemctl start nginx
sudo systemctl enable nginx
```

### 1.5 Install PM2 (Process Manager)
```bash
sudo npm install -g pm2
```

---

## Step 2: Database Setup

### 2.1 Create Database User
```bash
sudo mysql -u root -p
```

```sql
CREATE DATABASE nexusflow_db;
CREATE USER 'nexusflow_user'@'localhost' IDENTIFIED BY 'strong_password_here';
GRANT ALL PRIVILEGES ON nexusflow_db.* TO 'nexusflow_user'@'localhost';
FLUSH PRIVILEGES;
EXIT;
```

### 2.2 Import Database Schema
```bash
mysql -u nexusflow_user -p nexusflow_db < /path/to/script/database.sql
```

---

## Step 3: Application Deployment

### 3.1 Clone/Upload Project
```bash
cd /var/www
sudo mkdir nexusflow
sudo chown $USER:$USER nexusflow
cd nexusflow

# Upload your files here via Git, SCP, or FTP
```

### 3.2 Install Dependencies
```bash
npm install --production
```

### 3.3 Build CSS
```bash
npx tailwindcss -i ./public/assets/css/input.css -o ./public/assets/css/tailwind.css --minify
```

### 3.4 Configure Environment
```bash
nano .env
```

Update with production values:
```env
DB_HOST=localhost
DB_USER=nexusflow_user
DB_PASS=strong_password_here
DB_NAME=nexusflow_db
JWT_SECRET=generate_a_very_long_random_string_here
PORT=3000
NODE_ENV=production
```

**Generate JWT Secret:**
```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

---

## Step 4: Nginx Configuration

### 4.1 Create Nginx Config
```bash
sudo nano /etc/nginx/sites-available/nexusflow
```

```nginx
server {
    listen 80;
    server_name yourdomain.com www.yourdomain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

    # WebSocket support
    location /socket.io/ {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

### 4.2 Enable Site
```bash
sudo ln -s /etc/nginx/sites-available/nexusflow /etc/nginx/sites-enabled/
sudo nginx -t  # Test configuration
sudo systemctl reload nginx
```

---

## Step 5: SSL Certificate (HTTPS)

### 5.1 Install Certbot
```bash
sudo apt install certbot python3-certbot-nginx -y
```

### 5.2 Obtain Certificate
```bash
sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com
```

Follow the prompts. Certbot will automatically configure Nginx for HTTPS.

---

## Step 6: Start Application with PM2

### 6.1 Start App
```bash
cd /var/www/nexusflow
pm2 start server/index.js --name nexusflow
```

### 6.2 Configure PM2 Startup
```bash
pm2 startup systemd
# Copy and run the command it outputs
pm2 save
```

### 6.3 PM2 Commands
```bash
pm2 status          # Check status
pm2 logs nexusflow  # View logs
pm2 restart nexusflow  # Restart app
pm2 stop nexusflow  # Stop app
pm2 delete nexusflow  # Remove from PM2
```

---

## Step 7: Firewall Configuration

```bash
sudo ufw allow 'Nginx Full'
sudo ufw allow OpenSSH
sudo ufw enable
sudo ufw status
```

---

## Step 8: Performance Optimization

### 8.1 Enable Gzip in Nginx
Edit `/etc/nginx/nginx.conf`:
```nginx
gzip on;
gzip_vary on;
gzip_min_length 1024;
gzip_types text/plain text/css text/xml text/javascript application/x-javascript application/xml+rss application/json;
```

### 8.2 PM2 Cluster Mode
```bash
pm2 delete nexusflow
pm2 start server/index.js --name nexusflow -i max
pm2 save
```

---

## Step 9: Monitoring & Logging

### 9.1 PM2 Monitoring
```bash
pm2 install pm2-logrotate
pm2 set pm2-logrotate:max_size 10M
pm2 set pm2-logrotate:retain 7
```

### 9.2 Setup Monitoring Dashboard
```bash
pm2 plus  # Optional: PM2 Plus for advanced monitoring
```

---

## Step 10: Backup Strategy

### 10.1 Database Backup Script
Create `/var/www/nexusflow/backup.sh`:
```bash
#!/bin/bash
BACKUP_DIR="/var/backups/nexusflow"
DATE=$(date +%Y%m%d_%H%M%S)
mkdir -p $BACKUP_DIR

# Backup database
mysqldump -u nexusflow_user -p'password' nexusflow_db > $BACKUP_DIR/db_$DATE.sql

# Backup files
tar -czf $BACKUP_DIR/files_$DATE.tar.gz /var/www/nexusflow

# Keep only last 7 days
find $BACKUP_DIR -type f -mtime +7 -delete
```

### 10.2 Schedule Backups
```bash
chmod +x /var/www/nexusflow/backup.sh
crontab -e
```

Add:
```
0 2 * * * /var/www/nexusflow/backup.sh
```

---

## Step 11: Security Hardening

### 11.1 Disable Root Login
```bash
sudo nano /etc/ssh/sshd_config
```
Set: `PermitRootLogin no`

### 11.2 Install Fail2Ban
```bash
sudo apt install fail2ban -y
sudo systemctl start fail2ban
sudo systemctl enable fail2ban
```

### 11.3 MySQL Security
```bash
sudo mysql -u root -p
```
```sql
DELETE FROM mysql.user WHERE User='';
DELETE FROM mysql.user WHERE User='root' AND Host NOT IN ('localhost', '127.0.0.1', '::1');
FLUSH PRIVILEGES;
```

---

## Step 12: Update Procedure

### 12.1 Pull Latest Code
```bash
cd /var/www/nexusflow
git pull origin main  # If using Git
```

### 12.2 Install Dependencies
```bash
npm install --production
```

### 12.3 Rebuild CSS
```bash
npx tailwindcss -i ./public/assets/css/input.css -o ./public/assets/css/tailwind.css --minify
```

### 12.4 Restart Application
```bash
pm2 restart nexusflow
```

---

## Troubleshooting

### Check Logs
```bash
pm2 logs nexusflow
sudo tail -f /var/log/nginx/error.log
```

### Check Port
```bash
sudo netstat -tulpn | grep :3000
```

### Check PM2 Status
```bash
pm2 status
pm2 describe nexusflow
```

### Restart Services
```bash
pm2 restart nexusflow
sudo systemctl restart nginx
sudo systemctl restart mysql
```

---

## Environment Variables Reference

```env
# Database
DB_HOST=localhost
DB_USER=nexusflow_user
DB_PASS=your_secure_password
DB_NAME=nexusflow_db

# JWT
JWT_SECRET=your_64_character_random_string

# Server
PORT=3000
NODE_ENV=production

# Optional
ALLOWED_ORIGINS=https://yourdomain.com
```

---

## Post-Deployment Checklist

- [ ] Database created and schema imported
- [ ] Environment variables configured
- [ ] Dependencies installed
- [ ] CSS built
- [ ] PM2 running application
- [ ] Nginx configured and running
- [ ] SSL certificate installed
- [ ] Firewall configured
- [ ] Backup script created and scheduled
- [ ] Monitoring setup
- [ ] Test all features
- [ ] Create first admin user
- [ ] Document any custom configurations

---

## Scaling Considerations

### Horizontal Scaling
- Use PM2 cluster mode
- Setup load balancer (Nginx, HAProxy)
- Use Redis for session storage
- Separate database server

### Vertical Scaling
- Increase server resources (CPU, RAM)
- Optimize database queries
- Enable caching
- Use CDN for static assets

---

## Support

For issues during deployment, check:
1. PM2 logs: `pm2 logs nexusflow`
2. Nginx logs: `/var/log/nginx/error.log`
3. MySQL logs: `/var/log/mysql/error.log`

---

**Deployment Complete! 🎉**

Access your application at: `https://yourdomain.com`
