/** Lower case without accents (đ = d). Keeps the length of NFC text, so match positions stay valid in the original. */
export function fold(text: string): string {
  return text
    .replace(/[^\x00-\x7f]/g, (c) => {
      const plain = c.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
      return plain === 'đ' ? 'd' : plain.length === 1 ? plain : c;
    })
    .toLowerCase();
}

/** Folded text with punctuation blanked out, same length as the input. */
export const foldWords = (text: string) => fold(text).replace(/[^a-z0-9]/g, ' ');
