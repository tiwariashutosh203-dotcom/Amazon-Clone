# Amazon Clone - Complete Guide

A fully functional Amazon e-commerce clone built with HTML, CSS, and vanilla JavaScript. All data persists using localStorage.

---

## 🚀 **Features Implemented**

### ✅ **1. User Authentication**
- **Sign Up** - Create new account with validation
  - Email, Full Name, Phone Number, Password
  - Password confirmation
  - Duplicate email prevention
- **Sign In** - Login with existing account
- **Logout** - Clear session and redirect

**How to Use:**
1. Open `Amazon.html`
2. Click "Hello, Sign in" in navbar
3. Choose "Sign In" or "Create Account"
4. Fill details and submit
5. After login, name appears in navbar with logout button

---

### ✅ **2. Shopping & Cart Management**
- **Browse Products** - 16 products with images, prices, ratings
- **Add to Cart** - Increase/decrease quantities
- **View Cart** - See all cart items with:
  - Product images
  - Prices per item
  - Quantities
  - Item totals
  - Grand total
- **Remove Items** - Delete from cart with one click
- **Cart Persistence** - Data saved to localStorage

**How to Use:**
1. Click product "Add to Cart" button
2. Click cart icon (🛒) in navbar
3. View all items with images and prices
4. Click "Remove from Cart" to delete items
5. Click "Proceed to Checkout" when ready

---

### ✅ **3. Checkout System**
- **Order Summary** - Shows all items being ordered
- **Delivery Form** - Collect customer details:
  - Full Name, Email, Phone
  - Street Address, City, State, Pincode
- **Place Order** - Submit and save order
- **Order Confirmation** - Success message with redirect

**How to Use:**
1. From cart, click "Proceed to Checkout"
2. Fill in all delivery details
3. Review order summary on left side
4. Click "Place Order"
5. Success message shows, redirect after 3 seconds

---

### ✅ **4. Orders & Returns Management**
- **View All Orders** - See order history with status
- **Track Order** - View expected delivery date
- **Cancel Orders** - Cancel if "Processing" status
- **Return Orders** - Return if "Delivered" status
- **Order Details** - View full order information

**How to Use:**
1. Click "Returns & Orders" in navbar
2. See all your orders
3. For **Processing** orders: Click "Cancel Order"
4. For **Delivered** orders: Click "Return Order"
5. Enter reason in modal and confirm
6. Order status updates

**⚠️ Testing Note:**
- New orders start in "Processing" status
- Can only test return feature after changing status to "Delivered"
- Click "📋 Test Mode" button to enable status changer
- Use dropdown to change order status for testing

---

### ✅ **5. Product Database**
- Centralized `products.js` module
- 16 products with complete details:
  - ID, Name, Image, Price
  - Rating (stars and count)
- Shared across all pages

---

### ✅ **6. Persistent Data Storage**
All data saved in browser's localStorage:
- **users** - User accounts
- **currentUser** - Logged-in user session
- **cart** - Current shopping cart
- **orders** - Order history

---

## 📁 **Project Structure**

```
AmazonClone/
├── Amazon.html              # Main homepage
├── Amazon.css               # Main styles
├── Amazon.js                # Main JavaScript
├── products.js              # Product database (shared)
├── cart.html                # Shopping cart page
├── cart.js                  # Cart logic
├── cart-page.js             # Cart display logic
├── checkout.html            # Checkout page
├── checkout.js              # Checkout logic
├── login.html               # Login/Sign up page
├── users.js                 # User authentication
├── returnAndOrder.html      # Orders & returns page
├── returns.js               # Returns logic
├── amazon-logo.webp         # Amazon logo
├── images/                  # Product images folder
│   ├── boatHeadphone.jpg
│   ├── Bike.jpg
│   ├── chips.jpg
│   ├── coldrink.jpg
│   ├── earBuds.jpg
│   ├── iphone16pro-max.jpg
│   ├── keyboard.jpg
│   ├── mackbook.jpg
│   ├── motog96.jpg
│   ├── NoiseSmartWatch.webp
│   ├── pen.jpg
│   ├── samsungMobile.jpg
│   ├── tV.jpg
│   ├── wallet.jpg
│   ├── droneImg.jpg
│   └── [other images]
└── other pages (all.html, location.html, etc.)
```

---

## 🎯 **Complete User Flow**

### **1. First Time User:**
```
Amazon.html 
  → Click "Create Account" 
  → Fill signup form
  → Auto-login
  → Browse products
  → Add to cart
  → View cart
  → Proceed to checkout
  → Fill delivery details
  → Place order
  → Success! Redirected home
```

### **2. Existing User:**
```
Amazon.html 
  → Click "Sign In"
  → Enter credentials
  → Browse & shop
  → Cart & checkout
  → View orders
  → Return/Cancel if needed
```

---

## 🧪 **Testing the Full Flow**

### **Test Scenario 1: Complete Purchase**
1. Open `Amazon.html`
2. Create account (or use existing)
3. Add 2-3 products to cart
4. Click cart → "Proceed to Checkout"
5. Fill delivery form with test data
6. Click "Place Order"
7. Verify success message

### **Test Scenario 2: Return Order**
1. Go to "Returns & Orders" page
2. Click "📋 Test Mode" to enable status changer
3. Click order status dropdown
4. Select "Delivered" status
5. Now click "Return Order" button
6. Enter return reason
7. Verify order status changed to "Returned"

### **Test Scenario 3: Cancel Order**
1. Place a new order (will be in "Processing")
2. Go to "Returns & Orders"
3. Click "Cancel Order"
4. Enter cancellation reason
5. Verify order status changed to "Cancelled"

---

## 💾 **Data Management**

### **View Saved Data (Browser DevTools)**
```javascript
// In browser console:

// View all users
JSON.parse(localStorage.getItem('users'))

// View current logged-in user
JSON.parse(localStorage.getItem('currentUser'))

// View cart items
JSON.parse(localStorage.getItem('cart'))

// View all orders
JSON.parse(localStorage.getItem('orders'))

// Clear all data
localStorage.clear()
```

---

## 🛠️ **Key Technologies**

- **HTML5** - Semantic markup
- **CSS3** - Responsive design, flexbox, grid
- **JavaScript (ES6+)** - Modules, destructuring, arrow functions
- **localStorage API** - Persistent storage
- **LocalStorage** - Mock database (no backend)

---

## ✨ **Responsive Design**

All pages are mobile-responsive:
- Mobile (< 600px)
- Tablet (600px - 768px)
- Desktop (> 768px)

---

## 🔐 **Security Notes**

⚠️ **Not Production Ready** - This is a demo application:
- Passwords stored in plain text (use bcrypt in production)
- No backend server
- No encryption
- Data lost on browser cache clear
- Use for learning/demo purposes only

---

## 📝 **Sample Test Data**

### **Test Account (Create one or use this):**
```
Email: test@example.com
Password: password123
Name: Test User
Phone: 9876543210
```

### **Test Order:**
After placing an order, you can:
- View order details
- Change status to test features
- Return or cancel order
- See order history

---

## 🐛 **Troubleshooting**

### **Orders not showing:**
- Check if orders exist in localStorage
- Open DevTools → Application → localStorage
- Look for "orders" key

### **Cart not persisting:**
- Check if items have correct productId
- Verify products exist in products.js
- Clear cache and reload

### **Return/Cancel not working:**
- Orders must be in "Processing" (to cancel) or "Delivered" (to return)
- Use Test Mode to change status
- Check browser console for errors

### **Images not loading:**
- Verify image files exist in `/images/` folder
- Check file names match products.js
- Use browser DevTools Network tab to debug

---

## 🚀 **Next Steps for Enhancement**

Future improvements could include:
- Backend API integration
- Database (MongoDB/SQL)
- Payment gateway (Razorpay/Stripe)
- Email notifications
- Product search & filtering
- User profile management
- Order tracking with real-time updates
- Reviews & ratings
- Wishlist feature
- Admin panel

---

## 📞 **Need Help?**

Check the browser console (F12 → Console) for debug logs:
- ✅ indicates successful operations
- ⚠️ indicates warnings
- ❌ indicates errors

All operations are logged to help troubleshoot issues.

---

## 🎉 **Enjoy Your Amazon Clone!**

This is a fully functional e-commerce demo. Test all features and enjoy the shopping experience!

**Happy Shopping! 🛍️**
