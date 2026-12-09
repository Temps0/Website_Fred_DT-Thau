/**
 * A number whose digits roll like a counter's when it changes: each digit is a column of
 * the digits 0 to 9, twice over, shifted to show the right one. Going up, a digit that
 * wraps (9 to 0) rolls on into the second run; going down, it rolls back from it.
 *
 * Screen readers get the plain number: the columns are hidden from them. Without motion
 * (prefers-reduced-motion), the digits change at once.
 */
const DURATION = 600;
const EASING = 'cubic-bezier(0.25, 1, 0.5, 1)';

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

const shift = (position: number) => `translateY(calc(${-position} * 1lh))`;

const createColumn = () => {
  const column = document.createElement('span');
  column.className = 'rolling-number__digit';
  const strip = document.createElement('span');
  strip.className = 'rolling-number__strip';
  for (let run = 0; run < 2; run++) {
    for (let digit = 0; digit < 10; digit++) {
      const cell = document.createElement('span');
      cell.textContent = String(digit);
      strip.append(cell);
    }
  }
  column.append(strip);
  return { column, strip };
};

export const createRollingNumber = (value: number) => {
  const element = document.createElement('span');
  element.className = 'rolling-number';
  const digits = document.createElement('span');
  digits.className = 'rolling-number__digits';
  digits.setAttribute('aria-hidden', 'true');
  const spoken = document.createElement('span');
  spoken.className = 'visually-hidden';
  element.append(digits, spoken);

  let columns: { column: HTMLElement; strip: HTMLElement; digit: number }[] = [];
  let current = value;

  const render = (next: number, animate: boolean) => {
    const nextDigits = [...String(next)].map(Number);

    // Columns are matched from the units: a new leading column starts from 0, a column
    // no longer needed leaves at once.
    while (columns.length < nextDigits.length) {
      const { column, strip } = createColumn();
      digits.prepend(column);
      columns.unshift({ column, strip, digit: 0 });
    }
    while (columns.length > nextDigits.length) {
      columns[0].column.remove();
      columns = columns.slice(1);
    }

    columns.forEach((entry, index) => {
      const from = entry.digit;
      const to = nextDigits[index];
      entry.strip.style.transform = shift(to);
      if (animate && from !== to) {
        // A roll still running (a quick second change) goes on from where it shows, not
        // from its target: the place in a run of ten, between 0 and 10.
        let place = from;
        const running = entry.strip.getAnimations();
        if (running.length > 0) {
          const offset = new DOMMatrixReadOnly(getComputedStyle(entry.strip).transform).m42;
          place = (-offset / entry.column.getBoundingClientRect().height) % 10;
          for (const animation of running) animation.cancel();
        }
        const up = next > current;
        const start = !up && to > place ? place + 10 : place;
        const end = up && to < place ? to + 10 : to;
        entry.strip.animate([{ transform: shift(start) }, { transform: shift(end) }], {
          duration: DURATION,
          easing: EASING,
        });
      }
      entry.digit = to;
    });

    spoken.textContent = String(next);
    current = next;
  };

  render(value, false);

  return {
    element,
    /** Shows `next`, rolling the digits there unless `animate` is false. */
    set(next: number, animate = true) {
      if (next !== current) render(next, animate && !reducedMotion.matches);
    },
  };
};
