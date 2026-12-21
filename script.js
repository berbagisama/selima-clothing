const bagCount = document.querySelector('#bag-count');
const toast = document.querySelector('#toast');
let count = 0;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  window.clearTimeout(showToast.timeout);
  showToast.timeout = window.setTimeout(() => toast.classList.remove('show'), 2200);
}

document.querySelectorAll('.quick-add').forEach((button) => {
  button.addEventListener('click', () => {
    count += 1;
    bagCount.textContent = String(count);
    showToast(`${button.dataset.product} added to bag`);
  });
});

document.querySelector('#newsletter-form').addEventListener('submit', (event) => {
  event.preventEvent?.();
  event.preventDefault();
  const email = document.querySelector('#email');
  showToast(`Welcome — ${email.value}`);
  email.value = '';
});
