# Booking Form Feature

## Overview
The booking form is a beautiful modal that appears when users click "BOOK NOW" on any batch or the CTA section. It collects all necessary information and shows a confirmation message.

## Features

### Form Fields
1. **Full Name** (Required)
   - Text input for user's complete name

2. **Email Address** (Required)
   - Email validation included

3. **Phone Number** (Required)
   - 10-digit mobile number validation
   - Pattern: `[0-9]{10}`

4. **Select Batch** (Required)
   - Dropdown with all 6 batch options:
     - Morning Batch (6:30 AM - 7:30 AM)
     - Evening Batch (7:00 PM - 8:00 PM)
     - Weekend Batch (9:00 AM - 10:30 AM)
     - Kids Yoga (5:00 PM - 6:00 PM)
     - Prenatal Yoga (10:00 AM - 11:00 AM)
     - Senior Citizens (8:00 AM - 9:00 AM)
   - Pre-selected if user clicked from a specific batch card

5. **Class Mode** (Required)
   - Radio buttons: OFFLINE / ONLINE
   - Pre-selected based on toggle switch state in pricing section

6. **Additional Message** (Optional)
   - Textarea for any specific requirements or questions

### User Experience

#### Opening the Modal
- Click "BOOK NOW" on any batch card
- Click "START YOUR JOURNEY" in the CTA section
- Modal slides up with fade-in animation
- Background blurs with dark overlay
- Body scroll is disabled

#### Closing the Modal
- Click the X button in top-right corner
- Click outside the modal (on backdrop)
- Automatically closes after successful submission

#### Form Submission
1. User fills out all required fields
2. Clicks "SUBMIT BOOKING REQUEST"
3. Form data is validated
4. Success screen appears with:
   - Green checkmark icon
   - "Thank You!" message
   - Confirmation text
   - WhatsApp follow-up notice
5. Modal auto-closes after 4 seconds

### Design Elements

#### Colors
- Background: White (#FFFFFF)
- Text: Coal Black (#2C2C2C)
- Accent: Sage Green (#8B9D83)
- Input Background: Sand Beige (#F5F3EE)
- Borders: Light Beige (#E8E4DC)

#### Typography
- Headings: Cormorant Garamond (serif)
- Body: Inter (sans-serif)
- Labels: Uppercase with letter spacing

#### Animations
- Modal: Slide up from bottom (0.4s)
- Backdrop: Fade in (0.3s)
- Success icon: Scale animation
- Smooth transitions on all interactions

### Technical Implementation

#### Component: `BookingModal.jsx`
```javascript
Props:
- isOpen: boolean - Controls modal visibility
- onClose: function - Callback to close modal
- selectedBatch: string - Pre-selected batch name
- selectedMode: string - Pre-selected mode (online/offline)
```

#### State Management
- Form data stored in local state
- Submission status tracked
- Auto-reset after successful submission

#### Form Data Structure
```javascript
{
  name: string,
  email: string,
  phone: string,
  batch: string,
  mode: 'online' | 'offline',
  message: string
}
```

### Integration Points

#### Pricing Component
- Each batch card's "BOOK NOW" button opens modal
- Passes batch name and current mode to modal
- Mode syncs with toggle switch state

#### CTA Component
- "START YOUR JOURNEY" button opens modal
- No pre-selected batch (user chooses from dropdown)
- Default mode: offline

### Backend Integration (To Implement)

Replace the console.log in `handleSubmit` with your backend API call:

```javascript
const handleSubmit = async (e) => {
  e.preventDefault()
  
  try {
    // Send to your backend
    const response = await fetch('/api/bookings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData)
    })
    
    if (response.ok) {
      setSubmitted(true)
      // Optionally send WhatsApp notification here
    }
  } catch (error) {
    console.error('Booking failed:', error)
  }
}
```

### WhatsApp Integration (Optional)

You can add automatic WhatsApp notification after form submission:

```javascript
// After successful form submission
const sendWhatsAppNotification = () => {
  const message = `New Booking Request:
Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone}
Batch: ${formData.batch}
Mode: ${formData.mode}
Message: ${formData.message}`
  
  // Send to your business WhatsApp
  window.open(`https://wa.me/1234567890?text=${encodeURIComponent(message)}`)
}
```

### Accessibility

- Keyboard navigation supported
- Focus management (traps focus within modal)
- ESC key to close (can be added)
- ARIA labels for screen readers
- Form validation with clear error messages

### Mobile Responsive

- Full-width on mobile devices
- Scrollable content if needed
- Touch-friendly button sizes
- Optimized for small screens

### Future Enhancements

1. **Email Confirmation**
   - Send automated email to user
   - Include booking details

2. **Calendar Integration**
   - Add to Google Calendar option
   - iCal download

3. **Payment Integration**
   - Advance payment option
   - Payment gateway integration

4. **OTP Verification**
   - Verify phone number via OTP
   - Reduce fake bookings

5. **Availability Check**
   - Show available slots
   - Real-time batch capacity

---

**Note:** Currently, the form data is logged to console. Implement backend API to store bookings in your database.
