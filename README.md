# 🏨 Champaran Villa — Hotel & Restaurant Website

> **Stay · Dine · Celebrate**

A luxury boutique hotel & restaurant website built with HTML, Tailwind CSS, and vanilla JavaScript.

---

## 🚀 Quick Start

### Preview Locally
Simply open `index.html` in your browser:
```bash
# macOS
open index.html

# Or use a local server (recommended)
npx serve .
# Then visit http://localhost:3000
```

### Deploy to Vercel (Free)

1. **Create a GitHub repository** and push this code:
   ```bash
   git init
   git add .
   git commit -m "Initial commit - Champaran Villa website"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/champaran-villa.git
   git push -u origin main
   ```

2. **Go to [vercel.com](https://vercel.com)** → Sign up with GitHub

3. **Import your repository** → Click "Deploy"

4. **Your site is live!** at `champaran-villa.vercel.app`

### Deploy to Netlify (Alternative)

1. Go to [netlify.com](https://netlify.com) → Sign up
2. Drag and drop the entire project folder
3. Done! Your site is live.

---

## ⚙️ Configuration

**Edit `config.js` to change anything on the website.** No coding knowledge needed!

### What you can change:

| Section | What to change |
|---------|---------------|
| `hotel` | Name, tagline, description, images |
| `contact` | Phone, email, address, map URL |
| `social` | Instagram, Facebook, YouTube links |
| `platforms` | Zomato, Swiggy, Airbnb links |
| `announcement` | Banner text, enable/disable |
| `rooms` | Room names, prices, amenities, images |
| `menu` | Dish names, prices, descriptions, categories |
| `partyHall` | Capacity, pricing, features, events |
| `gallery` | Add/remove gallery images |
| `testimonials` | Guest reviews and ratings |
| `hours` | Operating hours |
| `whatsappMessages` | Pre-filled booking messages |
| `seo` | Page title, description, keywords |

### Example: Change room price
Open `config.js`, find the room, change the price:
```javascript
{
  name: "Deluxe Room",
  price: "₹2,499",  // ← Change this
  ...
}
```

### Example: Add a new menu item
Add an entry in the relevant category:
```javascript
{ name: "New Dish", price: "₹350", description: "Delicious new item", veg: true, bestseller: false },
```

### Example: Add your Instagram
```javascript
social: {
  instagram: "https://instagram.com/YOUR_USERNAME",  // ← Your link
  ...
}
```

---

## 📁 Project Structure

```
champaran/
├── index.html      ← Main page
├── config.js       ← ⚡ All configurable data (edit this!)
├── styles.css      ← Custom styles & animations
├── script.js       ← Website interactivity
├── vercel.json     ← Deployment config
└── README.md       ← This file
```

---

## 📱 Features

- ✅ Fully responsive (mobile, tablet, desktop)
- ✅ WhatsApp booking integration
- ✅ Smooth scroll animations
- ✅ Image gallery with lightbox
- ✅ Interactive menu with category tabs
- ✅ Google Maps integration
- ✅ Floating WhatsApp button
- ✅ SEO optimized
- ✅ Configurable via single file
- ✅ Zero hosting cost

---

## 🔗 Custom Domain (Optional)

After deploying, you can add a custom domain:

1. Buy a domain (e.g., `champaranvilla.com`) from GoDaddy, Namecheap, or Google Domains (~₹500-800/year)
2. In Vercel dashboard → Settings → Domains → Add your domain
3. Update DNS as instructed
4. Done! SSL certificate is automatic.

---

## 📞 Support

For website changes or questions, contact the developer.

**Hotel Contact:** +91 98394 78668

---

© 2026 Champaran Villa Hotel & Restaurant. All rights reserved.
