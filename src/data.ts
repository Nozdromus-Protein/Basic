import type { Exercise, ExerciseCategory, Food, Meal } from './types';

export const exercises: Exercise[] = [
  { id: 'przysiad', name: 'Przysiad ze sztangą', category: 'Siła', muscle: 'Nogi i pośladki' },
  { id: 'martwy-ciag', name: 'Martwy ciąg', category: 'Siła', muscle: 'Plecy i nogi' },
  { id: 'wyciskanie-sztangi', name: 'Wyciskanie sztangi', category: 'Siła', muscle: 'Klatka piersiowa' },
  { id: 'podciaganie', name: 'Podciąganie', category: 'Siła', muscle: 'Plecy' },
  { id: 'wioslowanie', name: 'Wiosłowanie hantlem', category: 'Siła', muscle: 'Plecy' },
  { id: 'pompki', name: 'Pompki', category: 'Siła', muscle: 'Klatka piersiowa' },
  { id: 'bieganie', name: 'Bieganie', category: 'Cardio', muscle: 'Całe ciało' },
  { id: 'rower', name: 'Jazda na rowerze', category: 'Cardio', muscle: 'Nogi' },
  { id: 'skakanka', name: 'Skakanka', category: 'Cardio', muscle: 'Kondycja' },
  { id: 'stretching', name: 'Stretching całego ciała', category: 'Mobilność', muscle: 'Mobilność' },
];

export const foods: Food[] = [
  { id: 'owsianka', name: 'Owsianka z bananem', portion: '1 miska (350 g)', calories: 420, protein: 14, carbs: 68, fat: 10 },
  { id: 'jajka', name: 'Jajka z chlebem', portion: '2 jajka + 2 kromki', calories: 380, protein: 22, carbs: 32, fat: 18 },
  { id: 'kurczak-ryz', name: 'Kurczak z ryżem', portion: '150 g mięsa + 150 g ryżu', calories: 620, protein: 48, carbs: 70, fat: 14 },
  { id: 'tunczyk-makaron', name: 'Tuńczyk z makaronem', portion: '1 puszka + 100 g makaronu', calories: 540, protein: 42, carbs: 62, fat: 12 },
  { id: 'jogurt', name: 'Jogurt grecki z owocami', portion: '300 g jogurtu + owoce', calories: 260, protein: 24, carbs: 28, fat: 7 },
  { id: 'twarog', name: 'Twaróg z warzywami', portion: '200 g twarogu + warzywa', calories: 290, protein: 36, carbs: 18, fat: 8 },
  { id: 'wolowina', name: 'Wołowina z ziemniakami', portion: '150 g mięsa + 200 g ziemniaków', calories: 590, protein: 40, carbs: 45, fat: 26 },
  { id: 'smoothie', name: 'Smoothie białkowe', portion: '1 porcja (400 ml)', calories: 320, protein: 30, carbs: 38, fat: 8 },
  { id: 'hummus', name: 'Hummus z warzywami', portion: '100 g hummusu + warzywa', calories: 350, protein: 12, carbs: 30, fat: 20 },
  { id: 'ryba-kasza', name: 'Ryba z kaszą', portion: '150 g ryby + 150 g kaszy', calories: 560, protein: 44, carbs: 52, fat: 18 },
];

export const exerciseCategories: Array<'Wszystkie' | ExerciseCategory> = [
  'Wszystkie',
  'Siła',
  'Cardio',
  'Mobilność',
];

export const meals: Meal[] = ['Śniadanie', 'Obiad', 'Kolacja', 'Przekąska'];
