import { useStored } from './storage';

const EMPTY = { last: '', days: 0 };

// Telefon vaqti bo'yicha sana; ago = necha kun oldin
function day(ago = 0) {
  const d = new Date();
  d.setDate(d.getDate() - ago);
  return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
}

export function useStreak() {
  const [activity, setActivity] = useStored('activity', EMPTY);
  // Kecha ham, bugun ham shug'ullanmagan bo'lsa, ketma-ketlik uzilgan
  const alive = activity.last === day() || activity.last === day(1);

  return {
    days: alive ? activity.days : 0,
    record: () =>
      setActivity((a) => {
        if (a.last === day()) return a;
        return { last: day(), days: a.last === day(1) ? a.days + 1 : 1 };
      }),
  };
}
