// Chapter links and both example tables remain available without scripting.
(function () {
  const contents = document.querySelector('.longitudinal .story-nav details');
  const narrow = window.matchMedia('(max-width: 920px)');
  function setContentsLayout() {
    contents.open = !narrow.matches;
  }
  setContentsLayout();
  narrow.addEventListener('change', setContentsLayout);

  // Read scores from the hypothetical five-study example, separate from the real case.
  const slider = document.getElementById('study-number');
  const points = document.querySelectorAll('.plot-point');
  const scores = Array.from(document.querySelectorAll('#time tbody td:nth-child(2)'),
    cell => Number(cell.textContent));
  const output = document.querySelector('.time-control output');

  function compareStudy() {
    const index = slider.valueAsNumber - 1;
    const change = (scores[index] - scores[0]).toFixed(2).replace('-', '−');
    points.forEach((point, i) => point.classList.toggle('selected', i === index));
    slider.setAttribute('aria-valuetext', 'Study ' + slider.value);
    output.value = 'Study ' + slider.value + ' · ΔP = ' + change;
  }

  slider.addEventListener('input', compareStudy);
  compareStudy();
  slider.parentElement.hidden = false;

  // Removing intermediate studies makes A and C appear identical.
  const middle = document.getElementById('show-middle');
  const histories = document.getElementById('history-table');
  const status = document.querySelector('.history-control [role="status"]');

  function compareHistories() {
    histories.classList.toggle('endpoints', !middle.checked);
    status.textContent = middle.checked
      ? 'Patient A changes once. Patient C changes three times.'
      : 'Patients A and C now show the same change from 1 to 0.';
  }

  middle.addEventListener('change', compareHistories);
  compareHistories();
  middle.closest('.history-control').hidden = false;
})();
