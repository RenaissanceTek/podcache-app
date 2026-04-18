import AsyncStorage from '@react-native-async-storage/async-storage';
import type { Card } from './srs';

const K_ONBOARDED = 'podcache:v1:onboarded';
const K_CARDS = 'podcache:v1:cards';
const K_STREAK = 'podcache:v1:streak';

export async function getOnboarded(): Promise<boolean> {
  const v = await AsyncStorage.getItem(K_ONBOARDED);
  return v === '1';
}

export async function setOnboarded(): Promise<void> {
  await AsyncStorage.setItem(K_ONBOARDED, '1');
}

export async function getCards(): Promise<Card[]> {
  const raw = await AsyncStorage.getItem(K_CARDS);
  if (!raw) return [];
  try {
    return JSON.parse(raw) as Card[];
  } catch {
    return [];
  }
}

export async function saveCards(cards: Card[]): Promise<void> {
  await AsyncStorage.setItem(K_CARDS, JSON.stringify(cards));
}

export async function addCard(card: Card): Promise<Card[]> {
  const cards = await getCards();
  if (cards.some((c) => c.highlightId === card.highlightId)) return cards;
  const next = [...cards, card];
  await saveCards(next);
  return next;
}

export async function updateCard(card: Card): Promise<Card[]> {
  const cards = await getCards();
  const next = cards.map((c) => (c.id === card.id ? card : c));
  await saveCards(next);
  return next;
}

export type StreakState = { lastReviewDay: string; streakDays: number };

export async function getStreak(): Promise<StreakState> {
  const raw = await AsyncStorage.getItem(K_STREAK);
  if (!raw) return { lastReviewDay: '', streakDays: 0 };
  try {
    return JSON.parse(raw) as StreakState;
  } catch {
    return { lastReviewDay: '', streakDays: 0 };
  }
}

export async function bumpStreak(now: number = Date.now()): Promise<StreakState> {
  const today = new Date(now).toISOString().slice(0, 10);
  const prev = await getStreak();
  if (prev.lastReviewDay === today) return prev;
  const yesterday = new Date(now - 24 * 60 * 60 * 1000).toISOString().slice(0, 10);
  const streakDays = prev.lastReviewDay === yesterday ? prev.streakDays + 1 : 1;
  const next = { lastReviewDay: today, streakDays };
  await AsyncStorage.setItem(K_STREAK, JSON.stringify(next));
  return next;
}

export async function resetAll(): Promise<void> {
  await AsyncStorage.multiRemove([K_ONBOARDED, K_CARDS, K_STREAK]);
}

export async function exportJson(): Promise<string> {
  const cards = await getCards();
  const streak = await getStreak();
  return JSON.stringify({ version: 'podcache:v1', cards, streak }, null, 2);
}
