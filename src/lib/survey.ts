import { z } from 'astro/zod';
import { HONEYPOT_FIELD, STARTED_AT_FIELD } from './server/spam';

/**
 * Survey definition format. A survey is data (src/content/surveys.json): the page renders
 * any survey that matches this schema, so questions change without touching the code.
 */

const baseQuestion = {
  /** Stable key used to store answers: lowercase letters, digits and dashes. */
  id: z.string().regex(/^[a-z0-9-]+$/),
  label: z.string(),
  help: z.string().optional(),
  required: z.boolean().default(false),
  /**
   * Asked only when an earlier choice question got this answer, as "Si « Autre », précisez"
   * after its "Autre". Otherwise it is hidden, left out of the progress and not stored.
   */
  showIf: z.object({ question: z.string(), answer: z.string() }).optional(),
};

const choiceOptions = z.array(z.string()).min(2);

export const surveyQuestionSchema = z.discriminatedUnion('type', [
  z.object({ ...baseQuestion, type: z.literal('short-text') }),
  z.object({ ...baseQuestion, type: z.literal('long-text') }),
  z.object({ ...baseQuestion, type: z.literal('single-choice'), options: choiceOptions }),
  // HTML cannot require "at least one" checkbox, so multiple-choice questions are optional.
  z.object({
    ...baseQuestion,
    type: z.literal('multiple-choice'),
    options: choiceOptions,
    required: z.literal(false).default(false),
  }),
  z.object({
    ...baseQuestion,
    type: z.literal('scale'),
    min: z.number().int(),
    max: z.number().int(),
    minLabel: z.string(),
    maxLabel: z.string(),
  }),
]);

/** Names of the form fields the survey page adds next to the questions. */
export const SURVEY_EMAIL_FIELD = 'email';
export const SURVEY_CONSENT_FIELD = 'contactConsent';

// The consent field cannot clash: question ids are lowercase only.
const RESERVED_QUESTION_IDS = new Set([SURVEY_EMAIL_FIELD, HONEYPOT_FIELD, STARTED_AT_FIELD]);

export const surveySchema = z
  .object({
    title: z.string(),
    intro: z.string(),
    duration: z.string(),
    sections: z
      .array(
        z.object({
          title: z.string(),
          questions: z.array(surveyQuestionSchema).min(1),
        }),
      )
      .min(1),
  })
  // The file is meant to be edited by hand: catch mistakes at build time, before two
  // questions silently share a form field or a stored answer.
  .superRefine((survey, ctx) => {
    const seenIds = new Set<string>();
    const earlier = new Map<string, SurveyQuestion>();
    survey.sections.forEach((section, sectionIndex) => {
      section.questions.forEach((question, questionIndex) => {
        const path = ['sections', sectionIndex, 'questions', questionIndex];
        if (question.showIf) {
          const source = earlier.get(question.showIf.question);
          if (
            !source ||
            (source.type !== 'single-choice' && source.type !== 'multiple-choice') ||
            !source.options.includes(question.showIf.answer)
          ) {
            ctx.addIssue({
              code: 'custom',
              path: [...path, 'showIf'],
              message: `showIf needs an earlier choice question "${question.showIf.question}" offering "${question.showIf.answer}".`,
            });
          } else if (source.showIf) {
            // A hidden question may keep a choice: the page and the server check one
            // condition only, so one conditional question cannot depend on another.
            ctx.addIssue({
              code: 'custom',
              path: [...path, 'showIf'],
              message: `showIf cannot depend on "${source.id}", itself asked only after an answer.`,
            });
          }
        }
        earlier.set(question.id, question);
        if (seenIds.has(question.id)) {
          ctx.addIssue({
            code: 'custom',
            path: [...path, 'id'],
            message: `Duplicate question id "${question.id}": each id names a stored answer.`,
          });
        }
        seenIds.add(question.id);
        if (RESERVED_QUESTION_IDS.has(question.id)) {
          ctx.addIssue({
            code: 'custom',
            path: [...path, 'id'],
            message: `Question id "${question.id}" is reserved by the survey page.`,
          });
        }
        if (question.type === 'scale' && question.max <= question.min) {
          ctx.addIssue({
            code: 'custom',
            path: [...path, 'max'],
            message: 'A scale needs max greater than min.',
          });
        }
      });
    });
  });

export type SurveyQuestion = z.infer<typeof surveyQuestionSchema>;

/** Answer to one question, as read from the form: one value, or several for checkboxes. */
export type SurveyAnswer = string | string[];

/** Whether the question is asked, given the answers: always, unless its showIf is unmet. */
export function isQuestionAsked(
  question: SurveyQuestion,
  answers: Record<string, SurveyAnswer | undefined>,
): boolean {
  if (!question.showIf) return true;
  const answer = answers[question.showIf.question];
  return Array.isArray(answer)
    ? answer.includes(question.showIf.answer)
    : answer === question.showIf.answer;
}

// DOM ids derived from question ids. Suffixes use "__", which question ids cannot contain,
// so two questions never produce the same id.

/** Id of the question's control (text field) or of its first option (choices). */
export function questionFieldId(question: SurveyQuestion): string {
  return `q-${question.id}`;
}

/** Id of the control that an error summary link should point to. */
export function questionAnchorId(question: SurveyQuestion): string {
  const fieldId = questionFieldId(question);
  if (question.type === 'single-choice' || question.type === 'multiple-choice') {
    return `${fieldId}__0`;
  }
  if (question.type === 'scale') return `${fieldId}__${question.min}`;
  return fieldId;
}
