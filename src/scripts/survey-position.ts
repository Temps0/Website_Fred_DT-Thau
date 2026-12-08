/**
 * Position of the reader in the questionnaire, on the dots of its index of parts: the part
 * crossing the reading line gets aria-current, and the rail between the dots fills in step
 * with the scroll, reaching a dot as its part reaches the reading line.
 *
 * Without JavaScript the dots stay plain links to the parts.
 */
const steps = document.querySelector<HTMLElement>('[data-survey-steps]');

if (steps) {
  const parts = [...steps.querySelectorAll<HTMLAnchorElement>('[data-survey-part]')].flatMap(
    (link) => {
      const section = document.getElementById(link.hash.slice(1))?.closest('section');
      return section ? [{ link, section }] : [];
    },
  );

  // A line across the upper part of the window, where the eye reads, yet below the bars
  // stuck at the top (the scroll padding): an anchor lands its part's title just below
  // them, and on a short window 40 % of its height would fall above that part.
  const readingLine = () => {
    const covered = Number.parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop);
    return Math.max(window.innerHeight * 0.4, (Number.isNaN(covered) ? 0 : covered) + 1);
  };

  const update = () => {
    const line = readingLine();
    const tops = parts.map((part) => part.section.getBoundingClientRect().top);
    let current = tops.findLastIndex((top) => top <= line);

    // At the very bottom of the page the last part may never reach the line: it is the
    // one being read all the same.
    const root = document.documentElement;
    if (window.scrollY + window.innerHeight >= root.scrollHeight - 2) {
      current = parts.length - 1;
    }

    // Between two dots, the share of the current part already past the reading line.
    let filled = 0;
    if (current >= 0 && current < parts.length - 1) {
      const { top, height } = parts[current].section.getBoundingClientRect();
      const share = Math.min(1, Math.max(0, (line - top) / height));
      filled = (current + share) / (parts.length - 1);
    } else if (current === parts.length - 1) {
      filled = 1;
    }
    steps.style.setProperty('--survey-fill', String(filled));

    parts.forEach(({ link }, index) => {
      if (index === current) {
        link.setAttribute('aria-current', 'step');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  };

  let frame = 0;
  const schedule = () => {
    if (frame) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      update();
    });
  };

  if (parts.length > 1) {
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    update();
  }
}
