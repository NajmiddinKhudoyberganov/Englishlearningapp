import { DictionaryEntry } from '../components/types';

export const fetchWordDefinition = async (word: string): Promise<DictionaryEntry[] | null> => {
  try {
    const response = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`);
    // 404: bunday so'z lug'atda yo'q (xato emas)
    if (response.status === 404) return [];
    if (!response.ok) {
      throw new Error('');
    }
    const data = await response.json();
    return data as DictionaryEntry[];
  } catch (error) {
    return null;
  }
};
