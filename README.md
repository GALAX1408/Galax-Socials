# Creator Socials Hub

A sleek dark-glassmorphism personal bio-link website featuring clickable app icons for **Instagram**, **Twitter / X**, **Discord**, **Spotify**, **YouTube**, and **Snapchat**, plus a **Business Inquiries** email bar, **Share** button, and **Background Video** + **Background Song** support.

## Setup

1. Open [config.js](config.js) and fill in:
   - Your `profile` (`name`, `tagline`, `bio`, and optional `avatarUrl`)
   - Your `socials` (`instagram`, `twitter`, `discord`, `spotify`, `youtube`, `snapchat`, and business `email`)
   - Your `media` (`videoUrl`, `audioUrl`, `songTitle`, `songArtist`)
2. If you want to use your own local video and song files, create an `assets/` folder inside `socials-hub/`, place `bg-video.mp4` and `bg-song.mp3` inside it, and set:
   - `videoUrl: "assets/bg-video.mp4"`
   - `audioUrl: "assets/bg-song.mp3"`

## Sharing With Friends & Subscribers

Upload the `socials-hub` folder to a free static host such as **Netlify Drop** (`https://app.netlify.com/drop`), **Cloudflare Pages**, or **GitHub Pages** to get a public `https://` link you can share anywhere.
