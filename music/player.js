(() => {
  const audio = document.querySelector('#site-music');
  const toggle = document.querySelector('#music-toggle');
  const status = document.querySelector('#music-status');
  const titles = ['Lent et douloureux', 'Lent et triste', 'Lent et grave'];
  let track = 0;

  function updateControl() {
    toggle.textContent = audio.paused ? '播放音樂' : '暫停音樂';
  }

  function play() {
    if (!audio.getAttribute('src')) {
      audio.src = 'music/gymnopedie-1.mp3';
    }
    status.textContent = 'Gymnopédie ' + (track + 1) + ' · ' + titles[track];
    audio.play().catch(error => {
      if (error.name !== 'AbortError') {
        status.textContent = '音樂暫時無法播放，可再試一次。';
      }
      updateControl();
    });
  }

  toggle.addEventListener('click', () => {
    if (audio.paused) play();
    else audio.pause();
  });
  audio.addEventListener('play', updateControl);
  audio.addEventListener('pause', updateControl);
  audio.addEventListener('ended', () => {
    track = (track + 1) % titles.length;
    audio.src = 'music/gymnopedie-' + (track + 1) + '.mp3';
    play();
  });
})();
