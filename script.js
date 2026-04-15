document.addEventListener('DOMContentLoaded', () => {
  const timeElement = document.querySelector('[data-testid="test-user-time"]');

  if (!timeElement) {
    return;
  }

  timeElement.textContent = String(Date.now());
});
