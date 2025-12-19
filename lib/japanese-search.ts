// Convert hiragana to katakana
export function hiraganaToKatakana(str: string): string {
  return str.replace(/[\u3041-\u3096]/g, (match) => {
    const chr = match.charCodeAt(0) + 0x60
    return String.fromCharCode(chr)
  })
}

// Convert katakana to hiragana
export function katakanaToHiragana(str: string): string {
  return str.replace(/[\u30a1-\u30f6]/g, (match) => {
    const chr = match.charCodeAt(0) - 0x60
    return String.fromCharCode(chr)
  })
}

// Normalize Japanese text for flexible search (converts to both hiragana and katakana)
export function normalizeJapaneseForSearch(text: string): string {
  const lower = text.toLowerCase()
  const katakana = hiraganaToKatakana(lower)
  const hiragana = katakanaToHiragana(lower)
  return `${lower} ${katakana} ${hiragana}`
}

// Check if query matches text with Japanese normalization
export function japaneseIncludes(text: string, query: string): boolean {
  const normalizedText = normalizeJapaneseForSearch(text)
  const normalizedQuery = normalizeJapaneseForSearch(query)

  // Split query into words and check if all words are found
  const queryWords = normalizedQuery.split(/\s+/)
  return queryWords.every((word) => normalizedText.includes(word))
}
