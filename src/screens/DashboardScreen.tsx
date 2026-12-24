import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Card, EmptyState, PrimaryButton, ProgressBar, SectionTitle } from '../components/ui';
import { colors, spacing } from '../theme';
import type { AppData, TabKey } from '../types';
import {
  dayKey,
  formatLongDate,
  getLast7Days,
  isToday,
  sumFood,
  workoutVolume,
} from '../utils';

interface DashboardScreenProps {
  data: AppData;
  onNavigate: (tab: TabKey) => void;
}

export function DashboardScreen({ data, onNavigate }: DashboardScreenProps) {
  const todaysFood = data.foods.filter((entry) => isToday(entry.date));
  const totals = sumFood(todaysFood);
  const todaysWorkouts = data.workouts.filter((entry) => isToday(entry.date));
  const recentWorkouts = [...data.workouts]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 3);
  const days = getLast7Days();
  const workoutCounts = days.map(
    (day) =>
      data.workouts.filter((entry) => dayKey(new Date(entry.date)) === dayKey(day)).length,
  );
  const maxCount = Math.max(1, ...workoutCounts);
  const remaining = Math.max(0, data.settings.calorieGoal - totals.calories);
  const volume = todaysWorkouts.reduce((sum, entry) => sum + workoutVolume(entry), 0);

  return (
    <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <SectionTitle title="Dzisiaj" subtitle={formatLongDate(new Date())} />

      <Card style={styles.heroCard}>
        <Text style={styles.cardLabel}>Kalorie</Text>
        <Text style={styles.heroValue}>
          {totals.calories} <Text style={styles.heroGoal}>/ {data.settings.calorieGoal} kcal</Text>
        </Text>
        <ProgressBar value={totals.calories} max={data.settings.calorieGoal} />
        <Text style={styles.heroHint}>
          {remaining > 0 ? `Zostało ${remaining} kcal` : 'Cel kaloryczny osiągnięty'}
        </Text>
      </Card>

      <View style={styles.row}>
        <Card style={styles.halfCard}>
          <Text style={styles.cardLabel}>Białko</Text>
          <Text style={styles.cardValue}>{totals.protein} g</Text>
          <ProgressBar
            value={totals.protein}
            max={data.settings.proteinGoal}
            color={colors.secondary}
          />
          <Text style={styles.cardHint}>cel {data.settings.proteinGoal} g</Text>
        </Card>
        <Card style={styles.halfCard}>
          <Text style={styles.cardLabel}>Treningi</Text>
          <Text style={styles.cardValue}>{todaysWorkouts.length}</Text>
          <Text style={styles.cardHint}>{volume} kg objętości</Text>
        </Card>
      </View>

      <Card style={styles.block}>
        <Text style={styles.cardLabel}>Makroskładniki</Text>
        <View style={styles.macrosRow}>
          <Text style={styles.macroText}>Węgle: {totals.carbs} g</Text>
          <Text style={styles.macroText}>Tłuszcze: {totals.fat} g</Text>
        </View>
      </Card>

      <Card style={styles.block}>
        <Text style={styles.cardLabel}>Treningi — ostatnie 7 dni</Text>
        <View style={styles.chart}>
          {days.map((day, index) => (
            <View key={dayKey(day)} style={styles.chartColumn}>
              <Text style={styles.chartValue}>{workoutCounts[index]}</Text>
              <View style={styles.chartTrack}>
                <View
                  style={[
                    styles.chartBar,
                    { height: Math.max(8, (workoutCounts[index] / maxCount) * 100) },
                  ]}
                />
              </View>
              <Text style={styles.chartLabel}>
                {day.getDate()}.{day.getMonth() + 1}
              </Text>
            </View>
          ))}
        </View>
      </Card>

      <View style={styles.actions}>
        <PrimaryButton title="Dodaj trening" onPress={() => onNavigate('workouts')} />
        <PrimaryButton
          title="Dodaj posiłek"
          color={colors.secondary}
          onPress={() => onNavigate('nutrition')}
        />
      </View>

      <SectionTitle title="Ostatnie treningi" />
      {recentWorkouts.length === 0 ? (
        <EmptyState
          title="Brak treningów"
          subtitle="Dodaj pierwszy trening, aby zobaczyć statystyki."
        />
      ) : (
        recentWorkouts.map((entry) => (
          <Card key={entry.id} style={styles.listItem}>
            <View>
              <Text style={styles.listTitle}>{entry.exerciseName}</Text>
              <Text style={styles.listSubtitle}>
                {entry.sets} serie × {entry.reps} powtórzeń
              </Text>
            </View>
            <Text style={styles.listValue}>{entry.weight} kg</Text>
          </Card>
        ))
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: spacing.lg,
    paddingBottom: spacing.xl * 2,
  },
  heroCard: {
    marginBottom: spacing.md,
  },
  row: {
    flexDirection: 'row',
    gap: spacing.md,
    marginBottom: spacing.md,
  },
  halfCard: {
    flex: 1,
  },
  block: {
    marginBottom: spacing.md,
  },
  cardLabel: {
    color: colors.muted,
    fontSize: 14,
    fontWeight: '600',
    marginBottom: spacing.sm,
  },
  heroValue: {
    color: colors.text,
    fontSize: 32,
    fontWeight: '800',
    marginBottom: spacing.md,
  },
  heroGoal: {
    color: colors.muted,
    fontSize: 16,
    fontWeight: '500',
  },
  heroHint: {
    color: colors.primary,
    fontSize: 13,
    marginTop: spacing.sm,
  },
  cardValue: {
    color: colors.text,
    fontSize: 24,
    fontWeight: '700',
    marginBottom: spacing.md,
  },
  cardHint: {
    color: colors.muted,
    fontSize: 12,
    marginTop: spacing.sm,
  },
  macrosRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  macroText: {
    color: colors.text,
    fontSize: 15,
  },
  chart: {
    alignItems: 'flex-end',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: spacing.md,
  },
  chartColumn: {
    alignItems: 'center',
    flex: 1,
  },
  chartValue: {
    color: colors.muted,
    fontSize: 12,
  },
  chartTrack: {
    backgroundColor: colors.background,
    borderRadius: 6,
    height: 100,
    justifyContent: 'flex-end',
    marginVertical: spacing.xs,
    overflow: 'hidden',
    width: 18,
  },
  chartBar: {
    backgroundColor: colors.primary,
    borderRadius: 6,
    width: 18,
  },
  chartLabel: {
    color: colors.muted,
    fontSize: 10,
  },
  actions: {
    gap: spacing.md,
    marginBottom: spacing.xl,
  },
  listItem: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.sm,
  },
  listTitle: {
    color: colors.text,
    fontSize: 15,
    fontWeight: '700',
  },
  listSubtitle: {
    color: colors.muted,
    fontSize: 13,
    marginTop: spacing.xs,
  },
  listValue: {
    color: colors.primary,
    fontSize: 16,
    fontWeight: '700',
  },
});
