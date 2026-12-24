import AsyncStorage from '@react-native-async-storage/async-storage';
import type { AppData } from './types';

const STORAGE_KEY = '@fitflow/data-v1';

export const initialData: AppData = {
  workouts: [],
  foods: [],
  settings: {
    calorieGoal: 2200,
    proteinGoal: 140,
  },
};

function positiveNumberOr(value: unknown, fallback: number): number {
  return typeof value === 'number' && Number.isFinite(value) && value > 0 ? value : fallback;
}

export async function loadData(): Promise<AppData> {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return initialData;
    }
    const parsed = JSON.parse(raw) as Partial<AppData>;
    return {
      workouts: Array.isArray(parsed.workouts) ? parsed.workouts : [],
      foods: Array.isArray(parsed.foods) ? parsed.foods : [],
      settings: {
        calorieGoal: positiveNumberOr(parsed.settings?.calorieGoal, initialData.settings.calorieGoal),
        proteinGoal: positiveNumberOr(parsed.settings?.proteinGoal, initialData.settings.proteinGoal),
      },
    };
  } catch {
    return initialData;
  }
}

export async function saveData(data: AppData): Promise<void> {
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}
