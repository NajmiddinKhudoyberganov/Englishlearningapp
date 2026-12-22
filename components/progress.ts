import { useStored } from './storage';

const none: string[] = [];

export function useProgress() {
  const [favorites, setFavorites] = useStored<string[]>('favorites', none);
  const [known, setKnown] = useStored<string[]>('known', none);
  const [best, setBest] = useStored('bestPercent', 0);

  return {
    favorites,
    known,
    best,
    toggleFavorite: (id: string) =>
      setFavorites((list) => (list.includes(id) ? list.filter((x) => x !== id) : [...list, id])),
    markWord: (id: string, isKnown: boolean) =>
      setKnown((list) => {
        const rest = list.filter((x) => x !== id);
        return isKnown ? [...rest, id] : rest;
      }),
    saveScore: (score: number) => setBest((old) => Math.max(old, score)),
  };
}
