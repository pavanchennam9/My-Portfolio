# Pavan Chennam — Portfolio Website

## 📁 Project Folder Structure

```
portfolio/
├── index.html        ← Main HTML file
├── style.css         ← All styles (dark/light theme, animations)
├── script.js         ← Interactions, animations, scroll reveal
├── profile.jpg       ← ⚠️ Add your profile photo here
├── resume.pdf        ← ⚠️ Add your resume PDF here (optional)
└── README.md         ← This file
```

---

## 🚀 How to Run

### Option 1 — Open Directly (Simplest)
1. Place `profile.jpg` (your photo) in the same folder as `index.html`
2. Double-click `index.html` to open in any browser
3. Done!

### Option 2 — Local Dev Server (Recommended for full features)
If you have Node.js installed:
```bash
cd portfolio
npx serve .
```
Then open http://localhost:3000

Or with Python:
```bash
cd portfolio
python -m http.server 8080
```
Then open http://localhost:8080

---

## 🖼️ Adding Your Profile Photo

1. Name your photo file exactly: `profile.jpg`
2. Place it in the portfolio folder (same directory as `index.html`)
3. Works with `.jpg`, `.jpeg`, `.png`, `.webp` — just update `src="profile.jpg"` in index.html

If no photo is provided, the initials "PC" will show instead.

---

## 📄 Adding Your Resume

1. Save your resume as `resume.pdf` in the portfolio folder
2. In `script.js`, find the `downloadBtn` listener and replace the `alert(...)` with:
```js
window.open('resume.pdf', '_blank');
```

---

## 🌐 Deploying Online

### Netlify (Free, Easiest)
1. Go to https://netlify.com
2. Drag & drop your portfolio folder onto the deploy box
3. Your site is live instantly!

### GitHub Pages
1. Push the folder to a GitHub repository
2. Go to Settings → Pages → Deploy from branch (main)
3. Your site will be at `https://yourusername.github.io/portfolio`

---

## ✨ Features

- 🌙 Dark / Light theme toggle (persists across sessions)
- 📱 Fully mobile responsive
- 🎞️ Scroll reveal animations (IntersectionObserver)
- 📊 Animated skill progress bars
- 🃏 Glassmorphism project cards with hover effects
- 🔢 Animated counter statistics
- ✉️ Interactive contact form
- 🖱️ Subtle cursor trail effect (desktop)
- ⌨️ Typing animation for tagline
- 🌀 Parallax hero background on mouse move
- ⬆️ Back to top button
- 🔢 Count-up stats animation

---

## 🛠️ Customization

- **Colors**: Edit CSS variables at the top of `style.css` under `:root`
- **Fonts**: Change Google Fonts import in `index.html` `<head>`
- **Content**: Update text directly in `index.html`
- **Projects**: Add/remove `.project-card` blocks in the projects section
- **Skills**: Adjust `data-width` values in skill bar items
