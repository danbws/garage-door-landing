import { PROBLEMS, TOWNS, WINDOWS, price, validate } from './quote.js';

const $ = (s) => document.querySelector(s);
const form = $('form');
const done = $('.done');

form.town.append(...TOWNS.map((t) => new Option(t, t)));
form.querySelector('fieldset').insertAdjacentHTML('beforeend', WINDOWS.map((w, i) => `<label class="slot"><input type="radio" name="window" value="${w}" ${i ? '' : 'checked'}><span>${w}</span></label>`).join(''));

// One choice drives the drawing, the price and the form.
function choose(key, source) {
  const p = PROBLEMS[key];
  const garage = $('.garage');
  garage.dataset.door = '';
  void garage.offsetWidth; // restart the movement when the same family of motion repeats
  garage.dataset.door = p.door;
  for (const field of ['cause', 'text', 'tip', 'time']) $(`[data-out="${field}"]`).textContent = p[field];
  $('[data-out="price"]').textContent = price(p);
  if (source !== 'form') form.problem.value = key;
  if (source !== 'hero') $(`[name="symptom"][value="${key}"]`).checked = true;
}
document.querySelectorAll('[name="symptom"]').forEach((r) => r.addEventListener('change', () => choose(r.value, 'hero')));
form.problem.addEventListener('change', () => choose(form.problem.value, 'form'));
choose($('[name="symptom"]:checked').value, 'hero'); // browsers may restore an earlier choice on reload

function showErrors(errors) {
  form.querySelectorAll('.err').forEach((n) => n.remove());
  form.querySelectorAll('[aria-invalid]').forEach((n) => { n.removeAttribute('aria-invalid'); n.removeAttribute('aria-describedby'); });
  for (const [name, message] of Object.entries(errors)) {
    const field = form.elements[name];
    field.setAttribute('aria-invalid', 'true');
    field.setAttribute('aria-describedby', `err-${name}`);
    const note = Object.assign(document.createElement('span'), { className: 'err', id: `err-${name}`, textContent: message });
    field.closest('label').append(note);
  }
  form.querySelector('[aria-invalid]')?.focus();
}
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(form));
  const errors = validate(data);
  showErrors(errors);
  if (Object.keys(errors).length) return;
  // A real site would send `data` to the owner by email or text message here.
  const p = PROBLEMS[data.problem];
  const title = Object.assign(document.createElement('h3'), { textContent: `Thanks, ${data.name.trim().split(/\s+/)[0]}. We will call you to confirm.` });
  const line = Object.assign(document.createElement('p'), { textContent: `${p.label}, in ${data.town}, best time ${data.window}. Expected price: ${price(p)}.` });
  const note = Object.assign(document.createElement('p'), { className: 'fine', textContent: 'This is a demo, so no request was sent. On a real site, the owner gets this by email or text message right away.' });
  const again = Object.assign(document.createElement('button'), { type: 'button', textContent: 'Change the request' });
  again.addEventListener('click', () => { done.hidden = true; form.hidden = false; form.name.focus(); });
  done.replaceChildren(title, line, note, again);
  form.hidden = true; done.hidden = false; done.focus();
});
