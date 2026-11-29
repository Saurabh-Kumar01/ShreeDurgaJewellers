# Jewelry Boutique Website (Python + HTML, CSS & JavaScript Edition)

A clean, standalone website for a gold and silver jewelry physical showroom.
**Zero React, Zero Node.js, Zero build tools required!**

---

## 🚀 How to Run the Website

### Method 1: Using Python (Recommended)
You can run the included Python server (`app.py`), which has **zero external dependencies** (no `pip install` required!):

```bash
# In this directory, run:
python app.py
# or
python3 app.py
```

Then open your browser at:
👉 **`http://localhost:8000`**

*Bonus*: When running with `app.py`, customer inquiries submitted through the contact form are automatically saved into a local `inquiries.json` file!

---

### Method 2: Double-Click (No Server Needed)
You can also directly double-click `index.html` in your file explorer to open it in Chrome, Safari, Edge, or Firefox!

---

## 🛠 How to Make Changes

All files are plain text, well-commented, and easy to edit in VS Code, Notepad, or any code editor:

### 1. Update Shop Name, Address & Contact Details
Open **`settings.js`** and change the fields:
```javascript
window.STORE_SETTINGS = {
  shopName: "Your Jewelry Brand",
  locationAddress: "123 Pearl St, New York, NY",
  phoneWhatsapp: "+1 (555) 012-3456",
  email: "concierge@yourjewelry.com",
  openingHours: "Mon-Sat: 10:00 AM - 7:00 PM"
};
```

### 2. Add or Edit Jewelry Products
Open **`catalog.js`**. Each piece is a simple JavaScript object:
```javascript
{
  id: "prod-gold-001",
  sku: "GLD-001",
  name: "Your Necklace Name",
  metal: "Gold",                 // "Gold" or "Silver"
  purity: "22K (916)",           // "22K (916)", "18K (750)", "925 Sterling"
  hallmarkDetails: "Verified hallmark stamp on clasp.",
  displayPrice: "$1,850",
  images: ["images/your_photo.jpg"],
  description: "Description of your jewelry piece."
}
```

### 3. Change Colors, Fonts & Styles
Open **`style.css`**. The top of the file contains clear color and font variables:
```css
:root {
  --bg-main: #faf9f6;        /* Page background */
  --text-main: #1c1917;      /* Primary text color */
  --gold: #9a7b38;           /* Accent gold color */
  --font-serif: 'Cormorant Garamond', serif;
}
```

### 4. Edit Page Layout & Text
Open **`index.html`** in any text editor. It uses clean, standard semantic HTML5 without any complex templates or frameworks.
