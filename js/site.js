// Abram Haley site: mobile menu + contact forms.
// Squarespace's form handling doesn't carry over to GitHub Pages, so the forms
// open the visitor's email app with everything filled in, addressed to CONTACT_EMAIL.
var CONTACT_EMAIL = "REPLACE_WITH_ABRAM_EMAIL";

(function () {
  var toggle = document.querySelector('.menu-toggle');
  if (toggle) toggle.addEventListener('click', function () {
    var open = document.body.classList.toggle('menu-open');
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });

  document.querySelectorAll('[data-open]').forEach(function (b) {
    b.addEventListener('click', function () {
      var d = document.getElementById(b.getAttribute('data-open'));
      if (d && d.showModal) d.showModal();
    });
  });

  document.querySelectorAll('dialog.form-dialog form').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      if (e.submitter && e.submitter.value === 'cancel') return;
      e.preventDefault();
      var lines = [], first = '', last = '';
      form.querySelectorAll('input, textarea, select').forEach(function (el) {
        if (!el.value) return;
        if (el.id.slice(-6) === '-first') first = el.value;
        if (el.id.slice(-5) === '-last') last = el.value;
        lines.push(el.name + ': ' + el.value);
      });
      var subj = form.getAttribute('data-subject') + ((first || last) ? ' from ' + (first + ' ' + last).trim() : '');
      var url = 'mailto:' + CONTACT_EMAIL + '?subject=' + encodeURIComponent(subj) +
                '&body=' + encodeURIComponent(lines.join('\n\n'));
      (window.openMail || function (u) { window.location.href = u; })(url);
      var d = form.closest('dialog'); if (d) d.close();
    });
  });
})();
