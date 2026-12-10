// Prototype helpers only: show the variant named in the URL and check required fields.
const params = new URLSearchParams(location.search);

document.querySelectorAll('[data-e]').forEach((el) => {
  el.hidden = el.dataset.e !== params.get('e');
});

const variant = params.get('t');
if (variant) {
  document.querySelectorAll('[data-t]').forEach((el) => {
    el.hidden = el.dataset.t !== variant;
  });
}

document.querySelectorAll('form[data-check]').forEach((form) => {
  form.addEventListener('submit', (event) => {
    const missing = [...form.querySelectorAll('[data-need]')].filter((i) => !i.value.trim());
    const box = form.querySelector('.error[data-missing]');
    if (missing.length) {
      event.preventDefault();
      box.hidden = false;
      box.textContent = 'Not saved. ' + missing.map((i) => i.dataset.need).join(' ');
    }
  });
});
