// State Management & Reel Mode Detection
export const state = {
    isReel: window.location.search.includes('reel=1'),
    autoScroll: window.location.search.includes('auto=1'),
    
    currentColor: 'lime',
    selectedSize: null,
    framesLoaded: new Map() // Stores load state per colorway
    
};

// Init Reel Mode Logic
if (state.isReel) {
    // Disable smooth scroll for reel mode to ensure clean playback in player
    document.documentElement.style.scrollSnapType = 'none'; 
} else {
    document.documentElement.style.scrollSnapType = 'y mandatory';
}
