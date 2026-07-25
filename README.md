# MiniGroceryApp

MiniGroceryApp is a small grocery shopping app built with Expo and React Native. It demonstrates product browsing, cart management, and checkout summary in a simple mobile-friendly interface.

## Features

- Product listing screen
- Add products to cart
- Cart screen with item quantity and total price summary
- Responsive navigation with React Navigation
- Currency formatting utility

## Tech stack

- Expo SDK 57
- React 19
- React Native 0.86
- TypeScript
- React Navigation

## Project structure

- `App.tsx` - application entry point
- `src/navigation/AppNavigator.tsx` - navigation setup
- `src/screens/ProductListScreen.tsx` - product listing UI
- `src/screens/CartScreen.tsx` - shopping cart UI
- `src/context/CartContext.tsx` - cart state management
- `src/components/ProductCard.tsx` - product card component
- `src/components/CartBar.tsx` - cart action bar component
- `src/components/BillSummary.tsx` - total and checkout summary
- `src/hooks/useProducts.ts` - product loading hook
- `src/services/api.ts` - API/service helper
- `src/types/Product.ts` - product data type definitions
- `src/utils/formatCurrency.ts` - currency formatting helper

## Setup

1. Install dependencies:

```bash
npm install
```

2. Start the Expo development server:

```bash
npm start
```

3. Run on a device or simulator:

- `npm run android`
- `npm run ios`
- `npm run web`

## Notes

- This project is configured as a private Expo app.
- Ensure you have Expo CLI installed globally or use `npx expo`.
- Adjust product data and styling as needed for your grocery app.

## Decisions

- Cart state is managed with React Context in `src/context/CartContext.tsx` for simplicity and local app state sharing.
- Navigation is handled with React Navigation native stack for a simple two-screen flow.
- If I had more time, I would add persistence for the cart, improve product loading with a real API, and add automated tests.
- For a larger app, I would consider a more scalable state solution such as Redux Toolkit or Zustand.
