document.addEventListener("DOMContentLoaded", () => {

  // input video links
  const videos = [
    "456.mp4",
    "123.mp4",
    "456.mp4"
  ];

  // pick a random video on every refresh
  let current = Math.floor(Math.random() * videos.length);

  const player = document.getElementById("bgVideo");

  function loadVideo(index) {
    // Break caching ⛔
    player.src = videos[index] + "?v=" + Date.now();

    player.load();
    player.muted = true;

    player.play().catch(() => {
      player.muted = true;
      player.play();
    });
  }

  // when video ends → go to next
  player.addEventListener("ended", () => {
    current = (current + 1) % videos.length;
    loadVideo(current);
  });

  loadVideo(current);
});
