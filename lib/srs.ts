export type Grade = 'again' | 'hard' | 'good' | 'easy';

export type Card = {
  id: string;
  highlightId: string;
  due: number;
  interval: number;
  ease: number;
};

const DAY_MS = 24 * 60 * 60 * 1000;
const MIN_EASE = 1.3;

export function newCard(id: string, highlightId: string, now: number = Date.now()): Card {
  return {
    id,
    highlightId,
    due: now,
    interval: 0,
    ease: 2.5,
  };
}

export function review(card: Card, grade: Grade, now: number = Date.now()): Card {
  let { interval, ease } = card;

  if (grade === 'again') {
    interval = 0;
    ease = Math.max(MIN_EASE, ease - 0.2);
    return {
      ...card,
      interval,
      ease,
      due: now + 10 * 60 * 1000,
    };
  }

  if (interval === 0) {
    if (grade === 'hard') interval = 1;
    else if (grade === 'good') interval = 1;
    else if (grade === 'easy') interval = 4;
  } else {
    if (grade === 'hard') {
      interval = Math.max(1, Math.round(interval * 1.2));
      ease = Math.max(MIN_EASE, ease - 0.15);
    } else if (grade === 'good') {
      interval = Math.max(1, Math.round(interval * ease));
    } else if (grade === 'easy') {
      interval = Math.max(1, Math.round(interval * ease * 1.3));
      ease = ease + 0.15;
    }
  }

  return {
    ...card,
    interval,
    ease,
    due: now + interval * DAY_MS,
  };
}
