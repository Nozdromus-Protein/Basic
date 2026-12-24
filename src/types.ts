export type ExerciseCategory = 'Siła' | 'Cardio' | 'Mobilność';

export interface Exercise {
  id: string;
  name: string;
  category: ExerciseCategory;
  muscle: string;
}

export interface WorkoutEntry {
  id: string;
  exerciseId: string;
  exerciseName: string;
  date: string;
  sets: number;
  reps: number;
  weight: number;
}

export interface Food {
  id: string;
  name: string;
  portion: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
}

export type Meal = 'Śniadanie' | 'Obiad' | 'Kolacja' | 'Przekąska';

export interface FoodEntry {
  id: string;
  foodId: string;
  foodName: string;
  meal: Meal;
  portions: number;
  portionLabel: string;
  date: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
}

export interface Settings {
  calorieGoal: number;
  proteinGoal: number;
}

export interface AppData {
  workouts: WorkoutEntry[];
  foods: FoodEntry[];
  settings: Settings;
}

export type TabKey = 'dashboard' | 'workouts' | 'nutrition' | 'settings';
