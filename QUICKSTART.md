# Quick Start Guide

## Windows (PowerShell)

### 1. Buka Terminal di Folder Project
```powershell
cd "d:\aria\nabil-portfolio"
```

### 2. Install Dependencies
```powershell
npm install
```

### 3. Jalankan Development Server
```powershell
npm run dev
```

Buka browser ke: http://localhost:3000

### 4. Build untuk Production
```powershell
npm run build
npm start
```

## Git Setup untuk Deploy ke Vercel

### 1. Initialize Git
```powershell
git init
git add .
git commit -m "Initial commit - Nabil Portfolio"
```

### 2. Create GitHub Repository
- Pergi ke https://github.com/new
- Buat repository dengan nama: `nabil-portfolio`
- Jangan init README, .gitignore, license

### 3. Push ke GitHub
```powershell
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/nabil-portfolio.git
git push -u origin main
```
(Ganti YOUR_USERNAME dengan username GitHub Anda)

### 4. Deploy ke Vercel
- Pergi ke https://vercel.com
- Login dengan GitHub account
- Klik "New Project"
- Pilih repository `nabil-portfolio`
- Klik "Deploy"

Vercel akan otomatis:
- Build project
- Deploy ke live URL
- Setup CI/CD untuk setiap push

## Files Created

✅ `nabil-portfolio/`
├── `app/`
│   ├── `page.tsx` - Main portfolio component
│   ├── `layout.tsx` - Root layout
│   └── `globals.css` - Tailwind styles
├── `package.json` - Dependencies
├── `tsconfig.json` - TypeScript config
├── `tailwind.config.js` - Tailwind CSS config
├── `next.config.js` - Next.js config
├── `postcss.config.js` - PostCSS config
├── `.gitignore` - Git ignore rules
├── `vercel.json` - Vercel config
└── `README.md` - Documentation

## Troubleshooting

### Port 3000 sudah digunakan?
```powershell
npm run dev -- -p 3001
```

### Cleaning Cache
```powershell
npm cache clean --force
Remove-Item -Recurse -Force node_modules
Remove-Item package-lock.json
npm install
```

### Issues saat Deploy?
1. Check logs di https://vercel.com/dashboard
2. Lihat error messages
3. Pastikan semua dependencies di-install

Good luck! 🚀
