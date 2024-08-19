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

/**
 * DOWNLOAD SONG FILE FROM URL
 // #region Download Song File
 * @param audioUrl 
 */
export async function downloadAudio(
  audioUrl: string,
  onProgress: (progress: number) => void,
): Promise<void> {
  try {
    const response = await fetch(audioUrl);
    if (!response.ok) {
      throw new Error(`Failed to fetch audio: ${response.statusText}`);
    }

    const total = Number(response.headers.get('content-length'));
    const reader = response.body?.getReader();
    const chunks: Uint8Array[] = [];
    let receivedLength = 0;

    while (true) {
      const { done, value } = (await reader?.read()) as any;
      if (done) break;
      chunks.push(value);
      receivedLength += value.length;

      // Calculate and report the download progress
      const progress = (receivedLength / total) * 100;
      onProgress(progress);
    }

    const blob = new Blob(chunks);
    const url = window.URL.createObjectURL(blob);

    const link = document.createElement('a');
    link.href = url;
    link.download =
      Date.now() + '-' + audioUrl.split('/').pop() || 'download.mp3';
    link.title = link.download;
    document.body.appendChild(link);
    link.click();

    // Clean up
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
    link.remove();
  } catch (error) {
    console.error('Error downloading audio:', error);
  }
}
