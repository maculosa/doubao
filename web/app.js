const items = [...document.querySelectorAll('.check-item')];
const status = document.getElementById('checkStatus');

function refreshStatus() {
  if (!status) return;
  const done = items.filter((item) => item.classList.contains('done')).length;
  status.textContent = `已完成 ${done} / ${items.length}`;
}

if (items.length) {
  items.forEach((item) => {
    if (item.getAttribute('aria-pressed') === 'true') {
      item.classList.add('done');
    }
    item.addEventListener('click', () => {
      const completed = item.classList.toggle('done');
      item.setAttribute('aria-pressed', String(completed));
      refreshStatus();
    });
  });

  refreshStatus();
}
