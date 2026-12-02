# Trade Arena

A mobile marketplace app where gamers can browse, post, filter and save second-hand Xbox and PlayStation game listings. I built it with React Native and Expo as a personal project to teach myself mobile development.

**[Try the live demo on Expo Snack](https://snack.expo.dev/@shayan_safar/trade-arena)**: run it in your browser, or scan the QR code with the Expo Go app to try it on your phone.

**Built with:** React Native · Expo · JavaScript · React Navigation · AsyncStorage · React Native Paper

---

## Why I built it

I wanted to challenge myself to build something practical and interactive from scratch, outside my university coursework. A marketplace for second-hand games felt like a fun, realistic way to do that. It's a safe place to try buying and selling, with no real money involved.

## Features

**Browse and find deals**
- **Deals feed:** game listings shown as cards with the title, seller, platform, rating, price, description and cover image
- **Filters and sorting:** filter by platform (Xbox or PlayStation) or minimum rating, and sort by price from low to high or high to low
- **Browse by platform:** tap the animated Xbox or PlayStation logo on the home screen to see that platform's games
- **Full-screen view:** open any listing to see it in detail

**Sell and save**
- **Post a game:** a form to list your own game, with its title, your nickname, platform, rating, price, image and description
- **Favourites:** like a game to save it to your Favourites tab
- **Manage listings:** remove a listing from the feed

**Experience**
- **First-time tutorial:** a short welcome guide that only appears on your first visit
- **Four-tab navigation:** Launch-Pad, Deals, Favourites and Account, each with its own stack of screens
- **Account area:** sign-up and login forms that slide open with smooth animations
- **Animations throughout,** from pulsing logos to gently scaling cards

**Data that sticks**
- Listings, favourites and settings are saved on the device with AsyncStorage, so they're still there when you reopen the app
- The app starts with 21 sample listings, so there's always something to browse

## How it's built

| Part | What it does |
|---|---|
| `App.js` | Sets up the bottom-tab and stack navigation, and the first-time tutorial |
| `components/Launchpad.js` | Animated home screen with platform shortcuts and social links |
| `components/Deals.js` | Deals feed with filtering, sorting and deleting |
| `components/Gamecard.js`, `MiniGameCard.js` | Reusable listing cards, with like and share buttons |
| `components/Post.js` | Form for posting a new game |
| `components/Like.js` | Favourites screen |
| `components/Xbox.js`, `PlayStation.js` | Platform-specific game lists |
| `components/Account.js`, `Subscription.js` | Account area, sign-up, login and saved favourites |
| `components/GameData.js` | Sample game listings |
| `components/Style.js` | Shared styles for the whole app |

## What I learned

- **Navigation:** combining bottom tabs with stack navigators so each section has its own flow
- **Reusable components:** building a card once and using it across several screens
- **State and storage:** keeping the app's state in sync with data saved on the device
- **Animation:** using React Native's Animated API to make the interface feel alive
- **Debugging:** working out why a screen didn't refresh or a function didn't behave as expected taught me more than anything else in the project

## Running it

**Easiest:** open the [Expo Snack demo](https://snack.expo.dev/@shayan_safar/trade-arena) and run it in the browser, or scan the QR code with [Expo Go](https://expo.dev/go) on your phone.

**Locally:**

1. Install [Node.js](https://nodejs.org/).
2. Clone this repository and open the folder in a terminal.
3. Install the dependencies:
   ```bash
   npm install
   ```
4. Start the app:
   ```bash
   npx expo start
   ```
5. Scan the QR code with Expo Go, or press `a` for an Android emulator or `i` for an iOS simulator.

## Next steps

- **Real accounts:** move sign-up and login to a proper back end (such as Firebase) with secure password storage
- **Shared marketplace:** store listings in an online database so every user sees the same deals
- **Search:** add a search bar for finding a specific game
- **Image upload:** let sellers pick a photo from their phone instead of pasting an image link

---

**Author:** Shayan Safarinejad · [LinkedIn](https://www.linkedin.com/in/shayan-safarinejad/) · [GitHub](https://github.com/Shayan-Safari)
