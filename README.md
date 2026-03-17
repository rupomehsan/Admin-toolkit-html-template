# Admin Toolkit - Quick Start Guide

## 🚀 How to Run the Template

The template requires a local web server to work properly due to JavaScript module security restrictions (CORS policy).

### Option 1: Using Node.js (Recommended)

**Requirements:** Node.js must be installed on your computer.
- Download from: https://nodejs.org/ (use the LTS version)

**Steps:**
1. Double-click `start.bat` in this folder
2. The server will start automatically
3. Open your browser and go to: `http://localhost:3000`
4. To stop: Press `Ctrl+C` in the terminal

### Option 2: Using Python

**Requirements:** Python must be installed on your computer.
- Download from: https://www.python.org/downloads/

**Steps:**
1. Double-click `start-python.bat` in this folder
2. The server will start automatically
3. Open your browser and go to: `http://localhost:8000`
4. To stop: Press `Ctrl+C` in the terminal

### Option 3: Using VS Code Live Server Extension

1. Install "Live Server" extension in VS Code
2. Right-click on `index.html`
3. Select "Open with Live Server"
4. The template will open automatically in your browser

---

## ❗ Why Do I Need a Local Server?

Modern browsers block JavaScript modules when you open HTML files directly (using `file://` protocol). This is a security feature called **CORS (Cross-Origin Resource Sharing)**.

**The Error:**
```
Access to script from origin 'null' has been blocked by CORS policy
```

**The Solution:**
Serve your files through a local web server using `http://` protocol instead of opening them directly as files.

---

## 📁 Template Structure

```
├── index.html              # Main dashboard (Analytics)
├── ecommerce.html         # E-commerce dashboard
├── css/
│   └── app.css           # Main stylesheet
├── js/                    # JavaScript modules
├── images/               # Image assets
├── svg/                  # SVG icons and logos
├── fonts/                # Custom fonts
├── server.js             # Node.js development server
├── start.bat             # Windows launcher (Node.js)
└── start-python.bat      # Windows launcher (Python)
```

---

## 🛠️ Troubleshooting

### JavaScript Not Working
- Make sure you're accessing the template via `http://localhost` 
- Check browser console for errors (F12)
- Clear your browser cache (Ctrl+Shift+Delete)

### Port Already in Use
If you see "port already in use" error:
- Close any other application using that port
- Or change the port in `server.js` (Node.js) or `start-python.bat` (Python)

### Server Won't Start
- Ensure Node.js or Python is installed correctly
- Try running `node --version` or `python --version` in Command Prompt
- Restart your computer and try again

---

## 🌐 Browser Compatibility

- Chrome/Edge: ✅ Fully supported
- Firefox: ✅ Fully supported
- Safari: ✅ Fully supported
- Opera: ✅ Fully supported

---

## 📝 Notes

- All pages are accessible through the sidebar navigation
- The template uses Tailwind CSS for styling
- Dark mode is supported (toggle in the UI)
- Responsive design works on all screen sizes

---

## 🔗 Useful Links

- Node.js Download: https://nodejs.org/
- Python Download: https://www.python.org/downloads/
- VS Code Download: https://code.visualstudio.com/

---

**Need Help?**
Make sure you're running the template through a local server as described above. Never open HTML files directly from File Explorer if they use JavaScript modules.
