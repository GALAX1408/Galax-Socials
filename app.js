/* ==========================================================================
   Creator Socials Hub — Application Logic
   ========================================================================== */
(function () {
  "use strict";

  const SOCIAL_PLATFORMS = [
    {
      key: "instagram",
      label: "Instagram",
      color: "#E4405F",
      glow: "rgba(228, 64, 95, 0.36)",
      svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2.5" y="2.5" width="19" height="19" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>`
    },
    {
      key: "twitter",
      label: "Twitter / X",
      color: "#F1F5F9",
      glow: "rgba(241, 245, 249, 0.25)",
      svg: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>`
    },
    {
      key: "discord",
      label: "Discord",
      color: "#5865F2",
      glow: "rgba(88, 101, 242, 0.42)",
      svg: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.317 4.37a19.79 19.79 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.74 19.74 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.1 13.1 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.3 12.3 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.84 19.84 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.06.06 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/></svg>`
    },
    {
      key: "spotify",
      label: "Spotify",
      color: "#1DB954",
      glow: "rgba(29, 185, 84, 0.36)",
      svg: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 1.5a10.5 10.5 0 1 0 0 21 10.5 10.5 0 0 0 0-21zm4.815 15.146a.654.654 0 0 1-.9.217c-2.466-1.507-5.57-1.848-9.225-1.012a.655.655 0 1 1-.291-1.277c4.001-.914 7.432-.52 10.199 1.172a.654.654 0 0 1 .217.9zm1.285-2.86a.818.818 0 0 1-1.125.27c-2.823-1.735-7.126-2.238-10.464-1.224a.819.819 0 0 1-.476-1.566c3.814-1.158 8.556-.597 11.795 1.394a.818.818 0 0 1 .27 1.126zm.11-2.978C14.825 8.8 9.242 8.615 6.012 9.596a.982.982 0 1 1-.57-1.879c3.71-1.126 9.874-.908 13.77 1.404a.982.982 0 0 1-1.002 1.687z"/></svg>`
    },
    {
      key: "youtube",
      label: "YouTube",
      color: "#FF0033",
      glow: "rgba(255, 0, 51, 0.38)",
      svg: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>`
    },
    {
      key: "snapchat",
      label: "Snapchat",
      color: "#FFFC00",
      glow: "rgba(255, 252, 0, 0.32)",
      svg: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.206.793c.99 0 4.347.276 5.93 3.821.529 1.193.403 3.219.299 4.847l-.003.06c-.012.18-.022.345-.03.51.075.045.203.09.401.09.3-.016.659-.12 1.033-.301.165-.088.344-.104.464-.104.182 0 .359.029.509.09.45.149.734.479.734.838.015.449-.39.839-1.213 1.168-.089.029-.209.075-.344.119-.45.135-1.139.36-1.333.81-.09.224-.061.524.12.868l.015.015c.06.136 1.526 3.475 4.791 4.014.255.044.435.27.42.509 0 .075-.015.149-.045.225-.24.569-1.273.988-3.146 1.271-.059.091-.12.375-.164.57-.029.179-.074.36-.134.553-.076.271-.27.405-.555.405h-.03c-.135 0-.313-.031-.538-.074-.36-.075-.765-.135-1.273-.135-.3 0-.599.015-.913.074-.6.104-1.123.464-1.723.884-.853.599-1.826 1.288-3.294 1.288-.06 0-.119-.015-.18-.015h-.149c-1.468 0-2.427-.675-3.279-1.288-.599-.42-1.107-.779-1.707-.884-.314-.045-.629-.074-.928-.074-.54 0-.958.089-1.272.149-.211.043-.391.074-.54.074-.374 0-.523-.224-.583-.42-.061-.192-.09-.389-.135-.567-.046-.181-.105-.494-.166-.57-1.918-.222-2.95-.642-3.189-1.226-.031-.063-.052-.15-.055-.225-.015-.243.165-.465.42-.509 3.264-.54 4.73-3.879 4.791-4.02l.016-.029c.18-.345.224-.645.119-.869-.195-.434-.884-.658-1.332-.809-.121-.029-.24-.074-.346-.119-.809-.329-1.213-.72-1.198-1.168 0-.36.285-.69.734-.838.149-.06.329-.09.509-.09.12 0 .3.016.464.104.374.181.734.285 1.033.301.195 0 .329-.045.404-.09-.008-.165-.018-.33-.03-.51l-.003-.06c-.105-1.628-.231-3.654.299-4.847 1.582-3.545 4.94-3.821 5.93-3.821h.412z"/></svg>`
    },
    {
      key: "twitch",
      label: "Twitch",
      color: "#9146FF",
      glow: "rgba(145, 70, 255, 0.38)",
      svg: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M11.571 4.714h1.715v5.143H11.57zm4.715 0H18v5.143h-1.714zM6 0 1.714 4.286v15.428h5.143V24l4.286-4.286h3.428L22.286 12V0zm14.571 11.143-3.428 3.428h-3.429l-3 3v-3H6.857V1.714h13.714Z"/></svg>`
    },
    {
      key: "bitcoin",
      label: "Bitcoin",
      color: "#F7931A",
      glow: "rgba(247, 147, 26, 0.38)",
      svg: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 1.5a10.5 10.5 0 1 0 0 21 10.5 10.5 0 0 0 0-21zm1.31 5.04v1.77c.64.15 1.24.4 1.71.81.53.45.81 1.08.81 1.85 0 .89-.39 1.55-1.15 1.98.96.36 1.5 1.12 1.5 2.24 0 .92-.32 1.65-.95 2.18-.57.48-1.35.75-2.3.82v1.77h-1.18v-1.75h-.93v1.75H9.64v-1.76H7.9v-1.41h.95c.35 0 .52-.17.52-.52V9.34c0-.34-.17-.52-.52-.52H7.9V7.41h1.74V5.65h1.18v1.76h.93V5.65h1.18v.89h.38zm-2.49 2.24v2.66h1.2c.99 0 1.55-.45 1.55-1.34 0-.87-.55-1.32-1.56-1.32h-1.19zm0 3.99v2.99h1.45c1.1 0 1.72-.52 1.72-1.5 0-.98-.62-1.49-1.72-1.49h-1.45z"/></svg>`
    }
  ];

  const base = window.SITE_CONFIG || {};
  const config = {
    profile: {
      name: base.profile?.name || "Your Name",
      tagline: base.profile?.tagline || "@yourhandle",
      bio: base.profile?.bio || "",
      avatarUrl: base.profile?.avatarUrl || ""
    },
    socials: {
      instagram: base.socials?.instagram || "",
      twitter: base.socials?.twitter || "",
      discord: base.socials?.discord || "",
      spotify: base.socials?.spotify || "",
      youtube: base.socials?.youtube || "",
      snapchat: base.socials?.snapchat || "",
      twitch: base.socials?.twitch || "",
      bitcoin: base.socials?.bitcoin || "",
      email: base.socials?.email || ""
    },
    media: {
      videoUrl: base.media?.videoUrl || "",
      audioUrl: base.media?.audioUrl || "",
      songTitle: base.media?.songTitle || "No song configured",
      songArtist: base.media?.songArtist || "Set audioUrl in config.js",
      videoDim: typeof base.media?.videoDim === "number" ? base.media.videoDim : 55,
      videoBlur: typeof base.media?.videoBlur === "number" ? base.media.videoBlur : 4,
      volume: typeof base.media?.volume === "number" ? base.media.volume : 0.55,
      showEnterGate: base.media?.showEnterGate !== false
    }
  };

  let toastTimer = null;
  let audioLoaded = false;

  const el = {
    ambientCanvas: document.getElementById("ambient-canvas"),
    bgImage: document.getElementById("bg-image"),
    bgVideo: document.getElementById("bg-video"),
    bgAudio: document.getElementById("bg-audio"),
    enterGate: document.getElementById("enter-gate"),
    mediaStatusText: document.getElementById("media-status-text"),
    shareSiteBtn: document.getElementById("share-site-btn"),
    profileAvatar: document.getElementById("profile-avatar"),
    avatarFallback: document.getElementById("avatar-fallback"),
    profileName: document.getElementById("profile-name"),
    profileTagline: document.getElementById("profile-tagline"),
    profileBio: document.getElementById("profile-bio"),
    socialsGrid: document.getElementById("socials-grid"),
    mailBar: document.getElementById("mail-bar"),
    mailDirectLink: document.getElementById("mail-direct-link"),
    mailAddressText: document.getElementById("mail-address-text"),
    copyMailBtn: document.getElementById("copy-mail-btn"),
    audioPlayBtn: document.getElementById("audio-play-btn"),
    playIcon: document.getElementById("play-icon"),
    pauseIcon: document.getElementById("pause-icon"),
    trackTitle: document.getElementById("track-title"),
    trackArtist: document.getElementById("track-artist"),
    eqBars: document.getElementById("eq-bars"),
    audioCurrent: document.getElementById("audio-current"),
    audioDuration: document.getElementById("audio-duration"),
    audioSeek: document.getElementById("audio-seek"),
    audioMuteBtn: document.getElementById("audio-mute-btn"),
    volHighIcon: document.getElementById("vol-high-icon"),
    volMuteIcon: document.getElementById("vol-mute-icon"),
    audioVolume: document.getElementById("audio-volume"),
    toast: document.getElementById("toast")
  };

  /* ---------- Helpers ---------- */
  function showToast(message) {
    el.toast.textContent = message;
    el.toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.toast.classList.remove("is-visible"), 2600);
  }

  function formatTime(sec) {
    if (!Number.isFinite(sec) || sec < 0) return "0:00";
    const mins = Math.floor(sec / 60);
    const secs = Math.floor(sec % 60);
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  }

  function sanitizeExternalUrl(raw) {
    const trimmed = (raw || "").trim();
    if (!trimmed) return "";
    if (/^(javascript|data|vbscript):/i.test(trimmed)) return "";
    if (/^https?:\/\//i.test(trimmed)) return trimmed;
    return `https://${trimmed}`;
  }

  function isUrlLike(raw) {
    const trimmed = (raw || "").trim();
    return /^https?:\/\//i.test(trimmed) || /^[a-z0-9-]+(\.[a-z]{2,})+(\/|$)/i.test(trimmed);
  }

  function extractHint(key, rawValue) {
    const val = (rawValue || "").trim();
    if (!val) return "Not set";
    if (!isUrlLike(val)) return val;
    try {
      const url = new URL(sanitizeExternalUrl(val));
      const cleanPath = url.pathname.replace(/^\/+|\/+$/g, "");
      if (!cleanPath) return url.hostname.replace(/^www\./, "");
      const lastSeg = cleanPath.split("/").pop();
      if (key === "instagram" || key === "twitter" || key === "snapchat" || key === "twitch") {
        return lastSeg.startsWith("@") ? lastSeg : `@${lastSeg}`;
      }
      if (key === "youtube") {
        return lastSeg.startsWith("@") ? lastSeg : "Channel";
      }
      if (key === "discord") {
        return url.hostname.includes("discord.gg") ? `/${lastSeg}` : "Profile";
      }
      if (key === "spotify") {
        return cleanPath.startsWith("user/") && lastSeg.length > 18 ? "Profile" : lastSeg;
      }
      return lastSeg.length > 16 ? `${lastSeg.slice(0, 15)}…` : lastSeg;
    } catch {
      return "Open link";
    }
  }

  function getInitials(name) {
    const parts = (name || "YN").trim().split(/\s+/).filter(Boolean);
    if (parts.length === 0) return "YN";
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  /* ---------- Profile & Socials Rendering ---------- */
  function renderProfile() {
    const { name, tagline, bio, avatarUrl } = config.profile;
    el.profileName.textContent = name || "Your Name";
    el.profileTagline.textContent = tagline || "";
    el.profileTagline.classList.toggle("hidden", !tagline);
    el.profileBio.textContent = bio || "";
    el.profileBio.classList.toggle("hidden", !bio);
    el.avatarFallback.textContent = getInitials(name);
    document.title = `${name || "Creator"} • Socials`;

    if (avatarUrl) {
      el.profileAvatar.src = avatarUrl;
      el.profileAvatar.classList.add("has-src");
    } else {
      el.profileAvatar.removeAttribute("src");
      el.profileAvatar.classList.remove("has-src");
    }
  }

  function renderSocials() {
    el.socialsGrid.innerHTML = "";

    SOCIAL_PLATFORMS.forEach((platform) => {
      const rawVal = (config.socials[platform.key] || "").trim();
      const isConfigured = Boolean(rawVal);
      const isExternalLink = isConfigured && isUrlLike(rawVal);
      const href = isExternalLink ? sanitizeExternalUrl(rawVal) : "#";

      const tile = document.createElement("a");
      tile.className = "social-tile";
      tile.dataset.platform = platform.key;
      tile.style.setProperty("--brand-color", platform.color);
      tile.style.setProperty("--brand-glow", platform.glow);
      tile.href = href;
      tile.title = isConfigured ? rawVal : `${platform.label} not set`;
      tile.setAttribute("aria-label", `${platform.label}: ${isConfigured ? rawVal : "not set"}`);

      if (isExternalLink) {
        tile.target = "_blank";
        tile.rel = "noopener noreferrer";
      } else if (isConfigured) {
        tile.addEventListener("click", async (evt) => {
          evt.preventDefault();
          try {
            await navigator.clipboard.writeText(rawVal);
            showToast(`Copied ${platform.label}: ${rawVal}`);
          } catch {
            showToast(`${platform.label}: ${rawVal}`);
          }
        });
      } else {
        tile.addEventListener("click", (evt) => {
          evt.preventDefault();
          showToast(`${platform.label} link is not set in config.js`);
        });
      }

      tile.innerHTML = `
        <span class="social-icon-box">${platform.svg}</span>
        <span class="social-name">${platform.label}</span>
        <span class="social-hint"></span>
      `;
      tile.querySelector(".social-hint").textContent = extractHint(platform.key, rawVal);
      el.socialsGrid.appendChild(tile);
    });

    const emailVal = (config.socials.email || "").trim();
    el.mailBar.classList.toggle("hidden", !emailVal);
    if (emailVal) {
      el.mailDirectLink.href = `mailto:${emailVal}`;
      el.mailAddressText.textContent = emailVal;
    }
  }

  /* ---------- Media Setup ---------- */
  function applyVisualFilters() {
    const dim = Number(config.media.videoDim ?? 55);
    const blur = Number(config.media.videoBlur ?? 4);
    document.documentElement.style.setProperty("--video-dim", (dim / 100).toFixed(2));
    document.documentElement.style.setProperty("--video-blur", `${blur}px`);
  }

  function updateMediaStatusPill() {
    const hasVideo = el.bgVideo.classList.contains("is-active");
    const hasImage = el.bgImage.classList.contains("is-active");
    if (hasVideo && audioLoaded) {
      el.mediaStatusText.textContent = "Video + Song Active";
    } else if (hasVideo) {
      el.mediaStatusText.textContent = "Background Video";
    } else if (hasImage && audioLoaded) {
      el.mediaStatusText.textContent = "Backdrop + Song";
    } else if (hasImage) {
      el.mediaStatusText.textContent = "Animated Backdrop";
    } else if (audioLoaded) {
      el.mediaStatusText.textContent = "Music Active";
    } else {
      el.mediaStatusText.textContent = "Ambient Mode";
    }
  }

  function updatePlayButtonState() {
    const playing = !el.bgAudio.paused && audioLoaded;
    el.playIcon.classList.toggle("hidden", playing);
    el.pauseIcon.classList.toggle("hidden", !playing);
    el.eqBars.classList.toggle("is-playing", playing);
  }

  function updateMuteIcons() {
    const muted = el.bgAudio.muted || el.bgAudio.volume === 0;
    el.volHighIcon.classList.toggle("hidden", muted);
    el.volMuteIcon.classList.toggle("hidden", !muted);
  }

  function initMedia() {
    applyVisualFilters();

    const videoUrl = (config.media.videoUrl || "").trim();
    const isImageBg = /\.(jpe?g|png|webp|gif|avif)(\?.*)?$/i.test(videoUrl);
    if (videoUrl && isImageBg) {
      el.bgImage.src = videoUrl;
      el.bgImage.classList.add("is-active");
    } else if (videoUrl) {
      el.bgVideo.src = videoUrl;
      el.bgVideo.classList.add("is-active");
      el.bgVideo.play().catch(() => {});
    }

    const audioUrl = (config.media.audioUrl || "").trim();
    const initialVol = Number(config.media.volume ?? 0.55);
    el.audioVolume.value = initialVol;

    if (audioUrl) {
      el.bgAudio.src = audioUrl;
      el.bgAudio.volume = initialVol;
      el.bgAudio.load();
      audioLoaded = true;
      el.audioPlayBtn.disabled = false;
      el.audioSeek.disabled = false;
      el.trackTitle.textContent = config.media.songTitle || "Background Song";
      el.trackArtist.textContent = config.media.songArtist || "Playing on your hub";
    }

    updatePlayButtonState();
    updateMuteIcons();
    updateMediaStatusPill();
  }

  function playAudioSafely() {
    if (!audioLoaded) return;
    const attempt = el.bgAudio.play();
    if (attempt && typeof attempt.then === "function") {
      attempt.then(updatePlayButtonState).catch(() => {
        el.bgAudio.addEventListener("canplay", () => {
          el.bgAudio.play().then(updatePlayButtonState).catch(() => {});
        }, { once: true });
      });
    }
  }

  function dismissEnterGate() {
    if (el.enterGate.classList.contains("is-dismissed")) return;
    el.enterGate.classList.add("is-dismissed");
    if (el.bgVideo.classList.contains("is-active")) {
      el.bgVideo.play().catch(() => {});
    }
    playAudioSafely();
  }

  /* ---------- Share Link ---------- */
  async function shareSiteLink() {
    const shareUrl = window.location.href;
    const isLocal = /^(localhost|127\.0\.0\.1|0\.0\.0\.0)$/i.test(window.location.hostname) ||
      window.location.protocol === "file:";

    if (isLocal) {
      try {
        await navigator.clipboard.writeText(shareUrl);
      } catch {
        // Ignore clipboard errors in restricted contexts
      }
      showToast("Local preview only — host this folder to share a public link");
      return;
    }

    if (navigator.share) {
      try {
        await navigator.share({
          title: document.title,
          text: config.profile.bio || "Check out all my socials & links!",
          url: shareUrl
        });
        return;
      } catch {
        // Fallback to clipboard
      }
    }

    try {
      await navigator.clipboard.writeText(shareUrl);
      showToast("Share link copied to clipboard!");
    } catch {
      showToast(shareUrl);
    }
  }

  /* ---------- Fallback Ambient Canvas ---------- */
  function initAmbientCanvas() {
    const canvas = el.ambientCanvas;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const orbs = [
      { x: 0.25, y: 0.3, r: 260, vx: 0.00025, vy: 0.00018, color: "rgba(124, 92, 255, 0.28)" },
      { x: 0.75, y: 0.65, r: 300, vx: -0.0002, vy: 0.00022, color: "rgba(34, 211, 238, 0.22)" },
      { x: 0.5, y: 0.85, r: 240, vx: 0.00018, vy: -0.00024, color: "rgba(236, 72, 153, 0.18)" }
    ];

    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener("resize", resize);

    function tick() {
      if (!el.bgVideo.classList.contains("is-active") && !el.bgImage.classList.contains("is-active")) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        for (const orb of orbs) {
          orb.x += orb.vx;
          orb.y += orb.vy;
          if (orb.x < 0.1 || orb.x > 0.9) orb.vx *= -1;
          if (orb.y < 0.1 || orb.y > 0.9) orb.vy *= -1;

          const cx = orb.x * canvas.width;
          const cy = orb.y * canvas.height;
          const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, orb.r);
          grad.addColorStop(0, orb.color);
          grad.addColorStop(1, "rgba(0, 0, 0, 0)");
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(cx, cy, orb.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  /* ---------- Event Wiring ---------- */
  function bindEvents() {
    el.enterGate.addEventListener("click", dismissEnterGate);
    el.enterGate.addEventListener("keydown", (evt) => {
      if (evt.key === "Enter" || evt.key === " ") {
        evt.preventDefault();
        dismissEnterGate();
      }
    });

    el.shareSiteBtn.addEventListener("click", shareSiteLink);

    el.copyMailBtn.addEventListener("click", async () => {
      const email = (config.socials.email || "").trim();
      if (!email) return;
      try {
        await navigator.clipboard.writeText(email);
        showToast(`Copied ${email}`);
      } catch {
        showToast(`Email: ${email}`);
      }
    });

    el.audioPlayBtn.addEventListener("click", () => {
      if (!audioLoaded) return;
      if (el.bgAudio.paused) {
        el.bgAudio.play().then(updatePlayButtonState).catch(() => {});
      } else {
        el.bgAudio.pause();
        updatePlayButtonState();
      }
    });

    el.bgAudio.addEventListener("play", updatePlayButtonState);
    el.bgAudio.addEventListener("pause", updatePlayButtonState);
    el.bgAudio.addEventListener("loadedmetadata", () => {
      el.audioDuration.textContent = formatTime(el.bgAudio.duration);
    });
    el.bgAudio.addEventListener("timeupdate", () => {
      const dur = el.bgAudio.duration;
      if (Number.isFinite(dur) && dur > 0) {
        el.audioSeek.value = ((el.bgAudio.currentTime / dur) * 100).toFixed(2);
        el.audioCurrent.textContent = formatTime(el.bgAudio.currentTime);
        el.audioDuration.textContent = formatTime(dur);
      }
    });
    el.bgAudio.addEventListener("error", () => {
      if (audioLoaded) {
        showToast("Could not load background audio — check audioUrl in config.js");
      }
    });

    el.audioSeek.addEventListener("input", () => {
      const dur = el.bgAudio.duration;
      if (Number.isFinite(dur) && dur > 0) {
        el.bgAudio.currentTime = (Number(el.audioSeek.value) / 100) * dur;
      }
    });

    el.audioVolume.addEventListener("input", () => {
      const vol = Number(el.audioVolume.value);
      el.bgAudio.volume = vol;
      el.bgAudio.muted = vol === 0;
      updateMuteIcons();
    });

    el.audioMuteBtn.addEventListener("click", () => {
      el.bgAudio.muted = !el.bgAudio.muted;
      updateMuteIcons();
    });
  }

  /* ---------- Init ---------- */
  function init() {
    if (!config.media.showEnterGate) {
      el.enterGate.classList.add("is-dismissed");
    }
    initAmbientCanvas();
    renderProfile();
    renderSocials();
    initMedia();
    bindEvents();
  }

  init();
})();
