// Fallback for any ad that still plays: skip it, and hide ad containers.
(() => {
  const style = document.createElement("style");
  style.textContent = `
    ytd-ad-slot-renderer, ytd-in-feed-ad-layout-renderer, ytd-banner-promo-renderer,
    ytd-promoted-sparkles-web-renderer, ytd-search-pyv-renderer, ytd-player-legacy-desktop-watch-ads-renderer,
    ytd-engagement-panel-section-list-renderer[target-id="engagement-panel-ads"],
    ytd-rich-item-renderer:has(ytd-ad-slot-renderer), #masthead-ad, #player-ads,
    .ytp-ad-overlay-container, ytm-promoted-video-renderer, ad-slot-renderer
    { display: none !important; }`;
  (document.head || document.documentElement).append(style);

  let saved = null; // the viewer's own mute and speed settings

  setInterval(() => {
    const player = document.querySelector(".html5-video-player");
    const video = player?.querySelector("video");
    if (!video) return;

    if (player.classList.contains("ad-showing") || player.classList.contains("ad-interrupting")) {
      saved ??= { muted: video.muted, rate: video.playbackRate };
      video.muted = true;
      video.playbackRate = 16;
      if (Number.isFinite(video.duration)) video.currentTime = video.duration;
      document.querySelector(
        ".ytp-ad-skip-button, .ytp-ad-skip-button-modern, .ytp-skip-ad-button"
      )?.click();
    } else if (saved) {
      video.muted = saved.muted;
      video.playbackRate = saved.rate;
      saved = null;
    }
  }, 250);
})();
