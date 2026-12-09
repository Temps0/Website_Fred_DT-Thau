/**
 * Questions asked only after a given answer (showIf in the survey data, rendered as
 * data-show-if and data-show-if-answer): each is shown, as data-asked, while the question it
 * depends on has that answer. Hidden, it leaves the progress; the server ignores its text.
 */
const isChosen = (form: HTMLFormElement, name: string, answer: string) =>
  [...form.querySelectorAll<HTMLInputElement>('input[type="radio"], input[type="checkbox"]')].some(
    (input) => input.name === name && input.value === answer && input.checked,
  );

/** Shows the conditional questions whose answer is chosen, hides the others. */
const updateConditions = (form: HTMLFormElement) => {
  for (const question of form.querySelectorAll<HTMLElement>('[data-show-if]')) {
    const asked = isChosen(
      form,
      question.dataset.showIf ?? '',
      question.dataset.showIfAnswer ?? '',
    );
    question.toggleAttribute('data-asked', asked);
  }
};

/** Whether the question is asked now: always, unless it waits for an answer not chosen. */
export const isAsked = (question: HTMLElement) =>
  !question.hasAttribute('data-show-if') || question.hasAttribute('data-asked');

// Registered before the listeners of survey-progress, which imports this module: the
// progress counts the questions once they are shown or hidden.
const form = document.querySelector<HTMLFormElement>('[data-survey-form]');
if (form) {
  form.addEventListener('input', () => updateConditions(form));
  form.addEventListener('change', () => updateConditions(form));
  updateConditions(form);
}
