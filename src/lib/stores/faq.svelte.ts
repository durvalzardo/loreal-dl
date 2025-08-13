import type { Faq } from '$lib/types/types';

const data: Faq[] = [];

const faq = $state({ data });

export const getFaq = (): Faq[] => faq.data;

export function setFaqs(data: Faq[]) {
  faq.data = data;
}
