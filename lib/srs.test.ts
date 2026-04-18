import { newCard, review } from './srs';

const NOW = 1_700_000_000_000;
const DAY = 24 * 60 * 60 * 1000;

describe('srs', () => {
  test('first-review good moves card to 1 day', () => {
    const c = newCard('c1', 'h1', NOW);
    const next = review(c, 'good', NOW);
    expect(next.interval).toBe(1);
    expect(next.due).toBe(NOW + DAY);
    expect(next.ease).toBe(2.5);
  });

  test('correct-easy on first review schedules 4 days out and raises ease', () => {
    const c = newCard('c1', 'h1', NOW);
    const next = review(c, 'easy', NOW);
    expect(next.interval).toBe(4);
    expect(next.due).toBe(NOW + 4 * DAY);
  });

  test('correct-hard on mature card shortens relative to good and drops ease', () => {
    const mature = { ...newCard('c1', 'h1', NOW), interval: 10, ease: 2.5 };
    const hard = review(mature, 'hard', NOW);
    expect(hard.interval).toBe(12);
    expect(hard.ease).toBeCloseTo(2.35, 5);
    const good = review(mature, 'good', NOW);
    expect(good.interval).toBe(25);
  });

  test('wrong (again) resets interval and schedules in 10 minutes', () => {
    const mature = { ...newCard('c1', 'h1', NOW), interval: 20, ease: 2.4 };
    const again = review(mature, 'again', NOW);
    expect(again.interval).toBe(0);
    expect(again.due).toBe(NOW + 10 * 60 * 1000);
    expect(again.ease).toBeCloseTo(2.2, 5);
  });

  test('ease floor holds at 1.3', () => {
    const low = { ...newCard('c1', 'h1', NOW), interval: 5, ease: 1.35 };
    const again = review(low, 'again', NOW);
    expect(again.ease).toBe(1.3);
  });
});
