document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('form[data-prototype-form]').forEach((form) => {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const status = form.querySelector('.prototype-status');
      if (status) status.textContent = form.dataset.success || 'Prototype interaction completed locally.';
    });
  });
});
