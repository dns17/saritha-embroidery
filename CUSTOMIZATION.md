# QUICK CUSTOMIZATION GUIDE

## 🎯 Most Important Changes to Make

### 1. PHONE NUMBER & WHATSAPP
**Find these locations and replace `919876543210` with YOUR phone number:**

**In index.html** (lines to search for):
- Line ~65: `<a href="https://wa.me/919876543210?text=...`
- Line ~295: `<a href="https://wa.me/919876543210?text=...`
- Line ~420: `<a href="tel:+919876543210">`
- Line ~426: `<a href="https://wa.me/919876543210?text=...`
- Line ~451: `<a href="https://wa.me/919876543210" target="_blank"`

**In script.js** (line ~114):
```javascript
const whatsappPhone = '919876543210'; // Change to YOUR number
```

---

### 2. BUSINESS NAME & TAGLINE
Currently: "Saritha Embroidarie" | "Beautiful Custom Embroidery Designs"

To change:
1. Find & Replace `Saritha Embroidarie` in index.html
2. Update the tagline "Beautiful Custom Embroidery Designs" if needed

---

### 3. ADDRESS
Currently: "Machilipatnam, Andhra Pradesh, India"

Find and replace in index.html (~line 416):
```html
<p>Machilipatnam, Andhra Pradesh, India</p>
```

Also update the Google Maps embed URL (~line 428) - the iframe currently shows Machilipatnam.

---

### 4. SOCIAL MEDIA LINKS

**YouTube** (~line 451):
```html
<a href="https://youtube.com" target="_blank"
```
Change `https://youtube.com` to your actual YouTube channel URL

**Instagram** (~line 454):
```html
<a href="https://instagram.com" target="_blank"
```
Change `https://instagram.com` to your actual Instagram profile

**WhatsApp** (~line 448):
Already linked to phone number - will auto-update when you change phone number

---

### 5. IMAGES

Currently using Unsplash placeholder images. To use your own embroidery photos:

1. **Create an `images/` folder** in the website directory
2. **Add your images** (recommend: 400x400px JPG/PNG)
3. **Find image URLs in index.html** and replace:

Example - Wedding Collection images (~line 160):
```html
<!-- BEFORE -->
<img src="https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400&h=400&fit=crop" alt="Bridal Blouse">

<!-- AFTER -->
<img src="images/bridal-blouse.jpg" alt="Bridal Blouse">
```

---

### 6. CUSTOMER REVIEWS

Update the 4 review cards (~lines 359-413):

```html
<p class="review-text">"YOUR CUSTOMER'S ACTUAL REVIEW HERE"</p>
<p class="review-author">- Customer Name</p>
```

---

### 7. ABOUT SECTION

Update the business description (~lines 336-344):

```html
<p class="about-text">
    YOUR BUSINESS DESCRIPTION HERE...
</p>
```

---

## 🎨 DESIGN CUSTOMIZATION

### Change Colors
Edit `styles.css` top section (~lines 8-16):

```css
:root {
    --primary-color: #fff5f7;      /* Light Pink */
    --secondary-color: #fef9f3;    /* Cream */
    --accent-color: #d4af37;       /* Gold - MAIN COLOR */
    --text-dark: #2c2c2c;
    --text-light: #666666;
    --border-color: #e8dcc8;
}
```

### Change Fonts
Find in `styles.css` (~line 23):
```css
font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
```

Popular alternatives:
- `'Poppins', sans-serif` - Modern
- `'Playfair Display', serif` - Elegant
- `'Open Sans', sans-serif` - Clean
- `'Raleway', sans-serif` - Minimal

---

## 📝 CATEGORY NAMES

To rename gallery categories, update TWO places:

1. **Tab buttons** (~lines 131-137):
```html
<button class="tab-btn active" data-category="wedding">CHANGE THIS</button>
```

2. **Category title** (~line 143):
```html
<h3 class="category-title">CHANGE THIS</h3>
```

Always keep the `data-category` value the same in both places.

---

## ✅ FINAL CHECKLIST

Before going live, verify:

- [ ] Phone number updated (test WhatsApp link)
- [ ] Business name updated
- [ ] Address correct
- [ ] Images uploaded and working
- [ ] Social media links correct
- [ ] Customer reviews personalized
- [ ] About section reflects your business
- [ ] Tested on mobile device
- [ ] All links working (test in browser)
- [ ] No broken images

---

## 🚀 TESTING LOCALLY

Before deploying, test locally:

1. **Open in Browser**:
   - Right-click `index.html` → Open with Chrome/Firefox

2. **Test All Features**:
   - Click navigation links
   - Try category tabs
   - Hover over images
   - Test WhatsApp buttons
   - Click on all social links
   - Check mobile view (Resize browser)

3. **Check Mobile** (Chrome DevTools):
   - Press F12
   - Click device icon (top left)
   - Select iPhone or Android
   - Test swipe gesture

---

## 🔗 USEFUL LINKS

- **Unsplash Images**: https://unsplash.com (free embroidery photos)
- **Color Picker**: https://www.google.com/search?q=color+picker
- **Google Maps Embed**: https://maps.google.com (get embed code)
- **WhatsApp Link Generator**: https://wa.me/

---

## 📱 GOOGLE MAPS CUSTOMIZATION

Current map shows Machilipatnam. To change:

1. Go to https://maps.google.com
2. Search your location
3. Click "Share" button (top right)
4. Click "Embed a map"
5. Copy the iframe code
6. Replace in `index.html` (~line 428)

---

## ⚡ PERFORMANCE OPTIMIZATION

Images are the biggest file size. To speed up:

1. **Compress images**: Use TinyPNG.com
2. **Use WebP format**: Smaller, modern format
3. **Lazy loading**: Already implemented (images load on scroll)

---

**Questions? Check README.md or contact your developer.**
