# ⚡ Quick Start Guide - Klinik Desa Sri Hartamas

Get your medical clinic website running in 5 minutes!

## 🚀 Super Fast Setup

### Step 1: Install Node.js (if not installed)
Download from: https://nodejs.org/ (Choose LTS version)

### Step 2: Open Terminal/Command Prompt
- **Windows:** Press `Win + R`, type `cmd`, press Enter
- **Mac:** Press `Cmd + Space`, type `terminal`, press Enter

### Step 3: Navigate to Project
```bash
cd path/to/klinik-desa-sri-hartamas
```

### Step 4: Install Dependencies
```bash
npm install
```
(Takes 2-3 minutes)

### Step 5: Run Development Server
```bash
npm run dev
```

### Step 6: Open Browser
Go to: http://localhost:3000

**🎉 Done! Your website is running!**

---

## 📝 Common Commands

### Start Development
```bash
npm run dev
```
Opens: http://localhost:3000

### Build for Production
```bash
npm run build
```
Creates optimized production build

### Start Production Server
```bash
npm run build
npm start
```

### Stop Server
Press `Ctrl + C` in terminal

---

## 🎨 Quick Content Updates

### Change Phone Number
1. Open `pages/index.js`
2. Find: `03-6201 2202`
3. Replace with your number
4. Save file
5. Refresh browser

### Update Services
1. Open `pages/index.js`
2. Scroll to line ~450 (search for `const services`)
3. Edit service titles and descriptions
4. Save file
5. Refresh browser

### Change Colors
1. Open `tailwind.config.js`
2. Find `colors:` section
3. Change hex values
4. Save file
5. Refresh browser

---

## 🌐 Deploy to Internet (2 minutes)

### Easiest Way: Vercel

1. Go to https://vercel.com
2. Sign up (free)
3. Click "New Project"
4. Drag & drop your project folder
5. Click "Deploy"
6. **Done!** Your site is live!

You'll get a URL like: `klinik-desa-sri-hartamas.vercel.app`

---

## 🆘 Problems?

### "npm: command not found"
→ Install Node.js from https://nodejs.org/

### "Port 3000 already in use"
→ Close other applications or use different port:
```bash
npm run dev -- -p 3001
```

### "Module not found"
→ Delete `node_modules` folder and `package-lock.json`
→ Run `npm install` again

### Changes not showing?
→ Hard refresh: `Ctrl + Shift + R` (Windows) or `Cmd + Shift + R` (Mac)

### Website looks broken?
→ Make sure all files are in correct folders
→ Check browser console (F12) for errors

---

## 📞 Next Steps

1. ✅ Website running locally? Good!
2. Update content (phone, services, etc.)
3. Test on mobile (open http://YOUR_IP:3000 on phone)
4. Deploy to Vercel (see DEPLOYMENT-GUIDE.md)
5. Add custom domain (optional)
6. Launch! 🚀

---

## 📚 Full Documentation

- **README.md** - Complete features and customization
- **DEPLOYMENT-GUIDE.md** - Step-by-step deployment
- **Code comments** - Helpful notes throughout code

---

## ✅ Pre-Launch Checklist

Before deploying:
- [ ] Updated phone numbers
- [ ] Updated address
- [ ] Updated services
- [ ] Updated operating hours
- [ ] Tested on mobile
- [ ] Tested WhatsApp button
- [ ] Tested all links
- [ ] Reviewed all content

---

**Need help?** Check the full README.md file or contact your developer.

**Ready to launch?** See DEPLOYMENT-GUIDE.md for deployment instructions.