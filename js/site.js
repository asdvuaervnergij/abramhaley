// Abram Haley site scripts.
(function () {
  var t = document.querySelector('.menu-toggle');
  if (t) t.addEventListener('click', function () {
    var o = document.body.classList.toggle('menu-open');
    t.setAttribute('aria-expanded', o ? 'true' : 'false');
  });
  document.querySelectorAll('nav a').forEach(function (a) {
    a.addEventListener('click', function () { document.body.classList.remove('menu-open'); });
  });
})();

// Form delivery: Web3Forms (free). Messages go to the inbox the key was created with (fisher4jc@gmail.com).
// Public by design: this key only lets visitors send messages to that inbox.
var WEB3FORMS_KEY = "98724689-d781-4128-924d-2a0fdd2fba8c";
// Fallback if the key is ever removed: the form opens the visitor's email app addressed here.
var CONTACT_EMAIL = "fisher4jc@gmail.com";

(function () {
  var form = document.getElementById('contact-form');
  if (!form) return;
  var extra = document.getElementById('speaking-extra');
  var note = document.getElementById('pastor-note');
  var status = document.getElementById('status');

  function topic() { return form.querySelector('input[name=topic]:checked').value; }
  function sync() {
    extra.classList.toggle('show', topic() === 'Speaking');
    note.classList.toggle('show', topic() === 'Pastor coaching');
  }
  form.addEventListener('change', sync);
  var q = new URLSearchParams(location.search).get('topic');
  if (q) { var qr = form.querySelector('input[value="' + q + '"]'); if (qr) { qr.checked = true; sync(); } }

  document.querySelectorAll('[data-topic]').forEach(function (a) {
    a.addEventListener('click', function () {
      var r = form.querySelector('input[value="' + a.getAttribute('data-topic') + '"]');
      if (r) { r.checked = true; sync(); }
      setTimeout(function () { document.getElementById('name').focus({ preventScroll: true }); }, 500);
    });
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var bad = [].filter.call(form.querySelectorAll('[required]'), function (el) { return !el.checkValidity(); });
    form.querySelectorAll('[required]').forEach(function (el) { el.style.borderColor = ''; });
    if (bad.length) {
      bad.forEach(function (el) { el.style.borderColor = '#c24242'; });
      status.textContent = 'Please fill in your name, a valid email, and a message.';
      bad[0].focus(); return;
    }
    var data = Object.fromEntries(new FormData(form));
    if (data.botcheck) return;
    data.subject = topic() + ' inquiry from ' + data.name;
    data.from_name = 'abramhaley.com';
    function done() { form.style.display = 'none'; document.getElementById('thanks').style.display = 'block'; }

    if (!WEB3FORMS_KEY) {
      var skip = { botcheck: 1, subject: 1, from_name: 1, topic: 1 };
      var lines = ['Topic: ' + topic()];
      Object.keys(data).forEach(function (k) {
        if (!skip[k] && data[k]) lines.push(k.replace(/_/g, ' ').replace(/^./, function (c) { return c.toUpperCase(); }) + ': ' + data[k]);
      });
      var url = 'mailto:' + CONTACT_EMAIL + '?subject=' + encodeURIComponent(data.subject) + '&body=' + encodeURIComponent(lines.join('\n'));
      (window.openMail || function (u) { window.location.href = u; })(url);
      done();
      document.querySelector('#thanks h3').textContent = 'Almost there!';
      document.querySelector('#thanks p').innerHTML = 'Your email app should open with your message ready. Just hit send. If nothing opened, email Abram at <a href="mailto:' + CONTACT_EMAIL + '">' + CONTACT_EMAIL + '</a>.';
      return;
    }
    status.textContent = 'Sending…';
    var fd = new FormData();
    fd.append('access_key', WEB3FORMS_KEY);
    Object.keys(data).forEach(function (k) { if (k !== 'botcheck') fd.append(k, data[k]); });
    fetch('https://api.web3forms.com/submit', { method: 'POST', body: fd })
      .then(function (r) { return r.json(); }).then(function (j) {
        if (j.success) { status.textContent = ''; done(); } else throw 0;
      }).catch(function () {
        status.innerHTML = 'Something went wrong. Please try again, or email Abram at <a href="mailto:' + CONTACT_EMAIL + '">' + CONTACT_EMAIL + '</a>.';
      });
  });
})();
