// Contact form: sends in the background through FormSubmit (formsubmit.co) and
// shows the result on the page. If sending fails, it opens the visitor's email
// app with the message filled in. Without JavaScript the form posts normally.
(function () {
  var form = document.getElementById('contact-form');
  if (!form) return;
  var status = document.getElementById('form-status');
  var button = form.querySelector('button[type="submit"]');
  var TO = 'mike@mimillmarketing.com';

  function openEmailApp(d) {
    var body = d.message + '\n\n' + [d.name, d.business, d.email].filter(Boolean).join('\n');
    window.location.href = 'mailto:' + TO +
      '?subject=' + encodeURIComponent('Website inquiry from ' + d.name) +
      '&body=' + encodeURIComponent(body);
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var d = Object.fromEntries(new FormData(form));
    if (d._honey) return; // a spam bot filled in the hidden field

    button.disabled = true;
    button.textContent = 'Sending…';
    status.textContent = '';

    fetch('https://formsubmit.co/ajax/' + TO, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(d)
    })
      .then(function (r) { return r.json(); })
      .then(function (res) {
        if (String(res.success) !== 'true') throw new Error(res.message);
        form.reset();
        status.textContent = 'Thanks! Your message is on its way. I’ll be in touch soon.';
      })
      .catch(function () {
        status.textContent = 'That didn’t go through, so I’m opening your email app instead. You can also call 412-238-2000.';
        openEmailApp(d);
      })
      .finally(function () {
        button.disabled = false;
        button.textContent = 'Send it over';
      });
  });
})();
