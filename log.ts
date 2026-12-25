const TAG = "[makefun]";

export function label(text: string): string {
  return `${TAG} ${text}`;
}

export function formatLength(n: number): string {
  return `${n} characters`;
}

export function done(path: string): string {
  return label(`wrote ${path}`);
}