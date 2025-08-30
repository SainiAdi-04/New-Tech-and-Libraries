# 🎬 Video Player Mini Project

This is a small React project where I integrated **[Video.js](https://videojs.com/)** for a customizable video player and **[ImageKit.io](https://imagekit.io/)** for optimized video hosting and thumbnails.

---

## 🚀 Features
- Video playback with **Video.js** (custom controls, responsive player).
- Hosted video files on **ImageKit.io** for fast delivery via CDN.
- **Poster/thumbnail** images served directly from ImageKit using transformation URLs.
- Clean React setup with a reusable `VideoJS` component.

---

## 📦 Tech Stack
- **React** (Frontend)
- **Video.js** (Video player library)
- **ImageKit.io** (Media hosting and optimization)

---

## 🔧 Usage

### 1. Basic Video.js in React
I created a reusable component `VideoJS` that initializes a player:

```jsx
import { useRef, useEffect } from "react";
import videojs from "video.js";

const VideoJS = ({ options, onReady }) => {
  const playerRef = useRef(null);
  const videoRef = useRef(null);

  useEffect(() => {
    if (!videoRef.current) return;

    if (!playerRef.current) {
      const videoElement = document.createElement("video-js");
      videoElement.classList.add("vjs-big-play-centered");
      videoRef.current.appendChild(videoElement);

      const player = (playerRef.current = videojs(videoElement, options, () => {
        videojs.log("Player is ready");
        onReady && onReady(player);
      }));
    }
  }, [options, onReady]);

  return <div ref={videoRef}></div>;
};

export default VideoJS;
```

## 🌐 ImageKit.io Integration

### What is ImageKit.io?
[ImageKit.io](https://imagekit.io) is a real-time image and video optimization service with a global CDN.  
In this project, I used it to:
- **Host videos** (`.mp4`) and serve them quickly.
- **Generate thumbnails (poster images)** from videos.
- **Apply transformations** (resize, crop, quality optimization) directly via URL.

---


