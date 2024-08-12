'use client';

import { IUnsafeObject } from '@/shared/types';

export function getFormData(event: any) {
  const formData = new FormData();
  const data = {} as IUnsafeObject;
  const form = event.target;

  for (let i = 0; i < form.elements.length; i++) {
    if (form.elements[i]?.name) {
      if (form.elements[i].type === 'radio') {
        if (form.elements[i].checked) {
          formData.append(form.elements[i].name, form.elements[i].value);
          data[form.elements[i].name] = form.elements[i].value;
        }
      } else {
        formData.append(form.elements[i].name, form.elements[i].value);
        data[form.elements[i].name] = form.elements[i].value;
      }
    }
  }

  return { data, formData };
}

export function getShortText(text: string, wordCount = 12) {
  const words = text ? text.split(' ') : [];
  return (
    words.slice(0, wordCount).join(' ') +
    (words.length > wordCount ? '...' : '')
  );
}

export const formatTime = (time: number) => {
  time = isNaN(time) ? 0 : time;
  const minutes = Math.floor(time / 60);
  const seconds = Math.floor(time % 60);
  return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
};
