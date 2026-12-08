import { contactNav, legalNav, mainNav, surveyNav } from '../data/site';

/**
 * Every public page, in the order of the sitemap. The 404 page is left out on purpose, and
 * so are menu entries that lead to a part of a page ("/approche/#qui-suis-je").
 */
export const sitePages: string[] = [
  '/',
  ...mainNav.map((item) => item.href).filter((href) => !href.includes('#')),
  contactNav.href,
  surveyNav.href,
  ...legalNav.map((item) => item.href),
];
