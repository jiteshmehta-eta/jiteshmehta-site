/* Sends the "Discuss an Assignment" form without leaving the page and
   shows the result under the button. Without this script the form still
   works: the browser posts it and Web3Forms shows its own result page. */
(function () {
  var form = document.querySelector('.cta__form');
  if (!form || !window.fetch || !window.FormData) return;

  var button = form.querySelector('button[type="submit"]');
  var status = form.querySelector('.cta__status');

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    button.disabled = true;
    status.textContent = 'Sending...';

    fetch(form.action, {
      method: 'POST',
      headers: { Accept: 'application/json' },
      body: new FormData(form)
    })
      .then(function (response) { return response.json(); })
      .then(function (result) {
        if (!result.success) throw new Error(result.message);
        form.reset();
        status.textContent = 'Thank you. Your message has been sent, and I will reply by email.';
      })
      .catch(function () {
        status.textContent = 'Your message could not be sent. Please write to jitesh@jiteshmehta.in.';
      })
      .then(function () { button.disabled = false; });
  });
})();

/* Turns on offline reading, and inside the installed app also saves the
   PDF guides so they open with no connection. Changes nothing visible. */
(function () {
  if (!('serviceWorker' in navigator)) return;

  window.addEventListener('load', function () {
    navigator.serviceWorker.register('/sw.js').catch(function () {});

    var installed =
      window.matchMedia('(display-mode: standalone)').matches ||
      window.navigator.standalone === true ||
      document.referrer.indexOf('android-app://') === 0;

    if (installed) {
      navigator.serviceWorker.ready.then(function (registration) {
        if (registration.active) {
          registration.active.postMessage({ type: 'save-documents' });
        }
      });
    }
  });
})();
