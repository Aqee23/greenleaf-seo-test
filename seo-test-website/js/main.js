document.addEventListener('DOMContentLoaded', () => {
  const form = document.querySelector('#contact-form');
  if (form) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      document.querySelector('#form-status').textContent =
        'Demo form submitted successfully. No data was sent to a server.';
      form.reset();
    });
  }
});
