# Quick Launch Guide 🚀

## First Time Setup

### 1. Install Dependencies

**On Linux/Mac:**
```bash
./install.sh
```

**On Windows:**
```batch
install.bat
```

**Or manually:**
```bash
npm install
```

---

## Launch the App

### Option 1: Use Launch Scripts (Easiest)

**On Linux/Mac:**
```bash
./launch.sh
```

**On Windows:**
```batch
launch.bat
```

### Option 2: Use npm
```bash
npm start
```

---

## What Happens When You Launch

1. The Spotify Local Player window will open
2. You'll see a welcome screen
3. Click "Add Music Files" to import your songs
4. Start enjoying your music!

---

## Quick Tips

- **Add Music:** Click the "Add Music" button or press `Ctrl+O` / `Cmd+O`
- **Play/Pause:** Click any song or press `Space`
- **Switch Views:** Use the grid/list icons in the top right
- **Volume:** Use the volume slider in the bottom right
- **Keyboard Shortcuts:** Check the Help menu for all shortcuts

---

## Troubleshooting

### "Command not found" error
- Make sure you're in the project directory
- Make scripts executable: `chmod +x install.sh launch.sh`

### "Dependencies not installed"
- Run the install script first
- Check that `node_modules` folder exists

### "Node.js not found"
- Install Node.js from https://nodejs.org/
- Restart your terminal after installation

---

## Building Standalone App

To create a distributable app:

```bash
# Build for your current platform
npm run build

# Or build for specific platforms
npm run build:mac      # macOS
npm run build:win      # Windows  
npm run build:linux    # Linux
```

The built app will be in the `dist/` folder and can be installed/run without Node.js!

---

**Enjoy your music!** 🎵
