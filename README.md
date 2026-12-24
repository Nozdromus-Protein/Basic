# FitFlow

Zaawansowana aplikacja mobilna i webowa do śledzenia treningów i diety, zbudowana w React Native, Expo i TypeScript.

## Funkcje

- dashboard z kaloriami, białkiem, makroskładnikami i wykresem treningów z 7 dni,
- katalog ćwiczeń z wyszukiwaniem i filtrowaniem kategorii,
- dziennik serii, powtórzeń i ciężaru,
- katalog posiłków z kaloriami i makroskładnikami,
- własne cele kaloryczne i białkowe,
- lokalny zapis danych przez AsyncStorage,
- ciemny interfejs z nawigacją między czterema ekranami,
- wersja web działająca w przeglądarce.

## Uruchomienie

```bash
npm install
npm start
```

Można również uruchomić projekt na Androidzie lub iOS-ie:

```bash
npm run android
npm run ios
```

## Wersja web

```bash
npm run web
```

Expo wyświetli lokalny adres do otwarcia aplikacji w przeglądarce.

## Sprawdzanie typów

```bash
npm run typecheck
```

## Struktura

- `App.tsx` — stan aplikacji, nawigacja i zapis danych,
- `src/screens/` — dashboard, treningi, dieta i ustawienia,
- `src/components/` — wspólne komponenty interfejsu,
- `src/data.ts` — katalog ćwiczeń i posiłków,
- `src/storage.ts` — lokalna persistencja danych,
- `src/utils.ts` — obliczenia i formatowanie dat.

Aplikacja nie wymaga backendu ani konta użytkownika. Dane pozostają na urządzeniu.
