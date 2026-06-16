import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function splitTextToSpans(element: HTMLElement, type: 'chars' | 'words' = 'chars') {
  let text = element.textContent || '';
  element.innerHTML = '';
  text = text.trim();

  if (type === 'words') {
    const words = text.split(/\s+/);
    words.forEach((word) => {
      const span = document.createElement('span');
      span.style.display = 'inline-block';
      span.style.whiteSpace = 'nowrap';
      word.split('').forEach((char) => {
        const charSpan = document.createElement('span');
        charSpan.textContent = char;
        charSpan.style.display = 'inline-block';
        span.appendChild(charSpan);
      });
      element.appendChild(span);
    });
  } else {
    const chars = text.split('');
    chars.forEach((char) => {
      const charSpan = document.createElement('span');
      if (char === ' ') {
        charSpan.innerHTML = '&nbsp;';
      } else {
        charSpan.textContent = char;
      }
      charSpan.style.display = 'inline-block';
      element.appendChild(charSpan);
    });
  }
}
