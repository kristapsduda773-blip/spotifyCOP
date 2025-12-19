# Spotify Local Music Player

A beautiful, Spotify-inspired music player that plays music from your local files. Built with vanilla HTML, CSS, and JavaScript.

## Features

✨ **Spotify-Inspired Design**
- Dark theme with modern UI
- Grid and list view for your music library
- Smooth animations and transitions
- Responsive design

🎵 **Full-Featured Music Player**
- Play, pause, skip tracks
- Shuffle and repeat modes
- Volume control with mute
- Seek bar for navigation
- Keyboard shortcuts

📁 **Local File Support**
- Import multiple audio files at once
- Supports all common audio formats (MP3, WAV, OGG, etc.)
- Automatic metadata extraction from filenames
- Persistent library (tracks remembered between sessions)

## How to Use

1. **Open the Application**
   - Simply open `index.html` in your web browser
   - No installation or build process required!

2. **Add Your Music**
   - Click the "Add Music" button in the sidebar
   - Or click "Add Music Files" in the welcome screen
   - Select one or multiple audio files from your computer

3. **Play Your Music**
   - Click on any track to start playing
   - Use the playback controls at the bottom
   - Switch between grid and list view using the view buttons

## Keyboard Shortcuts

- `Space` - Play/Pause
- `←` - Seek backward 5 seconds
- `→` - Seek forward 5 seconds
- `↑` - Increase volume
- `↓` - Decrease volume

## Controls

### Playback Controls
- **Previous** - Skip to previous track (or restart if > 3 seconds)
- **Play/Pause** - Toggle playback
- **Next** - Skip to next track
- **Shuffle** - Random playback order
- **Repeat** - Off / Repeat All / Repeat One

### Views
- **Grid View** - Album-style cards with artwork placeholders
- **List View** - Traditional table view with track details

## File Naming Convention

For best results, name your audio files using this format:
```
Artist Name - Song Title.mp3
```

The player will automatically parse the filename to extract artist and title information.

## Browser Compatibility

Works on all modern browsers:
- Chrome/Edge (recommended)
- Firefox
- Safari
- Opera

## Technical Details

- **Pure Vanilla JavaScript** - No frameworks or dependencies
- **Web Audio API** - For audio playback
- **File API** - For local file handling
- **LocalStorage** - For saving library metadata
- **Font Awesome** - For icons
- **CSS Grid & Flexbox** - For responsive layout

## Limitations

- Audio files are loaded into browser memory using URLs
- Large music libraries may use significant browser memory
- Files need to be re-imported after clearing browser data
- No cloud storage or sync features (all local)

## Privacy

All your music stays on your device. Nothing is uploaded to any server. The application runs entirely in your browser.

## License

Free to use and modify for personal use.

---

Enjoy your music! 🎵
