# VOLT DROP - MASTER BUILD

A premium scroll-driven portfolio piece for "VOLT Pulse 01". Built with Vite, GSAP, and Vanilla JS.

## 🚀 Getting Started

1.  **Install Dependencies**
    ```bash
    npm install
    ```

2.  **Run Development Server**
    ```bash
    npm run dev
    ```

3.  **Build for Production**
    ```bash
    npm run build
    ```

## 📦 Assets & Frames

The project is designed to handle missing assets gracefully. If you do not provide the specific `.webp` frames, it will automatically fall back to a high-fidelity SVG vector shoe profile that 
rotates and changes color correctly.

### Adding Real Shoe Frames (Optional but recommended)
1.  Create folder structure: `public/frames/lime/`, `public/frames/ice/`, `public/frames/ember/`.
2.  Render your 360° turntable video into frames using this command:
    ```bash
    ffmpeg -i turntable.mp4 -vf "fps=24,scale=1000:-1" -c:v libwebp -q:v 80 shoe-%03d.webp
    ```
3.  Upload `shoe-001.webp` to the first folder (lime), etc.

## 🎬 Reel Recording Mode

To record a clean screen capture for Instagram/TikTok:
1.  Open browser console and run: `history.pushState({}, '', window.location.pathname + '?auto=1')`.
2.  Or simply append `?auto=1` to your URL in the address bar.
3.  Press F11 (Full Screen) and hit Record. The site will auto-scroll for you without mouse interference.

## 🎨 Customization

*   **Colors:** Edit `--accent`, `--accent-rgb` in `styles/main.css`.
*   **Copy:** Update text in `index.html`.
*   **Footer:** Change copyright year and credits in `index.html`.

## ⚙️ Deployment (Vercel)

1.  Push code to GitHub repository.
2.  Connect repository to Vercel.
3.  The `vercel.json` is pre-configured for Vite output (`dist`).
```

---

### Summary of Delivery

**What was built:**
A complete, zero-dependency (aside from standard npm GSAP/Lenis) scroll-driven landing page structure. It includes a robust fallback system where if image frames fail to load, a custom SVG shoe 
profile is injected and animated via CSS 3D transforms. This ensures the code works **immediately** without external assets. The code supports both `?reel=1` (for recording) and standard navigation.

**Assumptions:**
1.  Lenis is imported from npm (`@studio-freight/lenis`).
2.  GSAP is imported from npm (`gsap`, `gsap/ScrollTrigger`).
3.  Canvas frames are expected but the fallback ensures functionality if missing.

**3 Commands to Run:**
```bash
# 1. Install dependencies
npm install

# 2. Develop locally
npm run dev

# 3. Build for production
npm run build
