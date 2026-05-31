/* ======================================================
   AURA Music Player — Core Engine
   ====================================================== */

// ── Song Catalogue ──────────────────────────────────────
const SONG_CATALOGUE = [
    {
        title: 'Midnight Reverie',
        artist: 'Lunar Drift',
        duration: 40,
        gradient: 'linear-gradient(135deg, #1a0a2e, #3d1a6e, #7b2d8e)',
        frequencies: [220, 261.63, 329.63],       // Am
        waveType: 'sine',
        arpeggioSpeed: 0.8,
    },
    {
        title: 'Golden Horizons',
        artist: 'Amber Collective',
        duration: 35,
        gradient: 'linear-gradient(135deg, #4a2c0a, #b8860b, #daa520)',
        frequencies: [261.63, 329.63, 392],        // C
        waveType: 'sine',
        arpeggioSpeed: 1.2,
    },
    {
        title: 'Velvet Shadows',
        artist: 'Nocturne Echo',
        duration: 42,
        gradient: 'linear-gradient(135deg, #0a1628, #1a3a5c, #2a6a8a)',
        frequencies: [293.66, 349.23, 440],        // Dm
        waveType: 'sine',
        arpeggioSpeed: 0.6,
    },
    {
        title: 'Crystal Cascade',
        artist: 'Prism Atelier',
        duration: 33,
        gradient: 'linear-gradient(135deg, #0d2818, #1a6b3c, #2ecc71)',
        frequencies: [196, 246.94, 293.66],        // G
        waveType: 'triangle',
        arpeggioSpeed: 1.5,
    },
    {
        title: 'Amber Dusk',
        artist: 'Horizon Studio',
        duration: 38,
        gradient: 'linear-gradient(135deg, #3d0c02, #c0392b, #e67e22)',
        frequencies: [174.61, 220, 261.63],        // F
        waveType: 'sine',
        arpeggioSpeed: 1.0,
    },
    {
        title: 'Ethereal Pulse',
        artist: 'Digital Silk',
        duration: 45,
        gradient: 'linear-gradient(135deg, #0a0a2a, #2c1654, #6c3483)',
        frequencies: [164.81, 196, 246.94],        // Em
        waveType: 'sine',
        arpeggioSpeed: 0.9,
    },
];

// ── The Weeknd — Dark Atmospheric R&B Synths ────────────
const WEEKND_CATALOGUE = [
    {
        title: 'Blinding Neon',
        artist: 'The Weeknd',
        duration: 48,
        gradient: 'linear-gradient(135deg, #1a0011, #8b0040, #ff1a5c)',
        frequencies: [220, 277.18, 329.63],         // Am (dark minor)
        waveType: 'sine',
        arpeggioSpeed: 1.1,
    },
    {
        title: 'After Hours Drift',
        artist: 'The Weeknd',
        duration: 52,
        gradient: 'linear-gradient(135deg, #0d0014, #3a0055, #7b1fa2)',
        frequencies: [196, 233.08, 293.66],         // G#m  
        waveType: 'sine',
        arpeggioSpeed: 0.7,
    },
    {
        title: 'Starboy Pulse',
        artist: 'The Weeknd',
        duration: 44,
        gradient: 'linear-gradient(135deg, #1a0a0a, #6b1a1a, #c0392b)',
        frequencies: [261.63, 311.13, 369.99],      // C#m
        waveType: 'triangle',
        arpeggioSpeed: 1.3,
    },
    {
        title: 'Heartless Echo',
        artist: 'The Weeknd',
        duration: 40,
        gradient: 'linear-gradient(135deg, #0a0010, #2d004f, #5c1a8e)',
        frequencies: [174.61, 207.65, 261.63],      // Fm  
        waveType: 'sine',
        arpeggioSpeed: 0.9,
    },
    {
        title: 'Save Your Tears',
        artist: 'The Weeknd',
        duration: 46,
        gradient: 'linear-gradient(135deg, #140008, #5a0028, #b3004a)',
        frequencies: [246.94, 293.66, 349.23],      // Bm  
        waveType: 'sine',
        arpeggioSpeed: 1.0,
    },
    {
        title: 'Die For You',
        artist: 'The Weeknd',
        duration: 50,
        gradient: 'linear-gradient(135deg, #0a000a, #3d0033, #8b006a)',
        frequencies: [164.81, 196, 246.94],         // Em (haunting)
        waveType: 'sine',
        arpeggioSpeed: 0.6,
    },
    {
        title: 'In Your Eyes',
        artist: 'The Weeknd',
        duration: 42,
        gradient: 'linear-gradient(135deg, #1a0518, #660033, #cc0066)',
        frequencies: [233.08, 277.18, 349.23],      // Bbm  
        waveType: 'triangle',
        arpeggioSpeed: 1.2,
    },
];

// ── Arctic Monkeys — Gritty Lo-fi Indie Synths ─────────
const ARCTIC_CATALOGUE = [
    {
        title: 'Do I Wanna Know?',
        artist: 'Arctic Monkeys',
        duration: 50,
        gradient: 'linear-gradient(135deg, #0a1520, #1a3550, #3a7bd5)',
        frequencies: [196, 246.94, 329.63],         // Gm (garage rock)
        waveType: 'sawtooth',
        arpeggioSpeed: 0.8,
    },
    {
        title: 'R U Mine?',
        artist: 'Arctic Monkeys',
        duration: 42,
        gradient: 'linear-gradient(135deg, #0c1318, #1e3a4c, #3a6073)',
        frequencies: [220, 261.63, 349.23],         // Am (raw)
        waveType: 'square',
        arpeggioSpeed: 1.4,
    },
    {
        title: 'Why\'d You Only Call',
        artist: 'Arctic Monkeys',
        duration: 44,
        gradient: 'linear-gradient(135deg, #0a0e18, #253850, #4c7a9e)',
        frequencies: [174.61, 220, 293.66],         // Fm (sultry)
        waveType: 'sawtooth',
        arpeggioSpeed: 0.9,
    },
    {
        title: 'Arabella',
        artist: 'Arctic Monkeys',
        duration: 48,
        gradient: 'linear-gradient(135deg, #10161c, #2b4259, #5a8ca8)',
        frequencies: [164.81, 207.65, 261.63],      // Em (bluesy)
        waveType: 'sawtooth',
        arpeggioSpeed: 1.1,
    },
    {
        title: '505',
        artist: 'Arctic Monkeys',
        duration: 55,
        gradient: 'linear-gradient(135deg, #0c1420, #1c3045, #38607a)',
        frequencies: [146.83, 174.61, 220],         // Dm (build-up)
        waveType: 'sine',
        arpeggioSpeed: 0.5,
    },
    {
        title: 'Fluorescent Light',
        artist: 'Arctic Monkeys',
        duration: 40,
        gradient: 'linear-gradient(135deg, #0d1a24, #224466, #5599bb)',
        frequencies: [293.66, 349.23, 440],         // Dm (haunted)
        waveType: 'triangle',
        arpeggioSpeed: 1.3,
    },
    {
        title: 'Snap Out Of It',
        artist: 'Arctic Monkeys',
        duration: 38,
        gradient: 'linear-gradient(135deg, #111a22, #2a4e68, #5da4d0)',
        frequencies: [196, 261.63, 329.63],         // G (pop-rock)
        waveType: 'square',
        arpeggioSpeed: 1.5,
    },
];

// ── Playlist Map ────────────────────────────────────────
const PLAYLISTS = {
    library: SONG_CATALOGUE,
    weeknd: WEEKND_CATALOGUE,
    arctic: ARCTIC_CATALOGUE,
};

// ── State ───────────────────────────────────────────────
const state = {
    currentIndex: 0,
    isPlaying: false,
    isShuffle: false,
    repeatMode: 0,  // 0 = off, 1 = all, 2 = one
    volume: 0.8,
    previousVolume: 0.8,
    isMuted: false,
    autoplay: true,
    songBlobs: [],
    isGenerated: false,
    isDraggingProgress: false,
    isDraggingVolume: false,
    shuffleOrder: [],
    vibeMode: 'aurora',
    lastBass: 0,
    activePlaylist: 'library',
    playlistBlobs: {
        library: [],
        weeknd: [],
        arctic: [],
    },
};

// ── DOM Refs ────────────────────────────────────────────
const $ = (sel) => document.querySelector(sel);
const dom = {};

function cacheDom() {
    dom.loaderOverlay   = $('#loaderOverlay');
    dom.playerWrapper   = $('#playerWrapper');
    dom.albumArt        = $('#albumArt');
    dom.albumGlow       = $('#albumGlow');
    dom.vinylWrapper    = $('#vinylWrapper');
    dom.vinylDisc       = $('#vinylDisc');
    dom.vinylLabel      = $('#vinylLabel');
    dom.songTitle       = $('#songTitle');
    dom.songArtist      = $('#songArtist');
    dom.visualizer      = $('#visualizer');
    dom.timeCurrent     = $('#timeCurrent');
    dom.timeTotal       = $('#timeTotal');
    dom.progressTrack   = $('#progressTrack');
    dom.progressFill    = $('#progressFill');
    dom.progressThumb   = $('#progressThumb');
    dom.playBtn         = $('#playBtn');
    dom.playIcon        = $('#playIcon');
    dom.prevBtn         = $('#prevBtn');
    dom.nextBtn         = $('#nextBtn');
    dom.shuffleBtn      = $('#shuffleBtn');
    dom.repeatBtn       = $('#repeatBtn');
    dom.volumeBtn       = $('#volumeBtn');
    dom.volumeIcon      = $('#volumeIcon');
    dom.volumeTrack     = $('#volumeTrack');
    dom.volumeFill      = $('#volumeFill');
    dom.volumeThumb     = $('#volumeThumb');
    dom.nowPlayingBadge = $('#nowPlayingBadge');
    dom.playlistToggleBtn = $('#playlistToggleBtn');
    dom.playlistPanel   = $('#playlistPanel');
    dom.playlistCloseBtn = $('#playlistCloseBtn');
    dom.playlistTracks  = $('#playlistTracks');
    dom.playlistCount   = $('#playlistCount');
    dom.autoplayToggle  = $('#autoplayToggle');
    dom.localFileInput  = $('#localFileInput');
    dom.addFilesBtn     = $('#addFilesBtn');
    dom.progressTooltip = $('#progressTooltip');
    dom.playerCard      = $('#playerCard');
    dom.bgGlow1         = $('.bg-glow-1');
    dom.bgGlow2         = $('.bg-glow-2');
    dom.bgGlow3         = $('.bg-glow-3');
    dom.vibeLightAura   = $('#vibeLightAura');
    dom.vibeIndicators  = $('#vibeIndicators');
    dom.playlistTitle   = $('.playlist-title');
    dom.playlistTabs    = $('#playlistTabs');
}

// ── Audio Engine ────────────────────────────────────────
let audioCtx = null;
let analyser = null;
let sourceNode = null;
let audio = null;

function initAudioContext() {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    analyser = audioCtx.createAnalyser();
    analyser.fftSize = 128;
    analyser.smoothingTimeConstant = 0.82;
    analyser.connect(audioCtx.destination);

    audio = new Audio();
    audio.crossOrigin = 'anonymous';
    audio.volume = state.volume;
    sourceNode = audioCtx.createMediaElementSource(audio);
    sourceNode.connect(analyser);
}

// ── Audio Generation ────────────────────────────────────
function audioBufferToWav(buffer) {
    const numCh = buffer.numberOfChannels;
    const sr = buffer.sampleRate;
    const bitsPerSample = 16;
    const bytesPerSample = bitsPerSample / 8;
    const blockAlign = numCh * bytesPerSample;
    const numSamples = buffer.length;
    const dataSize = numSamples * blockAlign;
    const headerSize = 44;
    const totalSize = headerSize + dataSize;

    const arrayBuf = new ArrayBuffer(totalSize);
    const view = new DataView(arrayBuf);

    const writeStr = (offset, str) => {
        for (let i = 0; i < str.length; i++) {
            view.setUint8(offset + i, str.charCodeAt(i));
        }
    };

    writeStr(0, 'RIFF');
    view.setUint32(4, totalSize - 8, true);
    writeStr(8, 'WAVE');
    writeStr(12, 'fmt ');
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true);       // PCM
    view.setUint16(22, numCh, true);
    view.setUint32(24, sr, true);
    view.setUint32(28, sr * blockAlign, true);
    view.setUint16(32, blockAlign, true);
    view.setUint16(34, bitsPerSample, true);
    writeStr(36, 'data');
    view.setUint32(40, dataSize, true);

    const channels = [];
    for (let ch = 0; ch < numCh; ch++) {
        channels.push(buffer.getChannelData(ch));
    }

    let offset = headerSize;
    for (let i = 0; i < numSamples; i++) {
        for (let ch = 0; ch < numCh; ch++) {
            const s = Math.max(-1, Math.min(1, channels[ch][i]));
            view.setInt16(offset, s < 0 ? s * 0x8000 : s * 0x7FFF, true);
            offset += 2;
        }
    }

    return new Blob([arrayBuf], { type: 'audio/wav' });
}

async function generateSongAudio(config) {
    const sampleRate = 44100;
    const duration = config.duration;
    const totalSamples = sampleRate * duration;
    const ctx = new OfflineAudioContext(2, totalSamples, sampleRate);

    const masterGain = ctx.createGain();
    masterGain.gain.value = 0.25;
    masterGain.connect(ctx.destination);

    // Pad layer: sustained chord
    config.frequencies.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const pan = ctx.createStereoPanner();

        osc.type = config.waveType || 'sine';
        osc.frequency.setValueAtTime(freq, 0);

        // Gentle vibrato
        const lfo = ctx.createOscillator();
        const lfoGain = ctx.createGain();
        lfo.type = 'sine';
        lfo.frequency.value = 0.3 + idx * 0.4;
        lfoGain.gain.value = freq * 0.008;
        lfo.connect(lfoGain);
        lfoGain.connect(osc.frequency);
        lfo.start(0);

        // Stereo spread
        pan.pan.value = (idx - 1) * 0.35;

        // Envelope
        gain.gain.setValueAtTime(0, 0);
        gain.gain.linearRampToValueAtTime(0.18, 2.5);
        gain.gain.setValueAtTime(0.18, duration - 3);
        gain.gain.linearRampToValueAtTime(0, duration);

        osc.connect(gain);
        gain.connect(pan);
        pan.connect(masterGain);
        osc.start(0);
        osc.stop(duration);
    });

    // High octave shimmer
    const shimmerFreq = config.frequencies[0] * 2;
    const shimmerOsc = ctx.createOscillator();
    const shimmerGain = ctx.createGain();
    shimmerOsc.type = 'sine';
    shimmerOsc.frequency.value = shimmerFreq;
    shimmerGain.gain.setValueAtTime(0, 0);
    shimmerGain.gain.linearRampToValueAtTime(0.04, 4);
    shimmerGain.gain.setValueAtTime(0.04, duration - 4);
    shimmerGain.gain.linearRampToValueAtTime(0, duration);
    shimmerOsc.connect(shimmerGain);
    shimmerGain.connect(masterGain);
    shimmerOsc.start(0);
    shimmerOsc.stop(duration);

    // Arpeggio layer
    const arpFreqs = [
        ...config.frequencies,
        config.frequencies[0] * 2,
        config.frequencies[1] * 2,
    ];
    const noteLength = 0.6 / config.arpeggioSpeed;
    const arpGap = 0.4 / config.arpeggioSpeed;
    let t = 3;
    let arpIdx = 0;

    while (t < duration - 3) {
        const freq = arpFreqs[arpIdx % arpFreqs.length];
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'sine';
        osc.frequency.value = freq;

        gain.gain.setValueAtTime(0, t);
        gain.gain.linearRampToValueAtTime(0.06, t + 0.05);
        gain.gain.exponentialRampToValueAtTime(0.001, t + noteLength);

        osc.connect(gain);
        gain.connect(masterGain);
        osc.start(t);
        osc.stop(t + noteLength + 0.01);

        t += noteLength + arpGap;
        arpIdx++;
    }

    // Sub bass
    const subOsc = ctx.createOscillator();
    const subGain = ctx.createGain();
    subOsc.type = 'sine';
    subOsc.frequency.value = config.frequencies[0] / 2;
    subGain.gain.setValueAtTime(0, 0);
    subGain.gain.linearRampToValueAtTime(0.08, 3);
    subGain.gain.setValueAtTime(0.08, duration - 3);
    subGain.gain.linearRampToValueAtTime(0, duration);
    subOsc.connect(subGain);
    subGain.connect(masterGain);
    subOsc.start(0);
    subOsc.stop(duration);

    const renderedBuffer = await ctx.startRendering();
    return audioBufferToWav(renderedBuffer);
}

// ── Active Catalogue Helper ─────────────────────────────
function getActiveCatalogue() {
    return PLAYLISTS[state.activePlaylist];
}

async function generatePlaylistAudio(catalogue) {
    const promises = catalogue.map((song) => generateSongAudio(song));
    const blobs = await Promise.all(promises);
    return blobs.map((blob) => URL.createObjectURL(blob));
}

async function generateAllSongs() {
    // Generate audio for all three playlists in parallel
    const [libraryBlobs, weekndBlobs, arcticBlobs] = await Promise.all([
        generatePlaylistAudio(SONG_CATALOGUE),
        generatePlaylistAudio(WEEKND_CATALOGUE),
        generatePlaylistAudio(ARCTIC_CATALOGUE),
    ]);
    state.playlistBlobs.library = libraryBlobs;
    state.playlistBlobs.weeknd = weekndBlobs;
    state.playlistBlobs.arctic = arcticBlobs;
    state.songBlobs = state.playlistBlobs.library;
    state.isGenerated = true;
}

function switchPlaylist(playlistKey) {
    if (state.activePlaylist === playlistKey) return;
    
    // Pause current playback
    if (state.isPlaying) {
        pauseSong();
    }
    
    state.activePlaylist = playlistKey;
    state.songBlobs = state.playlistBlobs[playlistKey];
    state.currentIndex = 0;
    
    // Reset shuffle
    if (state.isShuffle) {
        generateShuffleOrder();
    }
    
    // Load first song of the new playlist
    loadSong(0);
    renderPlaylist();
    
    // Update tab active states
    document.querySelectorAll('.playlist-tab').forEach(tab => {
        tab.classList.toggle('active', tab.dataset.playlist === playlistKey);
    });
    
    // Update playlist title
    const titles = { library: 'Queue', weeknd: 'The Weeknd', arctic: 'Arctic Monkeys' };
    dom.playlistTitle.textContent = titles[playlistKey] || 'Queue';
}

// ── Visualizer ──────────────────────────────────────────
const VIS_BAR_COUNT = 32;
let visBars = [];

function createVisualizerBars() {
    dom.visualizer.innerHTML = '';
    visBars = [];
    for (let i = 0; i < VIS_BAR_COUNT; i++) {
        const bar = document.createElement('span');
        bar.className = 'vis-bar';
        bar.style.height = '2px';
        dom.visualizer.appendChild(bar);
        visBars.push(bar);
    }
}

function animateVisualizer() {
    if (!analyser || !state.isPlaying) {
        visBars.forEach((bar) => (bar.style.height = '2px'));
        return;
    }

    const dataArray = new Uint8Array(analyser.frequencyBinCount);
    analyser.getByteFrequencyData(dataArray);

    const step = Math.floor(dataArray.length / VIS_BAR_COUNT);
    for (let i = 0; i < VIS_BAR_COUNT; i++) {
        const value = dataArray[i * step] / 255;
        const height = Math.max(2, value * 28);
        visBars[i].style.height = `${height}px`;
    }

    requestAnimationFrame(animateVisualizer);
}

// ── Format Time ─────────────────────────────────────────
function formatTime(seconds) {
    if (isNaN(seconds) || !isFinite(seconds)) return '0:00';
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${m}:${s.toString().padStart(2, '0')}`;
}

// ── Vibe Aura Styling ──────────────────────────────────
function updateVibeAuraStyle() {
    if (!dom.vibeLightAura) return;
    const song = getActiveCatalogue()[state.currentIndex];
    const colors = song.gradient.match(/#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})/g) || ['#c9a84c'];
    
    if (state.vibeMode === 'aurora') {
        if (colors.length >= 3) {
            dom.vibeLightAura.style.background = `conic-gradient(from 0deg, ${colors[0]}99, ${colors[1]}99, ${colors[2]}99, ${colors[0]}99)`;
        } else if (colors.length === 2) {
            dom.vibeLightAura.style.background = `conic-gradient(from 0deg, ${colors[0]}99, ${colors[1]}99, ${colors[0]}99)`;
        } else {
            dom.vibeLightAura.style.background = `conic-gradient(from 0deg, ${colors[0]}99, rgba(200,169,81,0.3) 180deg, ${colors[0]}99)`;
        }
    } else if (state.vibeMode === 'nebula') {
        dom.vibeLightAura.style.background = `conic-gradient(from 0deg, rgba(81,45,168,0.7), rgba(194,24,91,0.7), rgba(0,188,212,0.7), rgba(81,45,168,0.7))`;
    } else if (state.vibeMode === 'luxe') {
        dom.vibeLightAura.style.background = `conic-gradient(from 0deg, rgba(201,168,76,0.7), rgba(139,111,46,0.7), rgba(232,213,163,0.7), rgba(201,168,76,0.7))`;
    }
}

// ── UI Updates ──────────────────────────────────────────
function updateSongInfo() {
    const song = getActiveCatalogue()[state.currentIndex];

    // Title and artist
    dom.songTitle.textContent = song.title;
    dom.songArtist.textContent = song.artist;

    // Animate song info change
    dom.songTitle.style.animation = 'none';
    dom.songArtist.style.animation = 'none';
    requestAnimationFrame(() => {
        dom.songTitle.style.animation = 'fadeIn 0.4s var(--ease-out)';
        dom.songArtist.style.animation = 'fadeIn 0.4s var(--ease-out) 0.05s both';
    });

    // Album art gradient
    dom.albumArt.style.background = song.gradient;
    dom.albumGlow.style.background = song.gradient;
    dom.vinylLabel.style.background = song.gradient;

    // Morph ambient background glows
    const colors = song.gradient.match(/#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})/g);
    if (colors && colors.length >= 2) {
        dom.bgGlow1.style.background = `radial-gradient(circle, ${colors[0]}4d 0%, transparent 70%)`;
        dom.bgGlow2.style.background = `radial-gradient(circle, ${colors[colors.length - 1]}3c 0%, transparent 70%)`;
        dom.bgGlow3.style.background = `radial-gradient(circle, ${colors[Math.floor(colors.length/2)]}1e 0%, transparent 70%)`;
    }

    updateVibeAuraStyle();

    // Duration
    dom.timeTotal.textContent = formatTime(song.duration);
    dom.timeCurrent.textContent = '0:00';

    // Reset progress
    dom.progressFill.style.width = '0%';
    dom.progressThumb.style.left = '0%';

    // Update playlist active state
    updatePlaylistActive();
}

function updatePlayState() {
    if (state.isPlaying) {
        dom.playIcon.className = 'fas fa-pause';
        dom.playBtn.classList.add('playing');
        dom.albumArt.classList.add('spinning');
        dom.vinylDisc.classList.add('spinning');
        dom.vinylWrapper.classList.add('playing');
        dom.visualizer.classList.add('active');
        dom.nowPlayingBadge.classList.add('active');
        dom.albumGlow.classList.add('active');
        animateVisualizer();
    } else {
        dom.playIcon.className = 'fas fa-play';
        dom.playBtn.classList.remove('playing');
        dom.albumArt.classList.remove('spinning');
        dom.vinylDisc.classList.remove('spinning');
        dom.vinylWrapper.classList.remove('playing');
        dom.nowPlayingBadge.classList.remove('active');
        // Keep visualizer & glow visible briefly for style
    }

    updatePlaylistActive();
}

function updateProgress() {
    if (state.isDraggingProgress || !audio) return;
    const current = audio.currentTime || 0;
    const total = audio.duration || 1;
    const pct = (current / total) * 100;

    dom.progressFill.style.width = `${pct}%`;
    dom.progressThumb.style.left = `${pct}%`;
    dom.timeCurrent.textContent = formatTime(current);
}

function updateVolumeUI() {
    const pct = state.isMuted ? 0 : state.volume * 100;
    dom.volumeFill.style.width = `${pct}%`;
    dom.volumeThumb.style.left = `${pct}%`;

    if (state.isMuted || state.volume === 0) {
        dom.volumeIcon.className = 'fas fa-volume-xmark';
    } else if (state.volume < 0.4) {
        dom.volumeIcon.className = 'fas fa-volume-low';
    } else {
        dom.volumeIcon.className = 'fas fa-volume-high';
    }
}

function updatePlaylistActive() {
    const tracks = dom.playlistTracks.querySelectorAll('.playlist-track');
    tracks.forEach((track, idx) => {
        track.classList.toggle('active', idx === state.currentIndex);
        track.classList.toggle('playing', idx === state.currentIndex && state.isPlaying);
    });
}

// ── Playlist Rendering ──────────────────────────────────
function renderPlaylist() {
    dom.playlistTracks.innerHTML = '';
    const catalogue = getActiveCatalogue();
    dom.playlistCount.textContent = `${catalogue.length} tracks`;

    catalogue.forEach((song, idx) => {
        const track = document.createElement('div');
        track.className = 'playlist-track';
        if (idx === state.currentIndex) track.classList.add('active');
        if (idx === state.currentIndex && state.isPlaying) track.classList.add('playing');

        track.innerHTML = `
            <div class="track-number">
                <span class="track-number-text">${idx + 1}</span>
                <span class="track-eq">
                    <span class="track-eq-bar"></span>
                    <span class="track-eq-bar"></span>
                    <span class="track-eq-bar"></span>
                </span>
            </div>
            <div class="track-art" style="background: ${song.gradient};"></div>
            <div class="track-info">
                <div class="track-name">${song.title}</div>
                <div class="track-artist">${song.artist}</div>
            </div>
            <div class="track-duration">${formatTime(song.duration)}</div>
        `;

        track.addEventListener('click', () => {
            if (idx === state.currentIndex && state.isPlaying) return;
            loadSong(idx);
            playSong();
        });

        dom.playlistTracks.appendChild(track);
    });
}

// ── Shuffle ─────────────────────────────────────────────
function generateShuffleOrder() {
    state.shuffleOrder = [...Array(getActiveCatalogue().length).keys()];
    for (let i = state.shuffleOrder.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [state.shuffleOrder[i], state.shuffleOrder[j]] =
            [state.shuffleOrder[j], state.shuffleOrder[i]];
    }
}

function getNextIndex() {
    if (state.repeatMode === 2) return state.currentIndex;

    if (state.isShuffle) {
        const currentShufflePos = state.shuffleOrder.indexOf(state.currentIndex);
        const nextPos = currentShufflePos + 1;
        if (nextPos >= state.shuffleOrder.length) {
            if (state.repeatMode === 1) {
                generateShuffleOrder();
                return state.shuffleOrder[0];
            }
            return -1; // End of playlist
        }
        return state.shuffleOrder[nextPos];
    }

    const next = state.currentIndex + 1;
    if (next >= getActiveCatalogue().length) {
        return state.repeatMode === 1 ? 0 : -1;
    }
    return next;
}

function getPrevIndex() {
    if (state.isShuffle) {
        const currentShufflePos = state.shuffleOrder.indexOf(state.currentIndex);
        const prevPos = currentShufflePos - 1;
        if (prevPos < 0) {
            return state.shuffleOrder[state.shuffleOrder.length - 1];
        }
        return state.shuffleOrder[prevPos];
    }

    const prev = state.currentIndex - 1;
    return prev < 0 ? getActiveCatalogue().length - 1 : prev;
}

// ── Luxury Gradients for Local Files ────────────────────
const LUXURY_GRADIENTS = [
    'linear-gradient(135deg, #1f1c2c, #928dab)',
    'linear-gradient(135deg, #2c3e50, #000000)',
    'linear-gradient(135deg, #4d3c2b, #1b1510)',
    'linear-gradient(135deg, #0f2027, #203a43, #2c5364)',
    'linear-gradient(135deg, #141e30, #243b55)',
    'linear-gradient(135deg, #3a6073, #3a7bd5)',
    'linear-gradient(135deg, #2b5876, #4e4376)',
    'linear-gradient(135deg, #16a085, #f4d03f)',
    'linear-gradient(135deg, #8e44ad, #3498db)'
];

function getAudioDuration(url) {
    return new Promise((resolve) => {
        const tempAudio = new Audio();
        tempAudio.src = url;
        tempAudio.addEventListener('loadedmetadata', () => {
            resolve(tempAudio.duration);
        });
        tempAudio.addEventListener('error', () => {
            resolve(0);
        });
    });
}

async function addLocalFiles(files) {
    if (!files || files.length === 0) return;
    
    const catalogue = getActiveCatalogue();
    const initialLength = catalogue.length;
    let addedCount = 0;

    for (let i = 0; i < files.length; i++) {
        const file = files[i];
        if (!file.type.startsWith('audio/')) continue;

        const url = URL.createObjectURL(file);
        
        // Clean up file name
        let name = file.name.replace(/\.[^/.]+$/, ""); // Remove extension
        let artist = "Local Track";
        
        // Check if file name contains " - "
        const parts = name.split(" - ");
        if (parts.length > 1) {
            artist = parts[0].trim();
            name = parts.slice(1).join(" - ").trim();
        }
        
        // Capitalize words nicely
        const capitalize = (str) => str.split(/[\s_-]+/).map(w => w ? w.charAt(0).toUpperCase() + w.slice(1) : '').join(" ");
        name = capitalize(name);
        artist = capitalize(artist);
        
        // Get duration
        let duration = await getAudioDuration(url);
        if (!duration || isNaN(duration)) {
            duration = 180; // Default fallback
        }
        
        // Pick a luxury gradient
        const gradient = LUXURY_GRADIENTS[Math.floor(Math.random() * LUXURY_GRADIENTS.length)];
        
        const newSong = {
            title: name,
            artist: artist,
            duration: Math.round(duration),
            gradient: gradient,
            isLocal: true
        };
        
        // Add to catalogue and state.songBlobs
        catalogue.push(newSong);
        state.songBlobs.push(url);
        addedCount++;
    }
    
    if (addedCount > 0) {
        // Refresh playlist count and tracks
        renderPlaylist();
        
        // Update shuffle order if shuffle is active
        if (state.isShuffle) {
            generateShuffleOrder();
        }

        // Auto-play the first newly added track if current playback is not active
        if (!state.isPlaying) {
            loadSong(initialLength);
            playSong();
        }
    }
}

// ── Audio-Reactive Particle Canvas & Sleeve Pulse Engine ──
let particleCanvas, particleCtx;
let particles = [];
let waves = [];
let mouse = { x: 0, y: 0, targetX: 0, targetY: 0, active: false };
const PARTICLE_COUNT = 60;

function initParticles() {
    particleCanvas = document.getElementById('particleCanvas');
    if (!particleCanvas) return;
    particleCtx = particleCanvas.getContext('2d');
    
    const resize = () => {
        particleCanvas.width = window.innerWidth;
        particleCanvas.height = window.innerHeight;
    };
    window.addEventListener('resize', resize);
    resize();

    // Init particles
    particles = [];
    for (let i = 0; i < PARTICLE_COUNT; i++) {
        particles.push({
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
            r: 1.2 + Math.random() * 2.8,
            vx: (Math.random() - 0.5) * 0.4,
            vy: -0.25 - Math.random() * 0.6,
            baseAlpha: 0.12 + Math.random() * 0.3
        });
    }

    // Init wave layers
    waves = [
        {
            yPercent: 0.65,
            amplitude: 45,
            frequency: 0.003,
            speed: 0.005,
            phase: 0,
            opacity: 0.28,
            lineWidth: 3.0
        },
        {
            yPercent: 0.72,
            amplitude: 35,
            frequency: 0.004,
            speed: -0.007,
            phase: Math.PI / 3,
            opacity: 0.20,
            lineWidth: 2.0
        },
        {
            yPercent: 0.58,
            amplitude: 55,
            frequency: 0.002,
            speed: 0.003,
            phase: Math.PI * 1.2,
            opacity: 0.15,
            lineWidth: 1.5
        }
    ];

    // Track mouse coordinates for interactive wave ripples
    window.addEventListener('mousemove', (e) => {
        mouse.targetX = e.clientX;
        mouse.targetY = e.clientY;
        mouse.active = true;
    });

    window.addEventListener('mouseleave', () => {
        mouse.active = false;
    });

    window.addEventListener('mouseenter', () => {
        mouse.active = true;
    });
}

function drawParticles() {
    if (!particleCanvas || !particleCtx) return;
    particleCtx.clearRect(0, 0, particleCanvas.width, particleCanvas.height);
    
    // Smoothly interpolate mouse coordinates
    mouse.x += (mouse.targetX - mouse.x) * 0.08;
    mouse.y += (mouse.targetY - mouse.y) * 0.08;

    let bassMultiplier = 1;
    let trebleMultiplier = 1;
    let glowScale = 1;
    let avgVolume = 0;
    let isBeat = false;

    // Read real-time frequency amplitude from the audio analyzer
    if (analyser && state.isPlaying) {
        const dataArray = new Uint8Array(analyser.frequencyBinCount);
        analyser.getByteFrequencyData(dataArray);
        
        // Sum bass frequency bins (first 8 values)
        let sumBass = 0;
        const bassBins = 8;
        for (let i = 0; i < bassBins; i++) {
            sumBass += dataArray[i];
        }
        const avgBass = sumBass / bassBins; // range 0 to 255
        bassMultiplier = 1 + (avgBass / 255) * 4.0;
        glowScale = 1 + (avgBass / 255) * 1.0;

        // Sum all bins to calculate average volume
        let sumAll = 0;
        for (let i = 0; i < dataArray.length; i++) {
            sumAll += dataArray[i];
        }
        avgVolume = sumAll / dataArray.length; // range 0 to 255

        // Beat detection
        if (avgBass > 105 && (avgBass - state.lastBass) > 20) {
            isBeat = true;
        }
        state.lastBass = avgBass;

        // Sum treble frequency bins (last 16 values)
        let sumTreble = 0;
        const totalBins = dataArray.length;
        const trebleBins = 16;
        for (let i = totalBins - trebleBins; i < totalBins; i++) {
            sumTreble += dataArray[i];
        }
        const avgTreble = sumTreble / trebleBins; // range 0 to 255
        trebleMultiplier = 1 + (avgTreble / 255) * 3.0;
        
        // Organic pulse on the album sleeve, glow, and vibe light aura
        const pulse = 1 + (avgBass / 255) * 0.025;
        const glowPulse = 1 + (avgBass / 255) * 0.25;
        const glowOpacity = 0.35 + (avgBass / 255) * 0.45;
        const auraPulse = 1 + (avgBass / 255) * 0.08;
        const auraOpacity = 0.5 + (avgBass / 255) * 0.45;
        
        dom.albumArt.style.transform = `scale(${pulse})`;
        dom.albumGlow.style.transform = `scale(${glowPulse})`;
        dom.albumGlow.style.opacity = glowOpacity;
        dom.vibeLightAura.style.transform = `scale(${auraPulse})`;
        dom.vibeLightAura.style.opacity = auraOpacity;

        // Dynamic scale & opacity pulse on the background ambient glows!
        const bgGlow1Pulse = 1 + (avgBass / 255) * 0.14;
        const bgGlow2Pulse = 1 + (avgBass / 255) * 0.12;
        const bgGlow3Pulse = 1 + (avgBass / 255) * 0.10;
        const bgGlowOpacity = 0.55 + (avgBass / 255) * 0.35; // pulses up to 0.90 opacity

        dom.bgGlow1.style.transform = `scale(${bgGlow1Pulse})`;
        dom.bgGlow1.style.opacity = bgGlowOpacity;
        dom.bgGlow2.style.transform = `scale(${bgGlow2Pulse})`;
        dom.bgGlow2.style.opacity = bgGlowOpacity;
        dom.bgGlow3.style.transform = `translate(-50%, -50%) scale(${bgGlow3Pulse})`;
        dom.bgGlow3.style.opacity = bgGlowOpacity * 0.4;
    } else {
        // Return to resting state when paused
        if (dom.albumArt) dom.albumArt.style.transform = 'scale(1)';
        if (dom.albumGlow) {
            dom.albumGlow.style.transform = 'scale(1)';
            dom.albumGlow.style.opacity = state.isPlaying ? '0.5' : '0';
        }
        if (dom.vibeLightAura) {
            dom.vibeLightAura.style.transform = 'scale(1)';
            dom.vibeLightAura.style.opacity = state.isPlaying ? '0.65' : '0.4';
        }
        if (dom.bgGlow1) {
            dom.bgGlow1.style.transform = 'scale(1)';
            dom.bgGlow1.style.opacity = '0.75';
        }
        if (dom.bgGlow2) {
            dom.bgGlow2.style.transform = 'scale(1)';
            dom.bgGlow2.style.opacity = '0.75';
        }
        if (dom.bgGlow3) {
            dom.bgGlow3.style.transform = 'translate(-50%, -50%) scale(1)';
            dom.bgGlow3.style.opacity = '0.16';
        }
    }

    // Resolve song colors
    const activeSong = getActiveCatalogue()[state.currentIndex];
    const colors = activeSong.gradient.match(/#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})/g) || ['#c9a84c'];
    const primaryColor = colors[0];

    // Subtle beat flash overlay
    if (isBeat) {
        particleCtx.fillStyle = primaryColor;
        particleCtx.globalAlpha = 0.04;
        particleCtx.fillRect(0, 0, particleCanvas.width, particleCanvas.height);
        particleCtx.globalAlpha = 1.0;
    }

    // 1. Draw Vibe Waves
    waves.forEach(w => {
        // Increment phase based on audio treble energy
        w.phase += w.speed * trebleMultiplier;

        // Draw filled wave polygon
        particleCtx.beginPath();
        particleCtx.moveTo(0, particleCanvas.height);

        const step = 15;
        for (let x = 0; x <= particleCanvas.width; x += step) {
            // Compute baseline height (rises with volume) + sine fluctuation (scaled by bass)
            let baseHeight = particleCanvas.height * (w.yPercent - (avgVolume / 255) * 0.12);
            let sineVal = Math.sin(x * w.frequency + w.phase) * w.amplitude * (0.5 + (bassMultiplier - 1) * 0.4);
            let y = baseHeight + sineVal;

            // Interactive mouse deformation ripple
            if (mouse.active) {
                const dx = x - mouse.x;
                const dy = y - mouse.y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                if (distance < 200) {
                    const pushFactor = (1 - distance / 200); // 0 (far) to 1 (close)
                    // Push wave down dynamically based on mouse proximity
                    y += pushFactor * 45 * Math.sin((x - mouse.x) * 0.04 - (Date.now() * 0.015));
                }
            }

            particleCtx.lineTo(x, y);
        }

        particleCtx.lineTo(particleCanvas.width, particleCanvas.height);
        particleCtx.closePath();

        // Solid-fade color fill
        const fillGrad = particleCtx.createLinearGradient(0, particleCanvas.height * (w.yPercent - 0.15), 0, particleCanvas.height);
        fillGrad.addColorStop(0, primaryColor + '00');
        fillGrad.addColorStop(0.5, primaryColor + Math.round(w.opacity * 0.6 * 255).toString(16).padStart(2, '0'));
        fillGrad.addColorStop(1, primaryColor + Math.round(w.opacity * 255).toString(16).padStart(2, '0'));
        
        particleCtx.fillStyle = fillGrad;
        particleCtx.fill();

        // Glowing crest outline
        particleCtx.beginPath();
        for (let x = 0; x <= particleCanvas.width; x += step) {
            let baseHeight = particleCanvas.height * (w.yPercent - (avgVolume / 255) * 0.12);
            let sineVal = Math.sin(x * w.frequency + w.phase) * w.amplitude * (0.5 + (bassMultiplier - 1) * 0.4);
            let y = baseHeight + sineVal;

            if (mouse.active) {
                const dx = x - mouse.x;
                const dy = y - mouse.y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                if (distance < 200) {
                    const pushFactor = (1 - distance / 200);
                    y += pushFactor * 45 * Math.sin((x - mouse.x) * 0.04 - (Date.now() * 0.015));
                }
            }

            if (x === 0) particleCtx.moveTo(x, y);
            else particleCtx.lineTo(x, y);
        }

        particleCtx.strokeStyle = primaryColor;
        particleCtx.globalAlpha = w.opacity * 2.8;
        particleCtx.lineWidth = w.lineWidth;
        particleCtx.shadowBlur = 10 * glowScale;
        particleCtx.shadowColor = primaryColor;
        particleCtx.stroke();
        
        // Reset canvas state for next renders
        particleCtx.shadowBlur = 0;
        particleCtx.globalAlpha = 1.0;
    });

    // 2. Draw Embers / Particles rising from waves
    particles.forEach(p => {
        p.x += p.vx * bassMultiplier;
        p.y += p.vy * bassMultiplier;

        // Reset if offscreen
        if (p.y < -10) {
            p.y = particleCanvas.height + 10;
            p.x = Math.random() * particleCanvas.width;
        }
        if (p.x < -10 || p.x > particleCanvas.width + 10) {
            p.x = Math.random() * particleCanvas.width;
        }

        const finalAlpha = p.baseAlpha * (0.6 + (bassMultiplier - 1) * 0.15);

        particleCtx.beginPath();
        particleCtx.arc(p.x, p.y, p.r * (1 + (bassMultiplier - 1) * 0.1), 0, Math.PI * 2);
        particleCtx.fillStyle = primaryColor;
        particleCtx.globalAlpha = Math.min(1, finalAlpha);
        
        particleCtx.shadowBlur = 8 * glowScale;
        particleCtx.shadowColor = primaryColor;
        
        particleCtx.fill();
    });
    
    particleCtx.shadowBlur = 0;
    particleCtx.globalAlpha = 1.0;

    requestAnimationFrame(drawParticles);
}

// ── Playback Controls ───────────────────────────────────
function loadSong(index) {
    state.currentIndex = index;
    audio.src = state.songBlobs[index];
    audio.load();
    updateSongInfo();
}

async function playSong() {
    if (audioCtx.state === 'suspended') {
        await audioCtx.resume();
    }
    try {
        await audio.play();
        state.isPlaying = true;
        updatePlayState();
    } catch (e) {
        console.warn('Playback error:', e);
    }
}

function pauseSong() {
    audio.pause();
    state.isPlaying = false;
    updatePlayState();
}

function togglePlay() {
    if (state.isPlaying) {
        pauseSong();
    } else {
        playSong();
    }
}

function nextSong() {
    const next = getNextIndex();
    if (next === -1) {
        pauseSong();
        return;
    }
    loadSong(next);
    if (state.isPlaying || state.autoplay) {
        playSong();
    }
}

function prevSong() {
    // If more than 3 seconds in, restart current song
    if (audio.currentTime > 3) {
        audio.currentTime = 0;
        updateProgress();
        return;
    }
    const prev = getPrevIndex();
    loadSong(prev);
    if (state.isPlaying) {
        playSong();
    }
}

function seekTo(pct) {
    if (!audio.duration) return;
    audio.currentTime = pct * audio.duration;
    updateProgress();
}

function setVolume(vol) {
    state.volume = Math.max(0, Math.min(1, vol));
    state.isMuted = state.volume === 0;
    audio.volume = state.volume;
    updateVolumeUI();
}

function toggleMute() {
    if (state.isMuted) {
        state.isMuted = false;
        state.volume = state.previousVolume || 0.8;
    } else {
        state.previousVolume = state.volume;
        state.isMuted = true;
        state.volume = 0;
    }
    audio.volume = state.isMuted ? 0 : state.volume;
    updateVolumeUI();
}

// ── Slider Drag Helpers ─────────────────────────────────
function getSliderPercent(track, clientX) {
    const rect = track.getBoundingClientRect();
    const x = clientX - rect.left;
    return Math.max(0, Math.min(1, x / rect.width));
}

function initProgressDrag() {
    const track = dom.progressTrack;

    const onMove = (e) => {
        const clientX = e.touches ? e.touches[0].clientX : e.clientX;
        const pct = getSliderPercent(track, clientX);
        dom.progressFill.style.width = `${pct * 100}%`;
        dom.progressThumb.style.left = `${pct * 100}%`;
        dom.timeCurrent.textContent = formatTime(pct * (audio.duration || 0));
    };

    const onUp = (e) => {
        state.isDraggingProgress = false;
        const clientX = e.changedTouches ? e.changedTouches[0].clientX : e.clientX;
        const pct = getSliderPercent(track, clientX);
        seekTo(pct);
        document.removeEventListener('mousemove', onMove);
        document.removeEventListener('mouseup', onUp);
        document.removeEventListener('touchmove', onMove);
        document.removeEventListener('touchend', onUp);
    };

    track.addEventListener('mousedown', (e) => {
        state.isDraggingProgress = true;
        onMove(e);
        document.addEventListener('mousemove', onMove);
        document.addEventListener('mouseup', onUp);
    });

    track.addEventListener('touchstart', (e) => {
        state.isDraggingProgress = true;
        onMove(e);
        document.addEventListener('touchmove', onMove, { passive: false });
        document.addEventListener('touchend', onUp);
    }, { passive: false });
}

function initVolumeDrag() {
    const track = dom.volumeTrack;

    const onMove = (e) => {
        const clientX = e.touches ? e.touches[0].clientX : e.clientX;
        const pct = getSliderPercent(track, clientX);
        setVolume(pct);
    };

    const onUp = () => {
        state.isDraggingVolume = false;
        document.removeEventListener('mousemove', onMove);
        document.removeEventListener('mouseup', onUp);
        document.removeEventListener('touchmove', onMove);
        document.removeEventListener('touchend', onUp);
    };

    track.addEventListener('mousedown', (e) => {
        state.isDraggingVolume = true;
        onMove(e);
        document.addEventListener('mousemove', onMove);
        document.addEventListener('mouseup', onUp);
    });

    track.addEventListener('touchstart', (e) => {
        state.isDraggingVolume = true;
        onMove(e);
        document.addEventListener('touchmove', onMove, { passive: false });
        document.addEventListener('touchend', onUp);
    }, { passive: false });
}

// ── Event Binding ───────────────────────────────────────
function bindEvents() {
    // Playback controls
    dom.playBtn.addEventListener('click', togglePlay);
    dom.nextBtn.addEventListener('click', nextSong);
    dom.prevBtn.addEventListener('click', prevSong);

    // Shuffle
    dom.shuffleBtn.addEventListener('click', () => {
        state.isShuffle = !state.isShuffle;
        dom.shuffleBtn.classList.toggle('active', state.isShuffle);
        if (state.isShuffle) generateShuffleOrder();
    });

    // Repeat
    dom.repeatBtn.addEventListener('click', () => {
        state.repeatMode = (state.repeatMode + 1) % 3;
        dom.repeatBtn.classList.toggle('active', state.repeatMode > 0);
        const icon = dom.repeatBtn.querySelector('i');
        if (state.repeatMode === 2) {
            icon.className = 'fas fa-repeat';
            dom.repeatBtn.innerHTML = '<i class="fas fa-repeat"></i><span style="position:absolute;font-size:0.5rem;font-weight:700;color:var(--gold);">1</span>';
        } else {
            dom.repeatBtn.innerHTML = '<i class="fas fa-repeat"></i>';
        }
    });

    // Volume
    dom.volumeBtn.addEventListener('click', toggleMute);

    // Audio events
    audio.addEventListener('timeupdate', updateProgress);
    audio.addEventListener('ended', () => {
        if (state.autoplay || state.repeatMode > 0) {
            nextSong();
        } else {
            state.isPlaying = false;
            updatePlayState();
        }
    });

    // Playlist toggle
    dom.playlistToggleBtn.addEventListener('click', () => {
        dom.playlistPanel.classList.toggle('open');
    });
    dom.playlistCloseBtn.addEventListener('click', () => {
        dom.playlistPanel.classList.remove('open');
    });

    // Autoplay toggle
    dom.autoplayToggle.addEventListener('change', () => {
        state.autoplay = dom.autoplayToggle.checked;
    });

    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        if (e.target.tagName === 'INPUT') return;
        switch (e.code) {
            case 'Space':
                e.preventDefault();
                togglePlay();
                break;
            case 'ArrowRight':
                e.preventDefault();
                nextSong();
                break;
            case 'ArrowLeft':
                e.preventDefault();
                prevSong();
                break;
            case 'ArrowUp':
                e.preventDefault();
                setVolume(state.volume + 0.05);
                break;
            case 'ArrowDown':
                e.preventDefault();
                setVolume(state.volume - 0.05);
                break;
            case 'KeyM':
                toggleMute();
                break;
            case 'KeyS':
                dom.shuffleBtn.click();
                break;
            case 'KeyR':
                dom.repeatBtn.click();
                break;
            case 'KeyP':
                dom.playlistToggleBtn.click();
                break;
        }
    });

    // Local File Upload Events
    dom.addFilesBtn.addEventListener('click', () => {
        dom.localFileInput.click();
    });

    dom.localFileInput.addEventListener('change', (e) => {
        addLocalFiles(e.target.files);
    });

    // Drag and Drop Events on Playlist Panel
    const preventDefaults = (e) => {
        e.preventDefault();
        e.stopPropagation();
    };

    ['dragenter', 'dragover'].forEach(eventName => {
        dom.playlistTracks.addEventListener(eventName, (e) => {
            preventDefaults(e);
            dom.playlistTracks.classList.add('drag-over');
        }, false);
    });

    ['dragleave', 'drop'].forEach(eventName => {
        dom.playlistTracks.addEventListener(eventName, (e) => {
            preventDefaults(e);
            dom.playlistTracks.classList.remove('drag-over');
        }, false);
    });

    dom.playlistTracks.addEventListener('drop', (e) => {
        const dt = e.dataTransfer;
        const files = dt.files;
        addLocalFiles(files);
    }, false);

    // Progress bar tooltip update
    dom.progressTrack.addEventListener('mousemove', (e) => {
        const pct = getSliderPercent(dom.progressTrack, e.clientX);
        const duration = audio.duration || getActiveCatalogue()[state.currentIndex].duration || 0;
        dom.progressTooltip.textContent = formatTime(pct * duration);
        dom.progressTooltip.style.left = `${pct * 100}%`;
    });

    // Vibe selectors
    const vibeDots = document.querySelectorAll('.vibe-dot');
    vibeDots.forEach(dot => {
        dot.addEventListener('click', () => {
            vibeDots.forEach(d => d.classList.remove('active'));
            dot.classList.add('active');
            
            state.vibeMode = dot.dataset.vibe;
            updateVibeAuraStyle();
        });
    });

    // Sliders
    initProgressDrag();
    initVolumeDrag();

    // Playlist tab switching
    document.querySelectorAll('.playlist-tab').forEach(tab => {
        tab.addEventListener('click', () => {
            switchPlaylist(tab.dataset.playlist);
        });
    });
}

// ── Initialization ──────────────────────────────────────
async function init() {
    cacheDom();
    initAudioContext();
    createVisualizerBars();

    // Show loader, generate audio
    try {
        await generateAllSongs();
    } catch (err) {
        console.error('Audio generation failed:', err);
        dom.loaderOverlay.querySelector('.loader-text').textContent = 'Error generating audio.';
        return;
    }

    // Load first song
    loadSong(0);
    updateVolumeUI();
    renderPlaylist();
    bindEvents();
    initParticles();
    drawParticles();

    // Hide loader, reveal player
    dom.loaderOverlay.classList.add('hidden');
    setTimeout(() => {
        dom.playerWrapper.classList.add('visible');
    }, 200);
}

// Boot
document.addEventListener('DOMContentLoaded', init);
