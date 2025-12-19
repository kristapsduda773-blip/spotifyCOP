// Music Player Application
class MusicPlayer {
    constructor() {
        this.tracks = [];
        this.currentTrackIndex = -1;
        this.audio = new Audio();
        this.isPlaying = false;
        this.isShuffle = false;
        this.repeatMode = 'off'; // 'off', 'all', 'one'
        this.currentView = 'grid';
        
        this.initializeElements();
        this.attachEventListeners();
        this.loadFromLocalStorage();
    }

    initializeElements() {
        // File input
        this.fileInput = document.getElementById('fileInput');
        this.addMusicBtn = document.getElementById('addMusicBtn');
        this.welcomeAddBtn = document.getElementById('welcomeAddBtn');
        
        // Sections
        this.welcomeSection = document.getElementById('welcomeSection');
        this.librarySection = document.getElementById('librarySection');
        
        // Track displays
        this.tracksGrid = document.getElementById('tracksGrid');
        this.tracksList = document.getElementById('tracksList');
        this.tracksTableBody = document.getElementById('tracksTableBody');
        
        // View controls
        this.viewButtons = document.querySelectorAll('.view-btn');
        
        // Playback controls
        this.playPauseBtn = document.getElementById('playPauseBtn');
        this.prevBtn = document.getElementById('prevBtn');
        this.nextBtn = document.getElementById('nextBtn');
        this.shuffleBtn = document.getElementById('shuffleBtn');
        this.repeatBtn = document.getElementById('repeatBtn');
        
        // Progress
        this.progressInput = document.getElementById('progressInput');
        this.progressFill = document.getElementById('progressFill');
        this.progressThumb = document.getElementById('progressThumb');
        this.currentTime = document.getElementById('currentTime');
        this.totalTime = document.getElementById('totalTime');
        
        // Volume
        this.volumeInput = document.getElementById('volumeInput');
        this.volumeFill = document.getElementById('volumeFill');
        this.volumeBtn = document.getElementById('volumeBtn');
        
        // Now playing
        this.currentTitle = document.getElementById('currentTitle');
        this.currentArtist = document.getElementById('currentArtist');
        this.currentAlbumArt = document.getElementById('currentAlbumArt');
    }

    attachEventListeners() {
        // File selection
        this.addMusicBtn.addEventListener('click', () => this.fileInput.click());
        this.welcomeAddBtn.addEventListener('click', () => this.fileInput.click());
        this.fileInput.addEventListener('change', (e) => this.handleFileSelect(e));
        
        // View switching
        this.viewButtons.forEach(btn => {
            btn.addEventListener('click', () => this.switchView(btn.dataset.view));
        });
        
        // Playback controls
        this.playPauseBtn.addEventListener('click', () => this.togglePlayPause());
        this.prevBtn.addEventListener('click', () => this.playPrevious());
        this.nextBtn.addEventListener('click', () => this.playNext());
        this.shuffleBtn.addEventListener('click', () => this.toggleShuffle());
        this.repeatBtn.addEventListener('click', () => this.toggleRepeat());
        
        // Progress bar
        this.progressInput.addEventListener('input', (e) => this.seek(e.target.value));
        
        // Volume control
        this.volumeInput.addEventListener('input', (e) => this.setVolume(e.target.value));
        this.volumeBtn.addEventListener('click', () => this.toggleMute());
        
        // Audio events
        this.audio.addEventListener('timeupdate', () => this.updateProgress());
        this.audio.addEventListener('ended', () => this.handleTrackEnd());
        this.audio.addEventListener('loadedmetadata', () => this.updateDuration());
        this.audio.addEventListener('play', () => this.updatePlayingState(true));
        this.audio.addEventListener('pause', () => this.updatePlayingState(false));
    }

    async handleFileSelect(event) {
        const files = Array.from(event.target.files);
        
        for (const file of files) {
            if (file.type.startsWith('audio/')) {
                const track = await this.createTrackFromFile(file);
                this.tracks.push(track);
            }
        }
        
        this.saveToLocalStorage();
        this.renderTracks();
        this.showLibrary();
        
        // Reset file input
        this.fileInput.value = '';
    }

    async createTrackFromFile(file) {
        const url = URL.createObjectURL(file);
        
        // Try to extract metadata
        const track = {
            id: Date.now() + Math.random(),
            title: file.name.replace(/\.[^/.]+$/, ''),
            artist: 'Unknown Artist',
            album: 'Unknown Album',
            duration: 0,
            url: url,
            file: file,
            albumArt: null
        };

        // Try to get duration and metadata
        try {
            const metadata = await this.extractMetadata(file);
            Object.assign(track, metadata);
        } catch (error) {
            console.log('Could not extract metadata:', error);
        }

        return track;
    }

    extractMetadata(file) {
        return new Promise((resolve) => {
            const audio = new Audio();
            const url = URL.createObjectURL(file);
            
            audio.addEventListener('loadedmetadata', () => {
                const metadata = {
                    duration: audio.duration
                };
                
                // Try to parse filename for artist and title
                const filename = file.name.replace(/\.[^/.]+$/, '');
                const parts = filename.split('-').map(s => s.trim());
                
                if (parts.length >= 2) {
                    metadata.artist = parts[0];
                    metadata.title = parts.slice(1).join(' - ');
                }
                
                URL.revokeObjectURL(url);
                resolve(metadata);
            });
            
            audio.addEventListener('error', () => {
                URL.revokeObjectURL(url);
                resolve({});
            });
            
            audio.src = url;
        });
    }

    showLibrary() {
        this.welcomeSection.style.display = 'none';
        this.librarySection.style.display = 'block';
    }

    switchView(view) {
        this.currentView = view;
        this.viewButtons.forEach(btn => {
            btn.classList.toggle('active', btn.dataset.view === view);
        });
        
        if (view === 'grid') {
            this.tracksGrid.style.display = 'grid';
            this.tracksList.style.display = 'none';
        } else {
            this.tracksGrid.style.display = 'none';
            this.tracksList.style.display = 'block';
        }
    }

    renderTracks() {
        this.renderGridView();
        this.renderListView();
    }

    renderGridView() {
        this.tracksGrid.innerHTML = '';
        
        this.tracks.forEach((track, index) => {
            const card = document.createElement('div');
            card.className = 'track-card';
            card.innerHTML = `
                <div class="track-card-image">
                    ${track.albumArt ? 
                        `<img src="${track.albumArt}" alt="${track.title}">` :
                        '<i class="fa-solid fa-music"></i>'
                    }
                    <div class="play-overlay">
                        <i class="fa-solid fa-play"></i>
                    </div>
                </div>
                <div class="track-card-title">${this.escapeHtml(track.title)}</div>
                <div class="track-card-artist">${this.escapeHtml(track.artist)}</div>
            `;
            
            card.addEventListener('click', () => this.playTrack(index));
            this.tracksGrid.appendChild(card);
        });
    }

    renderListView() {
        this.tracksTableBody.innerHTML = '';
        
        this.tracks.forEach((track, index) => {
            const row = document.createElement('tr');
            row.className = this.currentTrackIndex === index && this.isPlaying ? 'playing' : '';
            row.innerHTML = `
                <td>${index + 1}</td>
                <td class="track-title-cell">${this.escapeHtml(track.title)}</td>
                <td class="track-artist-cell">${this.escapeHtml(track.artist)}</td>
                <td class="track-album-cell">${this.escapeHtml(track.album)}</td>
                <td>${this.formatTime(track.duration)}</td>
            `;
            
            row.addEventListener('click', () => this.playTrack(index));
            this.tracksTableBody.appendChild(row);
        });
    }

    playTrack(index) {
        if (index < 0 || index >= this.tracks.length) return;
        
        this.currentTrackIndex = index;
        const track = this.tracks[index];
        
        this.audio.src = track.url;
        this.audio.play();
        
        this.updateNowPlaying();
        this.updatePlayingHighlight();
    }

    togglePlayPause() {
        if (this.tracks.length === 0) {
            this.fileInput.click();
            return;
        }
        
        if (this.currentTrackIndex === -1) {
            this.playTrack(0);
            return;
        }
        
        if (this.isPlaying) {
            this.audio.pause();
        } else {
            this.audio.play();
        }
    }

    playNext() {
        if (this.tracks.length === 0) return;
        
        let nextIndex;
        if (this.isShuffle) {
            nextIndex = Math.floor(Math.random() * this.tracks.length);
        } else {
            nextIndex = (this.currentTrackIndex + 1) % this.tracks.length;
        }
        
        this.playTrack(nextIndex);
    }

    playPrevious() {
        if (this.tracks.length === 0) return;
        
        // If more than 3 seconds have played, restart current track
        if (this.audio.currentTime > 3) {
            this.audio.currentTime = 0;
            return;
        }
        
        let prevIndex;
        if (this.isShuffle) {
            prevIndex = Math.floor(Math.random() * this.tracks.length);
        } else {
            prevIndex = (this.currentTrackIndex - 1 + this.tracks.length) % this.tracks.length;
        }
        
        this.playTrack(prevIndex);
    }

    handleTrackEnd() {
        if (this.repeatMode === 'one') {
            this.audio.currentTime = 0;
            this.audio.play();
        } else if (this.repeatMode === 'all' || this.currentTrackIndex < this.tracks.length - 1) {
            this.playNext();
        } else {
            this.updatePlayingState(false);
        }
    }

    toggleShuffle() {
        this.isShuffle = !this.isShuffle;
        this.shuffleBtn.classList.toggle('active', this.isShuffle);
    }

    toggleRepeat() {
        const modes = ['off', 'all', 'one'];
        const currentIndex = modes.indexOf(this.repeatMode);
        this.repeatMode = modes[(currentIndex + 1) % modes.length];
        
        const icon = this.repeatBtn.querySelector('i');
        
        if (this.repeatMode === 'off') {
            this.repeatBtn.classList.remove('active');
            icon.className = 'fa-solid fa-repeat';
        } else if (this.repeatMode === 'all') {
            this.repeatBtn.classList.add('active');
            icon.className = 'fa-solid fa-repeat';
        } else {
            this.repeatBtn.classList.add('active');
            icon.className = 'fa-solid fa-repeat-1';
        }
    }

    seek(value) {
        const time = (value / 100) * this.audio.duration;
        if (!isNaN(time)) {
            this.audio.currentTime = time;
        }
    }

    setVolume(value) {
        this.audio.volume = value / 100;
        this.volumeFill.style.width = value + '%';
        this.updateVolumeIcon(value);
    }

    toggleMute() {
        if (this.audio.volume > 0) {
            this.audio.volume = 0;
            this.volumeInput.value = 0;
            this.volumeFill.style.width = '0%';
        } else {
            this.audio.volume = 0.7;
            this.volumeInput.value = 70;
            this.volumeFill.style.width = '70%';
        }
        this.updateVolumeIcon(this.audio.volume * 100);
    }

    updateVolumeIcon(volume) {
        const icon = this.volumeBtn.querySelector('i');
        if (volume === 0) {
            icon.className = 'fa-solid fa-volume-xmark';
        } else if (volume < 50) {
            icon.className = 'fa-solid fa-volume-low';
        } else {
            icon.className = 'fa-solid fa-volume-high';
        }
    }

    updateProgress() {
        if (!this.audio.duration) return;
        
        const percent = (this.audio.currentTime / this.audio.duration) * 100;
        this.progressFill.style.width = percent + '%';
        this.progressThumb.style.left = percent + '%';
        this.progressInput.value = percent;
        
        this.currentTime.textContent = this.formatTime(this.audio.currentTime);
    }

    updateDuration() {
        this.totalTime.textContent = this.formatTime(this.audio.duration);
    }

    updatePlayingState(playing) {
        this.isPlaying = playing;
        const icon = this.playPauseBtn.querySelector('i');
        icon.className = playing ? 'fa-solid fa-pause' : 'fa-solid fa-play';
    }

    updateNowPlaying() {
        if (this.currentTrackIndex === -1) return;
        
        const track = this.tracks[this.currentTrackIndex];
        this.currentTitle.textContent = track.title;
        this.currentArtist.textContent = track.artist;
        
        if (track.albumArt) {
            this.currentAlbumArt.innerHTML = `<img src="${track.albumArt}" alt="${track.title}">`;
        } else {
            this.currentAlbumArt.innerHTML = '<i class="fa-solid fa-music"></i>';
        }
    }

    updatePlayingHighlight() {
        // Update list view
        const rows = this.tracksTableBody.querySelectorAll('tr');
        rows.forEach((row, index) => {
            row.classList.toggle('playing', index === this.currentTrackIndex && this.isPlaying);
        });
    }

    formatTime(seconds) {
        if (isNaN(seconds)) return '0:00';
        
        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    saveToLocalStorage() {
        try {
            // We can't save the actual file objects, so we save metadata only
            const tracksData = this.tracks.map(track => ({
                id: track.id,
                title: track.title,
                artist: track.artist,
                album: track.album,
                duration: track.duration,
                fileName: track.file.name
            }));
            
            localStorage.setItem('musicPlayerTracks', JSON.stringify(tracksData));
        } catch (error) {
            console.error('Error saving to localStorage:', error);
        }
    }

    loadFromLocalStorage() {
        try {
            const savedTracks = localStorage.getItem('musicPlayerTracks');
            if (savedTracks) {
                // Note: We can't restore the actual audio files from localStorage
                // This would require the user to re-select their files
                // But we keep this method for potential future enhancements
            }
        } catch (error) {
            console.error('Error loading from localStorage:', error);
        }
    }
}

// Initialize the player when the page loads
let player;
document.addEventListener('DOMContentLoaded', () => {
    player = new MusicPlayer();
    
    // Set initial volume
    player.audio.volume = 0.7;
    
    // Set up Electron IPC listeners if running in Electron
    if (window.electronAPI) {
        setupElectronIntegration();
    }
});

// Electron integration
function setupElectronIntegration() {
    // Handle file select trigger from menu
    window.electronAPI.onTriggerFileSelect(() => {
        if (player && player.fileInput) {
            player.fileInput.click();
        }
    });
    
    // Handle playback controls from menu
    window.electronAPI.onPlaybackControl((action) => {
        if (!player) return;
        
        switch (action) {
            case 'play-pause':
                player.togglePlayPause();
                break;
            case 'next':
                player.playNext();
                break;
            case 'prev':
                player.playPrevious();
                break;
            case 'shuffle':
                player.toggleShuffle();
                break;
            case 'repeat':
                player.toggleRepeat();
                break;
        }
    });
    
    // Handle view controls from menu
    window.electronAPI.onViewControl((view) => {
        if (player) {
            player.switchView(view);
        }
    });
}

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    if (!player) return;
    
    // Space bar to play/pause
    if (e.code === 'Space' && e.target === document.body) {
        e.preventDefault();
        player.togglePlayPause();
    }
    
    // Arrow keys for seeking
    if (e.code === 'ArrowLeft') {
        player.audio.currentTime = Math.max(0, player.audio.currentTime - 5);
    }
    if (e.code === 'ArrowRight') {
        player.audio.currentTime = Math.min(player.audio.duration, player.audio.currentTime + 5);
    }
    
    // Arrow keys for volume
    if (e.code === 'ArrowUp') {
        e.preventDefault();
        const newVolume = Math.min(100, player.volumeInput.value * 1 + 10);
        player.volumeInput.value = newVolume;
        player.setVolume(newVolume);
    }
    if (e.code === 'ArrowDown') {
        e.preventDefault();
        const newVolume = Math.max(0, player.volumeInput.value * 1 - 10);
        player.volumeInput.value = newVolume;
        player.setVolume(newVolume);
    }
});
