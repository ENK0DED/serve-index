import type { File } from './types.js';

export const formatFileDate = (file: File, includeSeconds = false): string => {
  if (!file.stat || file.name === '..') {
    return '';
  }

  const d = file.stat.mtime;
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  const hour = String(d.getHours()).padStart(2, '0');
  const minute = String(d.getMinutes()).padStart(2, '0');

  if (includeSeconds) {
    const second = String(d.getSeconds()).padStart(2, '0');
    return `${d.getFullYear()}-${month}-${day} ${hour}:${minute}:${second}`;
  }

  return `${d.getFullYear()}-${month}-${day} ${hour}:${minute}`;
};
