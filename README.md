# Currency Converter

A clean and functional currency conversion application built as a recruitment task.

## Features

- Real-time currency conversion using CurrencyBeacon API
- Searchable currency selectors with modal
- Swap currencies functionality
- Responsive and clean UI
- TypeScript + proper project structure

## Tech Stack

- React Native
- Expo
- TypeScript
- TanStack Query (React Query)
- Feature-based architecture

## How to Run the Project

### 1. Clone the repository

```bash
git clone https://github.com/korneliafrankiewicz/currency-converter-app.git
cd currency-converter-app
```

### 2. Install dependencies

```bash
npm install
```

### 3. Create `.env` file

Create a `.env` file in the root directory and add your API key:

```env
EXPO_PUBLIC_CURRENCYBEACON_API_KEY=your_api_key_here
```

You can get a free API key from:
https://currencybeacon.com/register

### 4. Start the development server

```bash
npx expo start --clear
```
