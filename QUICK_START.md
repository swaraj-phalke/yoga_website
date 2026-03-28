# 🚀 Quick Start Guide

## Getting Started in 3 Steps

### 1️⃣ Install Dependencies
```bash
npm install
```

### 2️⃣ Start Development Server
```bash
npm run dev
```

### 3️⃣ Open in Browser
Navigate to: `http://localhost:5173`

---

## 🎯 Quick Access

### Main Website
```
http://localhost:5173/
```

### Admin Dashboard
```
http://localhost:5173/#admin
```
**Password:** `admin123`

---

## 📝 Test the Booking System

### Step 1: Submit a Test Booking
1. Go to main website
2. Click any "BOOK NOW" button
3. Fill in the form:
   - Name: Test User
   - Email: test@example.com
   - Phone: 1234567890
   - WhatsApp: 1234567890
   - Select any batch
   - Choose Online or Offline
4. Click "SUBMIT BOOKING REQUEST"
5. See success message

### Step 2: View in Admin Dashboard
1. Navigate to `http://localhost:5173/#admin`
2. Enter password: `admin123`
3. See your test booking in the table
4. Try the WhatsApp buttons (they'll open WhatsApp with pre-written messages)
5. Change the status using the dropdown
6. Test the search and filter features

---

## 🎨 Customization Checklist

### Essential Updates

- [ ] **Contact Information** (Footer.jsx)
  - Email address
  - Phone number
  - Location
  - Social media links

- [ ] **WhatsApp Country Code** (AdminDashboard.jsx)
  - Change from +91 to your country code

- [ ] **Admin Password** (AdminDashboard.jsx)
  - Change from `admin123` to secure password

- [ ] **Instructor Details** (Instructor.jsx)
  - Add instructor photo
  - Update name and bio
  - Update certifications

- [ ] **Batch Pricing** (Pricing.jsx)
  - Update prices for your location
  - Modify batch timings if needed

- [ ] **Gallery Images** (Gallery.jsx)
  - Replace placeholder images with actual photos

---

## 📱 WhatsApp Setup

### Test WhatsApp Integration

1. Submit a test booking with your real WhatsApp number
2. Go to admin dashboard
3. Click the green WhatsApp button
4. WhatsApp should open with a pre-written message
5. You can edit the message before sending

### Customize Messages

Edit `src/pages/AdminDashboard.jsx` - find the `messages` object:

```javascript
const messages = {
  confirm: `Your custom confirmation message...`,
  reminder: `Your custom reminder message...`,
  followup: `Your custom follow-up message...`
}
```

---

## 🔧 Common Tasks

### Add a New Batch
Edit `src/components/Pricing.jsx`:
```javascript
{
  tag: 'NEW',
  name: 'Your Batch Name',
  time: '10:00 AM - 11:00 AM',
  offlinePrice: '₹3,999',
  onlinePrice: '₹2,999',
  features: ['Feature 1', 'Feature 2', 'Feature 3'],
  gradient: 'from-[#4a9b8e] to-[#2d3e50]'
}
```

### Change Colors
Edit `src/index.css` - update CSS variables:
```css
:root {
  --primary-dark: #1a2332;
  --accent-teal: #4a9b8e;
  /* etc. */
}
```

### Update Logo/Brand Name
Edit `src/components/Navbar.jsx` and `src/components/Footer.jsx`:
```javascript
<h3>Your Studio Name</h3>
```

---

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Kill the process using port 5173
npx kill-port 5173

# Or use a different port
npm run dev -- --port 3000
```

### Bookings Not Showing in Admin
- Check browser console for errors
- Verify localStorage: `localStorage.getItem('yogaBookings')`
- Try submitting a new booking
- Clear cache and reload

### WhatsApp Not Opening
- Ensure WhatsApp is installed
- Check phone number format (10 digits, no spaces)
- Verify country code is correct
- Try on mobile device

### Styles Not Loading
```bash
# Clear node_modules and reinstall
rm -rf node_modules
npm install
```

---

## 📦 Build for Production

### Create Production Build
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

### Deploy
Upload the `dist` folder to your hosting:
- Netlify
- Vercel
- GitHub Pages
- Your own server

---

## 🎓 Learning Resources

### React
- [React Documentation](https://react.dev)
- [React Hooks](https://react.dev/reference/react)

### Tailwind CSS
- [Tailwind Docs](https://tailwindcss.com/docs)
- [Tailwind v4](https://tailwindcss.com/blog/tailwindcss-v4)

### Vite
- [Vite Guide](https://vitejs.dev/guide/)

---

## 📞 Need Help?

### Check These Files
1. `README.md` - Project overview
2. `ADMIN_GUIDE.md` - Admin dashboard details
3. `PROJECT_SUMMARY.md` - Complete feature list
4. `QUICK_START.md` - This file

### Common Questions

**Q: How do I change the admin password?**
A: Edit `src/pages/AdminDashboard.jsx` and change `ADMIN_PASSWORD`

**Q: Where are bookings stored?**
A: Currently in browser localStorage. For production, use a backend database.

**Q: Can I add more batch options?**
A: Yes! Edit the `batches` array in `src/components/Pricing.jsx`

**Q: How do I customize WhatsApp messages?**
A: Edit the `messages` object in `src/pages/AdminDashboard.jsx`

**Q: Is this production-ready?**
A: The frontend is ready. For production, add a backend API and database.

---

## ✅ Pre-Launch Checklist

Before going live:

- [ ] Update all contact information
- [ ] Change admin password
- [ ] Add real instructor photos
- [ ] Update gallery images
- [ ] Test booking form thoroughly
- [ ] Test admin dashboard
- [ ] Test WhatsApp integration
- [ ] Verify all links work
- [ ] Test on mobile devices
- [ ] Test on different browsers
- [ ] Set up backend API (recommended)
- [ ] Set up database (recommended)
- [ ] Configure analytics
- [ ] Set up SSL certificate
- [ ] Test payment integration (if added)

---

## 🎉 You're All Set!

Your award-winning yoga studio website is ready to transform lives!

**Divine Bliss Yoga** - Transform Within ✨

---

**Need more help?** Check the other documentation files or contact your developer.
