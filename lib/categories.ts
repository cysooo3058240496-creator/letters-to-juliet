export const categories = ["爱情", "失恋", "暗恋", "孤独", "人生迷茫"] as const;

export type LetterCategory = (typeof categories)[number];

export function isLetterCategory(value: string): value is LetterCategory {
  return categories.includes(value as LetterCategory);
}
