import { createRollingNumber } from './rolling-number';
import { isAsked } from './survey-conditions';

/**
 * Progress of the questionnaire, in its index of parts: how many questions are filled in,
 * and a check beside each part whose questions are all answered. A visual aid only: the
 * count is not announced on every keystroke, and without JavaScript it stays hidden.
 *
 * The count rolls to its new value like a counter, and so does the underlined total when a
 * question asked after a given answer appears or goes (survey-conditions).
 */
const form = document.querySelector<HTMLFormElement>('[data-survey-form]');
const progress = document.querySelector<HTMLElement>('[data-survey-progress]');

if (form && progress) {
  const questions = [...form.querySelectorAll<HTMLElement>('.question')];

  const isAnswered = (question: HTMLElement) =>
    [...question.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('input, textarea')].some(
      (field) =>
        field instanceof HTMLInputElement && (field.type === 'radio' || field.type === 'checkbox')
          ? field.checked
          : field.value.trim() !== '',
    );

  const parts = [...document.querySelectorAll<HTMLAnchorElement>('[data-survey-part]')].map(
    (link) => ({
      link,
      questions: [
        ...(document
          .getElementById(link.hash.slice(1))
          ?.closest('section')
          ?.querySelectorAll<HTMLElement>('.question') ?? []),
      ],
    }),
  );

  // "N question(s) sur T remplie(s)", built once: only the count and the plurals change.
  const count = createRollingNumber(0);
  const questionWord = document.createTextNode('');
  const total = createRollingNumber(questions.filter(isAsked).length);
  total.element.classList.add('survey-progress__total');
  const filledWord = document.createTextNode('');
  progress.replaceChildren(count.element, questionWord, total.element, filledWord);

  // The answers already there when the page opens (after a rejected sending) are counted
  // at once; the counter rolls only as the reader answers.
  let ready = false;

  // A question asked only after a given answer counts while it is shown: the total moves
  // with it.
  const update = () => {
    const asked = questions.filter(isAsked);
    const answered = asked.filter(isAnswered).length;
    const plural = answered > 1 ? 's' : '';
    count.set(answered, ready);
    total.set(asked.length, ready);
    questionWord.data = ` question${plural} sur `;
    filledWord.data = ` remplie${plural}`;
    for (const part of parts) {
      const partAsked = part.questions.filter(isAsked);
      const complete = partAsked.length > 0 && partAsked.every(isAnswered);
      part.link.classList.toggle('is-complete', complete);
    }
  };

  form.addEventListener('input', update);
  form.addEventListener('change', update);
  progress.hidden = false;
  update();
  ready = true;
}
