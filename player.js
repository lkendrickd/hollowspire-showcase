const player = document.querySelector('video');
const play = document.querySelector('button');
player.controls = false;
play.hidden = false;
function showControls() {
  play.hidden = true;
  player.controls = true;
}
play.addEventListener('click', () => {
  showControls();
  player.focus({ preventScroll: true });
  player.play().catch(showControls);
});
player.addEventListener('play', showControls);
