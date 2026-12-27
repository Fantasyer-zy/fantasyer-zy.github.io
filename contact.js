const button = document.querySelector('address button');
const email = document.querySelector('#email');
const statusLine = document.querySelector('[role=status]');

if (navigator.clipboard?.writeText) {
  button.hidden = false;
  let timeout;
  button.addEventListener('click', async () => {
    clearTimeout(timeout);
    try {
      await navigator.clipboard.writeText(email.textContent);
      statusLine.textContent = 'Email copied.';
    } catch {
      const range = document.createRange();
      range.selectNodeContents(email);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      statusLine.textContent = 'Email selected. Use Copy to save it.';
    }
    timeout = setTimeout(() => { statusLine.textContent = ''; }, 3500);
  });
}
