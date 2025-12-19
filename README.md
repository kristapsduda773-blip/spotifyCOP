# Spotify Local Music Player 🎵

A beautiful, Spotify-inspired music player desktop application that plays music from your local files. Built with Electron, HTML, CSS, and JavaScript.

![App Preview](icon.png)

## Features

✨ **Spotify-Inspired Design**
- Authentic dark theme with Spotify colors
- Sidebar with navigation and playlists
- Grid and list view for your music library
- Smooth animations and transitions
- Responsive design

🎵 **Full-Featured Music Player**
- Play, pause, skip tracks
- Shuffle and repeat modes (off/all/one)
- Volume control with mute
- Seek bar for navigation
- "Now Playing" section with track info
- Keyboard shortcuts

📁 **Local File Support**
- Import multiple audio files at once
- Supports all common audio formats (MP3, WAV, OGG, FLAC, etc.)
- Automatic metadata extraction from filenames
- Persistent library (tracks remembered between sessions)

🖥️ **Desktop Application**
- Native desktop app (Windows, Mac, Linux)
- Menu bar integration
- Runs independently without a browser
- System tray support (coming soon)

## Installation

### Prerequisites
- **Node.js** (v16 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js)

### Quick Install

#### On Linux/Mac:
```bash
./install.sh
```

#### On Windows:
```batch
install.bat
```

### Manual Install:
```bash
npm install
```

## How to Launch

### Easy Launch

#### On Linux/Mac:
```bash
./launch.sh
```

#### On Windows:
```batch
launch.bat
```

### Using npm:
```bash
npm start
```

## How to Use

1. **Launch the app** using one of the methods above
2. **Add your music:**
   - Click "Add Music" button in the sidebar
   - Or use menu: File → Add Music Files
   - Or press `Ctrl+O` / `Cmd+O`
   - Select one or multiple audio files from your computer
3. **Play your music:**
   - Click on any track to start playing
   - Use the playback controls at the bottom
   - Switch between grid and list view

## Keyboard Shortcuts

### Global
- `Space` - Play/Pause
- `Ctrl/Cmd + O` - Add Music Files
- `Ctrl/Cmd + Q` - Quit

### Playback
- `Ctrl/Cmd + →` - Next Track
- `Ctrl/Cmd + ←` - Previous Track
- `Ctrl/Cmd + S` - Toggle Shuffle
- `Ctrl/Cmd + R` - Toggle Repeat
- `↑` - Volume Up
- `↓` - Volume Down
- `←` - Seek Backward
- `→` - Seek Forward

### View
- `Ctrl/Cmd + 1` - Grid View
- `Ctrl/Cmd + 2` - List View

## Menu Bar

The app includes a full menu bar with:
- **File Menu:** Add music, quit
- **Playback Menu:** Control playback, shuffle, repeat
- **View Menu:** Switch views, toggle fullscreen, developer tools
- **Window Menu:** Minimize, zoom, close
- **Help Menu:** About, keyboard shortcuts

## File Naming Convention

For best results, name your audio files using this format:
```
Artist Name - Song Title.mp3
```

The player will automatically parse the filename to extract artist and title information.

## Building Installers

You can build standalone installers for distribution:

### Build for current platform:
```bash
npm run build
```

### Build for specific platforms:
```bash
npm run build:mac     # macOS .dmg
npm run build:win     # Windows installer
npm run build:linux   # Linux AppImage/deb
```

The built apps will be in the `dist` folder.

## Project Structure

```
spotify-local-player/
├── index.html          # Main HTML structure
├── styles.css          # Spotify-inspired styling
├── app.js             # Music player logic
├── main.js            # Electron main process
├── preload.js         # Electron preload script
├── package.json       # Project configuration
├── icon.png           # App icon
├── install.sh         # Linux/Mac installer
├── launch.sh          # Linux/Mac launcher
├── install.bat        # Windows installer
├── launch.bat         # Windows launcher
└── README.md          # This file
```

## Technical Details

- **Electron** - Desktop app framework
- **Web Audio API** - For audio playback
- **File API** - For local file handling
- **LocalStorage** - For saving library metadata
- **Font Awesome** - For icons
- **Pure Vanilla JavaScript** - No framework dependencies
- **CSS Grid & Flexbox** - For responsive layout

## Browser Compatibility (Web Version)

The app also works in browsers if you open `index.html` directly:
- Chrome/Edge (recommended)
- Firefox
- Safari
- Opera

## Features Coming Soon

- [ ] Playlist creation and management
- [ ] Album art extraction from audio files
- [ ] Audio visualization
- [ ] Equalizer
- [ ] System media controls integration
- [ ] System tray support
- [ ] Dark/Light theme toggle
- [ ] Export/Import library

## Troubleshooting

### App won't start
- Make sure Node.js is installed: `node --version`
- Run the install script again
- Try deleting `node_modules` and running `npm install`

### No sound
- Check your system volume
- Check the app's volume control
- Make sure your audio files are not corrupted
- Try a different audio file format

### Files won't import
- Make sure the files are valid audio files
- Check file permissions
- Try smaller files first
- Supported formats: MP3, WAV, OGG, FLAC, AAC, M4A

## Privacy & Security

- All your music stays on your device
- Nothing is uploaded to any server
- No tracking or analytics
- The application runs entirely locally
- Open source - you can inspect all the code

## License

MIT License - Free to use and modify for personal use.

## Credits

- Inspired by Spotify's beautiful UI design
- Icons by Font Awesome
- Built with Electron

---

Made with ♥️ for music lovers

Enjoy your music! 🎧
