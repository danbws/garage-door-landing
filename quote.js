// Prices, towns and form rules in one place, so the owner can change a price without touching the page.
export const PROBLEMS = {
  stuck: { label: "It won't open", door: 'stuck', cause: 'Most likely a broken spring', text: 'The opener hums or strains and the door stays down. Please do not lift it by hand: without the spring, a double door weighs as much as two people.', low: 240, high: 380, time: '1 to 2 hours', tip: 'Leave the door closed and unplug the opener.' },
  half: { label: 'It stops halfway', door: 'half', cause: 'Worn rollers or opener settings', text: 'The door starts, stops and sometimes goes back up. We check the rollers, the track and the force settings of the opener.', low: 120, high: 210, time: 'About 1 hour', tip: 'Keep cars and kids away from under the door.' },
  crooked: { label: 'It hangs crooked', door: 'crooked', cause: 'A cable came off one side', text: 'One side sits lower than the other. Running it again can bend the panels, so stop using it until we get there.', low: 160, high: 290, time: '1 to 2 hours', tip: 'Do not press the remote again.' },
  loud: { label: "It's very loud", door: 'loud', cause: 'Dry or worn moving parts', text: 'Grinding and banging usually come from rollers and hinges. A tune-up covers 20 points, new lubrication and a balance test.', low: 95, high: 160, time: '45 minutes', tip: 'Safe to use for now. Do not wait for months.' },
  new: { label: 'I want a new door', door: 'open', cause: 'New door, measured and installed', text: 'We measure, show you samples and give one written price that includes taking the old door away.', low: 1350, high: 2900, time: '1 day', tip: 'Take a photo of the whole door from the street.' },
};
export const TOWNS = ['Marlow', 'Fernhill', 'Lower Pine', 'Easton Bridge', 'Kettle Creek'];
export const WINDOWS = ['8 to 11 am', '11 am to 2 pm', '2 to 5 pm'];

export const price = (p) => `$${p.low.toLocaleString('en-US')} to $${p.high.toLocaleString('en-US')}`;

export function validate(data) {
  const errors = {};
  if ((data.name || '').trim().length < 2) errors.name = 'Enter your name.';
  const digits = (data.phone || '').replace(/\D/g, '');
  if (!(digits.length === 10 || (digits.length === 11 && digits.startsWith('1')))) errors.phone = 'Enter a 10-digit phone number.';
  if (!PROBLEMS[data.problem]) errors.problem = 'Choose what the door is doing.';
  if (!TOWNS.includes(data.town)) errors.town = 'Choose your town.';
  return errors;
}
