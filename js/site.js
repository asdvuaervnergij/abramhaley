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

// Form delivery: Web3Forms (free). Create a key at web3forms.com with Abram's email,
// paste it here. While empty, the form runs in preview mode and sends nothing.
var WEB3FORMS_KEY = "";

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
      done();
      document.querySelector('#thanks p').textContent = 'Preview mode: nothing was sent. Once the form key is added, messages go straight to Abram\u2019s inbox.';
      return;
    }
    status.textContent = 'Sending…';
    data.access_key = WEB3FORMS_KEY;
    fetch('https://api.web3forms.com/submit', {
      method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(data)
    }).then(function (r) { return r.json(); }).then(function (j) {
      if (j.success) done(); else throw 0;
    }).catch(function () {
      status.textContent = 'Something went wrong. Please try again, or message Abram on Instagram.';
    });
  });
})();
