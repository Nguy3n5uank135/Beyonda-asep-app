import { useCallback, useEffect, useRef, useState } from 'react';

const LIMIT_KEY = 'mascot.limitMin';
const TICK_SEC = 5;

const todayKey = () => new Date().toLocaleDateString('en-CA'); // YYYY-MM-DD (local)
const dayKey = (d) => `mascot.day.${d}`;
const blank = () => ({ sec: 0, bonus: 0, n80: false, n100For: 0 });

function readDay(d) {
  try {
    return { ...blank(), ...JSON.parse(localStorage.getItem(dayKey(d)) || '{}') };
  } catch {
    return blank();
  }
}

function writeDay(d, v) {
  try {
    localStorage.setItem(dayKey(d), JSON.stringify(v));
  } catch {
    // storage blocked or full: ignore
  }
}

export function useScreenTime(onNudge) {
  const [limitMin, setLimitMin] = useState(() => {
    try {
      return Number(localStorage.getItem(LIMIT_KEY)) || 0;
    } catch {
      return 0;
    }
  });
  const [day, setDay] = useState(() => readDay(todayKey()));

  const nudgeRef = useRef(onNudge);
  const limitRef = useRef(limitMin);
  useEffect(() => {
    nudgeRef.current = onNudge;
  }, [onNudge]);
  useEffect(() => {
    limitRef.current = limitMin;
  }, [limitMin]);

  // Count time only while the tab is visible (Page Visibility API)
  useEffect(() => {
    const id = setInterval(() => {
      if (document.visibilityState !== 'visible') return;
      const d = todayKey();
      const cur = readDay(d);
      cur.sec += TICK_SEC;

      const limit = limitRef.current;
      let fire = null;
      if (limit > 0) {
        const eff = limit + cur.bonus;
        const used = cur.sec / 60;
        if (used >= eff && cur.n100For !== eff) {
          cur.n100For = eff;
          cur.n80 = true;
          fire = ['limit', { usedMin: Math.round(used), limit: eff }];
        } else if (used >= eff * 0.8 && used < eff && !cur.n80) {
          cur.n80 = true;
          fire = ['near', { usedMin: Math.round(used), limit: eff }];
        }
      }

      writeDay(d, cur);
      setDay(cur);
      if (fire) nudgeRef.current?.(fire[0], fire[1]);
    }, TICK_SEC * 1000);
    return () => clearInterval(id);
  }, []);

  const setLimit = useCallback((min) => {
    const v = Math.max(0, Math.min(1440, Math.round(Number(min) || 0)));
    try {
      localStorage.setItem(LIMIT_KEY, String(v));
    } catch {
      // ignore
    }
    const d = todayKey();
    const cur = readDay(d);
    cur.n80 = false;
    cur.n100For = 0;
    writeDay(d, cur);
    setDay(cur);
    setLimitMin(v);
  }, []);

  const addFiveMinutes = useCallback(() => {
    const d = todayKey();
    const cur = readDay(d);
    cur.bonus += 5;
    writeDay(d, cur);
    setDay(cur);
  }, []);

  return {
    limitMin,
    usedMin: day.sec / 60,
    effectiveLimit: limitMin > 0 ? limitMin + day.bonus : 0,
    setLimit,
    addFiveMinutes,
  };
}