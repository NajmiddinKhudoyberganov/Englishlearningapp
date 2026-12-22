// types.ts

export interface Definition {
  definition: string;
  example?: string;
}

export interface Meaning {
  partOfSpeech: string;
  definitions: Definition[];
}

export interface DictionaryEntry {
  word: string;
  meanings: Meaning[];
  phonetics?: { text?: string; audio?: string }[];
}
