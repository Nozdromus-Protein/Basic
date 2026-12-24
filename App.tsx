import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { DashboardScreen } from './src/screens/DashboardScreen';
import { NutritionScreen } from './src/screens/NutritionScreen';
import { SettingsScreen } from './src/screens/SettingsScreen';
import { WorkoutsScreen } from './src/screens/WorkoutsScreen';
import { initialData, loadData, saveData } from './src/storage';
import { colors, radii, spacing } from './src/theme';
import type { AppData, FoodEntry, Settings, TabKey, WorkoutEntry } from './src/types';

const tabs: Array<{ key: TabKey; label: string; icon: string }> = [
  { key: 'dashboard', label: 'Panel', icon: '📊' },
  { key: 'workouts', label: 'Treningi', icon: '🏋️' },
  { key: 'nutrition', label: 'Dieta', icon: '🥗' },
  { key: 'settings', label: 'Ustawienia', icon: '⚙️' },
];

export default function App() {
  const [data, setData] = useState<AppData>(initialData);
  const [ready, setReady] = useState(false);
  const [activeTab, setActiveTab] = useState<TabKey>('dashboard');

  useEffect(() => {
    let mounted = true;
    loadData().then((loaded) => {
      if (mounted) {
        setData(loaded);
        setReady(true);
      }
    });
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    if (ready) {
      saveData(data).catch(() => undefined);
    }
  }, [data, ready]);

  function addWorkout(entry: WorkoutEntry) {
    setData((previous) => ({ ...previous, workouts: [entry, ...previous.workouts] }));
  }

  function deleteWorkout(id: string) {
    setData((previous) => ({
      ...previous,
      workouts: previous.workouts.filter((entry) => entry.id !== id),
    }));
  }

  function addFood(entry: FoodEntry) {
    setData((previous) => ({ ...previous, foods: [entry, ...previous.foods] }));
  }

  function deleteFood(id: string) {
    setData((previous) => ({
      ...previous,
      foods: previous.foods.filter((entry) => entry.id !== id),
    }));
  }

  function saveSettings(settings: Settings) {
    setData((previous) => ({ ...previous, settings }));
  }

  function resetData() {
    setData(initialData);
  }

  if (!ready) {
    return (
      <SafeAreaView style={[styles.container, styles.loading]}>
        <StatusBar style="light" />
        <ActivityIndicator color={colors.primary} size="large" />
        <Text style={styles.loadingText}>Ładowanie FitFlow...</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />
      <View style={styles.header}>
        <View>
          <Text style={styles.logo}>FitFlow</Text>
          <Text style={styles.headerSubtitle}>Trening i dieta w jednym miejscu</Text>
        </View>
        <Text style={styles.headerIcon}>💪</Text>
      </View>

      <View style={styles.content}>
        {activeTab === 'dashboard' ? (
          <DashboardScreen data={data} onNavigate={setActiveTab} />
        ) : null}
        {activeTab === 'workouts' ? (
          <WorkoutsScreen
            entries={data.workouts}
            onAdd={addWorkout}
            onDelete={deleteWorkout}
          />
        ) : null}
        {activeTab === 'nutrition' ? (
          <NutritionScreen
            entries={data.foods}
            calorieGoal={data.settings.calorieGoal}
            proteinGoal={data.settings.proteinGoal}
            onAdd={addFood}
            onDelete={deleteFood}
          />
        ) : null}
        {activeTab === 'settings' ? (
          <SettingsScreen data={data} onSave={saveSettings} onReset={resetData} />
        ) : null}
      </View>

      <View style={styles.tabBar}>
        {tabs.map((tab) => {
          const active = activeTab === tab.key;
          return (
            <TouchableOpacity
              key={tab.key}
              accessibilityRole="button"
              onPress={() => setActiveTab(tab.key)}
              style={[styles.tab, active && styles.tabActive]}
            >
              <Text style={styles.tabIcon}>{tab.icon}</Text>
              <Text style={[styles.tabLabel, active && styles.tabLabelActive]}>{tab.label}</Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.background,
    flex: 1,
  },
  loading: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  loadingText: {
    color: colors.muted,
    fontSize: 15,
    marginTop: spacing.md,
  },
  header: {
    alignItems: 'center',
    borderBottomColor: colors.border,
    borderBottomWidth: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  logo: {
    color: colors.text,
    fontSize: 26,
    fontWeight: '800',
  },
  headerSubtitle: {
    color: colors.muted,
    fontSize: 12,
    marginTop: 2,
  },
  headerIcon: {
    fontSize: 28,
  },
  content: {
    flex: 1,
  },
  tabBar: {
    backgroundColor: colors.card,
    borderTopColor: colors.border,
    borderTopWidth: 1,
    flexDirection: 'row',
    paddingBottom: spacing.sm,
    paddingHorizontal: spacing.xs,
    paddingTop: spacing.sm,
  },
  tab: {
    alignItems: 'center',
    borderRadius: radii.md,
    flex: 1,
    paddingVertical: spacing.sm,
  },
  tabActive: {
    backgroundColor: colors.cardLight,
  },
  tabIcon: {
    fontSize: 18,
  },
  tabLabel: {
    color: colors.muted,
    fontSize: 10,
    marginTop: 2,
  },
  tabLabelActive: {
    color: colors.primary,
    fontWeight: '700',
  },
});
