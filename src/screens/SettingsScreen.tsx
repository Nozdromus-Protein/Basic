import { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Card, Field, PrimaryButton, SectionTitle } from '../components/ui';
import { colors, spacing } from '../theme';
import type { AppData, Settings } from '../types';
import { parseNumber } from '../utils';

interface SettingsScreenProps {
  data: AppData;
  onSave: (settings: Settings) => void;
  onReset: () => void;
}

export function SettingsScreen({ data, onSave, onReset }: SettingsScreenProps) {
  const [calorieGoal, setCalorieGoal] = useState(`${data.settings.calorieGoal}`);
  const [proteinGoal, setProteinGoal] = useState(`${data.settings.proteinGoal}`);

  function saveSettings() {
    const calories = parseNumber(calorieGoal);
    const protein = parseNumber(proteinGoal);
    if (calories === null || protein === null) {
      Alert.alert('Sprawdź dane', 'Cele kaloryczne i białkowe muszą być większe od zera.');
      return;
    }
    onSave({ calorieGoal: calories, proteinGoal: protein });
    Alert.alert('Zapisano', 'Twoje cele zostały zaktualizowane.');
  }

  function confirmReset() {
    Alert.alert(
      'Wyczyścić dane?',
      'Usuniesz wszystkie zapisane treningi i posiłki. Tej operacji nie można cofnąć.',
      [
        { text: 'Anuluj', style: 'cancel' },
        { text: 'Wyczyść', style: 'destructive', onPress: onReset },
      ],
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <SectionTitle
        title="Ustawienia"
        subtitle="Dostosuj cele i zarządzaj zapisanymi danymi."
      />

      <Card style={styles.card}>
        <Text style={styles.cardTitle}>Twoje cele</Text>
        <Field
          label="Dzienny cel kaloryczny (kcal)"
          value={calorieGoal}
          onChangeText={setCalorieGoal}
          keyboardType="numeric"
        />
        <Field
          label="Dzienny cel białka (g)"
          value={proteinGoal}
          onChangeText={setProteinGoal}
          keyboardType="numeric"
        />
        <PrimaryButton title="Zapisz cele" onPress={saveSettings} />
      </Card>

      <Card style={styles.card}>
        <Text style={styles.cardTitle}>Dane aplikacji</Text>
        <Text style={styles.cardText}>
          {data.workouts.length} treningów • {data.foods.length} posiłków
        </Text>
        <Text style={styles.cardHint}>
          Treningi, posiłki i cele są zapisywane lokalnie na tym urządzeniu.
        </Text>
        <View style={styles.dangerAction}>
          <PrimaryButton title="Wyczyść dane" color={colors.danger} onPress={confirmReset} />
        </View>
      </Card>

      <Card style={styles.card}>
        <Text style={styles.cardTitle}>O aplikacji</Text>
        <Text style={styles.cardText}>FitFlow 1.0.0</Text>
        <Text style={styles.cardHint}>React Native • Expo • TypeScript</Text>
      </Card>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: spacing.lg,
    paddingBottom: spacing.xl * 2,
  },
  card: {
    marginBottom: spacing.lg,
  },
  cardTitle: {
    color: colors.text,
    fontSize: 18,
    fontWeight: '700',
    marginBottom: spacing.lg,
  },
  cardText: {
    color: colors.text,
    fontSize: 15,
    marginBottom: spacing.sm,
  },
  cardHint: {
    color: colors.muted,
    fontSize: 13,
    lineHeight: 19,
  },
  dangerAction: {
    marginTop: spacing.lg,
  },
});
