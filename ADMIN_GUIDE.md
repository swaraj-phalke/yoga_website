# Admin Dashboard Guide

## Accessing the Admin Dashboard

### URL
Navigate to: `http://localhost:5173/#admin` (or your deployed URL + `/#admin`)

### Login Credentials
- **Password:** `admin123`

> **Note:** In production, implement proper authentication with secure password hashing and user management.

---

## Features

### 📊 Dashboard Overview
- **Total Bookings:** View all booking requests
- **Pending:** Bookings awaiting confirmation
- **Confirmed:** Approved bookings
- **Cancelled:** Rejected or cancelled bookings

### 🔍 Search & Filter
- Filter bookings by status (All, Pending, Confirmed, Cancelled)
- Search by name, email, phone, or batch name
- Real-time filtering

### 📱 WhatsApp Integration
Each booking has three WhatsApp action buttons:

1. **Green WhatsApp Icon (Confirm)**
   - Sends confirmation message with booking details
   - Includes booking ID and class information
   - Opens WhatsApp with pre-written message

2. **Blue Clock Icon (Reminder)**
   - Sends class reminder to customer
   - Useful for upcoming sessions
   - Pre-formatted reminder message

3. **Teal Chat Icon (Follow-up)**
   - General follow-up message
   - For initial contact after booking
   - Professional greeting with booking acknowledgment

### ✏️ Status Management
- Click on status dropdown to change booking status
- Options: Pending, Confirmed, Cancelled
- Changes are saved automatically to localStorage

### 🗑️ Delete Bookings
- Red trash icon to delete bookings
- Confirmation prompt before deletion
- Permanently removes from system

---

## WhatsApp Message Templates

### Confirmation Message
```
Hello [Name]! 🙏

Your yoga class booking has been CONFIRMED! ✅

📋 Booking Details:
• Batch: [Batch Name]
• Mode: [ONLINE/OFFLINE]
• Booking ID: [ID]

We're excited to have you join us at Divine Bliss Yoga! 

For any questions, feel free to reach out.

Namaste 🧘‍♀️
```

### Reminder Message
```
Hello [Name]! 🙏

This is a friendly reminder about your upcoming yoga class:

📋 Class Details:
• Batch: [Batch Name]
• Mode: [ONLINE/OFFLINE]

See you soon at Divine Bliss Yoga!

Namaste 🧘‍♀️
```

### Follow-up Message
```
Hello [Name]! 🙏

Thank you for your interest in Divine Bliss Yoga!

We received your booking request for [Batch Name] ([MODE]).

Our team will contact you shortly to complete your registration.

Have a great day!

Namaste 🧘‍♀️
```

---

## Data Storage

### Current Implementation
- Bookings are stored in **localStorage**
- Data persists in the browser
- Accessible across sessions

### For Production
Replace localStorage with:
- Backend API (Node.js, Python, PHP)
- Database (MongoDB, PostgreSQL, MySQL)
- Cloud storage (Firebase, Supabase)

---

## Workflow

### Typical Admin Workflow:

1. **Customer submits booking** → Status: Pending
2. **Admin reviews booking** in dashboard
3. **Admin clicks WhatsApp Follow-up** → Initial contact
4. **Admin confirms details** with customer
5. **Admin changes status** to Confirmed
6. **Admin clicks WhatsApp Confirm** → Send confirmation
7. **Before class, Admin clicks Reminder** → Send reminder

---

## Customization

### Change Admin Password
Edit `src/pages/AdminDashboard.jsx`:
```javascript
const ADMIN_PASSWORD = 'your-secure-password'
```

### Modify WhatsApp Messages
Edit the `messages` object in `sendWhatsAppMessage` function:
```javascript
const messages = {
  confirm: `Your custom confirmation message...`,
  reminder: `Your custom reminder message...`,
  followup: `Your custom follow-up message...`
}
```

### Add WhatsApp Country Code
Currently set to India (+91). Change in:
```javascript
const whatsappNumber = booking.whatsapp.replace(/\D/g, '')
const whatsappUrl = `https://wa.me/91${whatsappNumber}?text=...`
//                                    ^^ Change country code here
```

---

## Security Recommendations

### For Production Deployment:

1. **Authentication**
   - Implement JWT tokens
   - Use secure session management
   - Add role-based access control

2. **Data Protection**
   - Encrypt sensitive data
   - Use HTTPS only
   - Implement CORS properly

3. **Backend API**
   - Create REST/GraphQL API
   - Add rate limiting
   - Validate all inputs

4. **Database**
   - Use proper database instead of localStorage
   - Regular backups
   - Data encryption at rest

---

## Troubleshooting

### Bookings not showing?
- Check if bookings were submitted through the form
- Open browser console and check localStorage: `localStorage.getItem('yogaBookings')`
- Clear cache and reload

### WhatsApp not opening?
- Ensure WhatsApp is installed on device
- Check phone number format (10 digits)
- Verify country code is correct

### Can't login?
- Default password: `admin123`
- Check for typos
- Clear browser cache

---

## Support

For technical support or customization requests, contact your developer.

**Divine Bliss Yoga** - Transform Within ✨
