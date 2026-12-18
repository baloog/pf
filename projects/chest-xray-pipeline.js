// The two source images and the section links also work without JavaScript.
(function () {
  const control = document.querySelector('.scan-control');
  const slider = control.querySelector('input');
  const value = control.querySelector('output');
  const overlay = document.getElementById('cam-overlay');

  function updateOverlay() {
    overlay.style.opacity = slider.valueAsNumber / 100;
    value.value = slider.value + '%';
    slider.setAttribute('aria-valuetext', value.value);
  }

  slider.addEventListener('input', updateOverlay);
  updateOverlay();
  control.hidden = false;
})();
