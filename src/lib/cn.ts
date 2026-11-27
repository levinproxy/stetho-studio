/** Minimal class-name joiner — keeps component APIs tidy without extra deps. */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}
