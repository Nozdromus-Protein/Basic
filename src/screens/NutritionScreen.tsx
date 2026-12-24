import { useState } from 'react';
import {
  Alert,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {
  Card,
  EmptyState,
  Field,
  Pill,
  PrimaryButton,
  ProgressBar,
  SectionTitle,
} from '../components/ui';
import { foods, meals } from '../data';
import { colors, radii, spacing } from '../theme';
import type { Food, FoodEntry, Meal } from '../types';
import { createId, formatDate, isToday, parseNumber, sumFood } from '../utils';

interface NutritionScreenProps {
  entries: FoodEntry[];
  calorieGoal: number;
  proteinGoal: number;
  onAdd: (entry: FoodEntry) => void;
  onDelete: (id: string) => void;
}

export function NutritionScreen({
  entries,
  calorieGoal,
  proteinGoal,
  onAdd,
  onDelete,
}: NutritionScreenProps) {
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<Food | null>(null);
  const [portions, setPortions] = useState('1');
  const [meal, setMeal] = useState<Meal>('Obiad');

  const filteredFoods = foods.filter((food) =>
    food.name.toLocaleLowerCase('pl').includes(search.toLocaleLowerCase('pl')),
  );
  const todaysEntries = entries
    .filter((entry) => isToday(entry.date))
    .sort((a, b) => b.date.localeCompare(a.date));
  const totals = sumFood(todaysEntries);

  function openFood(food: Food) {
    setSelected(food);
    setPortions('1');
    setMeal('Obiad');
  }

  function closeModal() {
    setSelected(null);
  }

  function saveFood() {
    const portionsValue = parseNumber(portions);
    if (!selected || portionsValue === null) {
      Alert.alert('Sprawdź dane', 'Liczba porcji musi być większa od zera.');
      return;
    }
    onAdd({
      id: createId(),
      foodId: selected.id,
      foodName: selected.name,
      meal,
      portions: portionsValue,
      portionLabel: selected.portion,
      date: new Date().toISOString(),
      calories: Math.round(selected.calories * portionsValue),
      protein: Math.round(selected.protein * portionsValue),
      carbs: Math.round(selected.carbs * portionsValue),
      fat: Math.round(selected.fat * portionsValue),
    });
    closeModal();
  }

  return (
    <>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <SectionTitle
          title="Dziennik diety"
          subtitle="Dodawaj posiłki i kontroluj makroskładniki."
        />

        <Card style={styles.summaryCard}>
          <Text style={styles.cardLabel}>Dzisiejsze kalorie</Text>
          <Text style={styles.summaryValue}>
            {totals.calories} <Text style={styles.summaryGoal}>/ {calorieGoal} kcal</Text>
          </Text>
          <ProgressBar value={totals.calories} max={calorieGoal} />
          <Text style={styles.summaryHint}>Białko: {totals.protein} / {proteinGoal} g</Text>
        </Card>

        <Field
          label="Szukaj posiłku"
          value={search}
          onChangeText={setSearch}
          placeholder="Np. kurczak"
        />

        {filteredFoods.map((food) => (
          <Card key={food.id} style={styles.foodCard}>
            <View style={styles.foodInfo}>
              <Text style={styles.foodName}>{food.name}</Text>
              <Text style={styles.foodMeta}>{food.portion}</Text>
              <Text style={styles.foodMacros}>
                {food.calories} kcal • {food.protein} g białka
              </Text>
            </View>
            <PrimaryButton title="Dodaj" onPress={() => openFood(food)} />
          </Card>
        ))}

        <View style={styles.sectionSpacing}>
          <SectionTitle title="Dzisiaj" subtitle={`${todaysEntries.length} wpisów w diecie`} />
        </View>
        {todaysEntries.length === 0 ? (
          <EmptyState title="Brak posiłków" subtitle="Dodaj pierwszy posiłek z katalogu powyżej." />
        ) : (
          todaysEntries.map((entry) => (
            <Card key={entry.id} style={styles.entryCard}>
              <View style={styles.entryInfo}>
                <Text style={styles.entryTitle}>{entry.foodName}</Text>
                <Text style={styles.entryMeta}>
                  {entry.meal} • {entry.portions} × {entry.portionLabel}
                </Text>
                <Text style={styles.entryMeta}>
                  {formatDate(entry.date)} • {entry.calories} kcal • {entry.protein} g białka
                </Text>
              </View>
              <TouchableOpacity
                accessibilityRole="button"
                onPress={() => onDelete(entry.id)}
                style={styles.deleteButton}
              >
                <Text style={styles.deleteText}>Usuń</Text>
              </TouchableOpacity>
            </Card>
          ))
        )}
      </ScrollView>

      <Modal
        visible={selected !== null}
        transparent
        animationType="slide"
        onRequestClose={closeModal}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>{selected?.name}</Text>
            <Field
              label="Liczba porcji"
              value={portions}
              onChangeText={setPortions}
              keyboardType="decimal-pad"
            />
            <Text style={styles.mealLabel}>Posiłek</Text>
            <View style={styles.mealOptions}>
              {meals.map((item) => (
                <Pill
                  key={item}
                  label={item}
                  active={meal === item}
                  onPress={() => setMeal(item)}
                />
              ))}
            </View>
            <View style={styles.modalActions}>
              <View style={styles.modalAction}>
                <PrimaryButton title="Anuluj" color={colors.muted} onPress={closeModal} />
              </View>
              <View style={styles.modalAction}>
                <PrimaryButton title="Dodaj" onPress={saveFood} />
              </View>
            </View>
          </View>
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: spacing.lg,
    paddingBottom: spacing.xl * 2,
  },
  summaryCard: {
    marginBottom: spacing.lg,
  },
  cardLabel: {
    color: colors.muted,
    fontSize: 14,
    fontWeight: '600',
    marginBottom: spacing.sm,
  },
  summaryValue: {
    color: colors.text,
    fontSize: 30,
    fontWeight: '800',
    marginBottom: spacing.md,
  },
  summaryGoal: {
    color: colors.muted,
    fontSize: 16,
    fontWeight: '500',
  },
  summaryHint: {
    color: colors.secondary,
    fontSize: 13,
    marginTop: spacing.sm,
  },
  foodCard: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
  foodInfo: {
    flex: 1,
    marginRight: spacing.md,
  },
  foodName: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '700',
  },
  foodMeta: {
    color: colors.muted,
    fontSize: 13,
    marginTop: spacing.xs,
  },
  foodMacros: {
    color: colors.primary,
    fontSize: 13,
    marginTop: spacing.xs,
  },
  sectionSpacing: {
    marginTop: spacing.lg,
  },
  entryCard: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.sm,
  },
  entryInfo: {
    flex: 1,
    marginRight: spacing.md,
  },
  entryTitle: {
    color: colors.text,
    fontSize: 15,
    fontWeight: '700',
  },
  entryMeta: {
    color: colors.muted,
    fontSize: 12,
    marginTop: spacing.xs,
  },
  deleteButton: {
    borderColor: colors.danger,
    borderRadius: radii.md,
    borderWidth: 1,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  deleteText: {
    color: colors.danger,
    fontSize: 13,
    fontWeight: '700',
  },
  modalBackdrop: {
    backgroundColor: 'rgba(2, 6, 23, 0.8)',
    flex: 1,
    justifyContent: 'flex-end',
  },
  modalCard: {
    backgroundColor: colors.card,
    borderTopLeftRadius: radii.lg * 2,
    borderTopRightRadius: radii.lg * 2,
    padding: spacing.xl,
  },
  modalTitle: {
    color: colors.text,
    fontSize: 22,
    fontWeight: '700',
    marginBottom: spacing.lg,
  },
  mealLabel: {
    color: colors.muted,
    fontSize: 13,
    fontWeight: '600',
    marginBottom: spacing.sm,
  },
  mealOptions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginBottom: spacing.lg,
  },
  modalActions: {
    flexDirection: 'row',
    gap: spacing.md,
    marginTop: spacing.sm,
  },
  modalAction: {
    flex: 1,
  },
});
