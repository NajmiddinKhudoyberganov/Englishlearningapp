import { DictionaryEntry } from '../components/types';

export const fetchWordDefinition = async (word: string): Promise<DictionaryEntry[] | null> => {
  try {
    const response = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`);
    if (!response.ok) {
      throw new Error('Soʻz topilmadi');
    }
    const data = await response.json();
    return data as DictionaryEntry[];
  } catch (error) {
    console.error('Xatolik:', error);
    return null;
  }
};
