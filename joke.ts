// A single one-line joke about a cat, authored for the one-line cat-joke bounty.
export const catJoke: string =
  "My cat knocked my mug off the table and watched it fall. Then he looked at me like I'd invented gravity as a personal attack.";

// Count Unicode code points, the way the gate counts characters.
export function jokeLength(): number {
  return [...catJoke].length;
}
