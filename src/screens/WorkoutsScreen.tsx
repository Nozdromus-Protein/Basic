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
import { Card, EmptyState, Field, Pill, PrimaryButton, SectionTitle } from '../components/ui';
import { exerciseCategories, exercises } from '../data';
import { colors, radii, spacing } from '../theme';
import type { Exercise, ExerciseCategory, WorkoutEntry } from '../types';
import { createId, formatDate, parseNumber } from '../utils';

interface WorkoutsScreenProps {
  entries: WorkoutEntry[];
  onAdd: (entry: WorkoutEntry) => void;
  onDelete: (id: string) => void;
}

export function WorkoutsScreen({ entries, onAdd, onDelete }: WorkoutsScreenProps) {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<'Wszystkie' | ExerciseCategory>('Wszystkie');
  const [selected, setSelected] = useState<Exercise | null>(null);
  const [sets, setSets] = useState('3');
  const [reps, setReps] = useState('10');
  const [weight, setWeight] = useState('20');

  const filteredExercises = exercises.filter((exercise) => {
    const matchesCategory = category === 'Wszystkie' || exercise.category === category;
    const matchesSearch = exercise.name.toLocaleLowerCase('pl').includes(search.toLocaleLowerCase('pl'));
    return matchesCategory && matchesSearch;
  });
  const sortedEntries = [...entries].sort((a, b) => b.date.localeCompare(a.date));

  function openExercise(exercise: Exercise) {
    setSelected(exercise);
    setSets('3');
    setReps('10');
    setWeight('20');
  }

  function closeModal() {
    setSelected(null);
  }

  function saveExercise() {
    const setsValue = parseNumber(sets);
    const repsValue = parseNumber(reps);
    const weightValue = parseNumber(weight, true);
    if (!selected || setsValue === null || repsValue === null || weightValue === null) {
      Alert.alert('Sprawdź dane', 'Serie i powtórzenia muszą być większe od zera. Waga może wynosić 0.');
      return;
    }
    onAdd({
      id: createId(),
      exerciseId: selected.id,
      exerciseName: selected.name,
      date: new Date().toISOString(),
      sets: setsValue,
      reps: repsValue,
      weight: weightValue,
    });
    closeModal();
  }

  return (
    <>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <SectionTitle
          title="Dziennik treningów"
          subtitle="Wybierz ćwiczenie i zapisz wykonane serie."
        />
        <Field
          label="Szukaj ćwiczenia"
          value={search}
          onChangeText={setSearch}
          placeholder="Np. przysiad"
        />
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filters}>
          {exerciseCategories.map((item) => (
            <Pill
              key={item}
              label={item}
              active={category === item}
              onPress={() => setCategory(item)}
            />
          ))}
        </ScrollView>

        {filteredExercises.map((exercise) => (
          <Card key={exercise.id} style={styles.exerciseCard}>
            <View style={styles.exerciseInfo}>
              <Text style={styles.exerciseName}>{exercise.name}</Text>
              <Text style={styles.exerciseMeta}>
                {exercise.category} • {exercise.muscle}
              </Text>
            </View>
            <PrimaryButton title="Zaloguj" onPress={() => openExercise(exercise)} />
          </Card>
        ))}

        <View style={styles.sectionSpacing}>
          <SectionTitle title="Ostatnie wpisy" subtitle={`${entries.length} zapisanych treningów`} />
        </View>
        {sortedEntries.length === 0 ? (
          <EmptyState title="Brak wpisów" subtitle="Zalogowane ćwiczenia pojawią się tutaj." />
        ) : (
          sortedEntries.map((entry) => (
            <Card key={entry.id} style={styles.entryCard}>
              <View style={styles.entryInfo}>
                <Text style={styles.entryTitle}>{entry.exerciseName}</Text>
                <Text style={styles.entryMeta}>
                  {formatDate(entry.date)} • {entry.sets} × {entry.reps} • {entry.weight} kg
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
            <Field label="Serie" value={sets} onChangeText={setSets} keyboardType="numeric" />
            <Field label="Powtórzenia" value={reps} onChangeText={setReps} keyboardType="numeric" />
            <Field
              label="Ciężar w kg"
              value={weight}
              onChangeText={setWeight}
              keyboardType="decimal-pad"
            />
            <View style={styles.modalActions}>
              <View style={styles.modalAction}>
                <PrimaryButton title="Anuluj" color={colors.muted} onPress={closeModal} />
              </View>
              <View style={styles.modalAction}>
                <PrimaryButton title="Zapisz" onPress={saveExercise} />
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
  filters: {
    marginBottom: spacing.lg,
  },
  exerciseCard: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
  exerciseInfo: {
    flex: 1,
    marginRight: spacing.md,
  },
  exerciseName: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '700',
  },
  exerciseMeta: {
    color: colors.muted,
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
    fontSize: 13,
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
  modalActions: {
    flexDirection: 'row',
    gap: spacing.md,
    marginTop: spacing.sm,
  },
  modalAction: {
    flex: 1,
  },
});
