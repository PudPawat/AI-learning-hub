export interface EmbeddingWord {
  word: string;
  vector: number[];
  xy: [number, number];
}

export interface AnalogyResult {
  a: string;
  b: string;
  c: string;
  expected: string;
  results: { word: string; similarity: number }[];
}

export interface EmbeddingsData {
  source: string;
  dim: number;
  words: EmbeddingWord[];
  analogies: AnalogyResult[];
}
