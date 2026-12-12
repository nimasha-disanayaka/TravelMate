# TravelMate – Travel & Countries Mobile Application

## Student Information

- **Name:** Nimasha Dissanayake
- **Index Number:** 234143D
- **Module:** IN3210
- **Assignment:** Assignment 2 – React Native
- **Application Category:** Travel & Countries
- **Assigned Twist:** Personal Notes and Photos

## 1. Project Overview

TravelMate is a mobile application developed using React Native, Expo and TypeScript. It allows users to explore countries around the world, view detailed country information, save favourite destinations and personalize their travel experience by adding personal notes and photos.

The application integrates the REST Countries API to retrieve country information and DummyJSON API to provide authentication and simulated user registration.

## 2. Key Features

### Authentication

- User login and registration with input validation.
- DummyJSON API integration.
- Secure authentication token storage.
- Automatic session restoration.
- Protected application screens.
- Username display and logout functionality.

### Country Exploration

- Browse countries from the REST Countries API.
- Search countries by name, region or capital.
- View country flags and detailed information.
- View population, area, languages and currencies.
- Loading, error and empty-state handling.
- Retry and pull-to-refresh functionality.

### Favourites

- Add and remove favourite countries.
- View saved countries in a dedicated Favourites tab.
- Restore favourite countries after restarting the application.

### Personal Notes and Photos

- Add personal notes to favourite countries.
- Edit and remove existing notes.
- Capture photos using the device camera.
- Select photos from the device gallery.
- Replace and remove saved photos.
- Handle camera and gallery permissions.
- Persist personal notes and photos after application restart.

## 3. Technologies Used

| Technology | Purpose |
|---|---|
| React Native | Mobile application development |
| Expo | Development environment |
| TypeScript | Type-safe application development |
| Expo Router | Navigation and routing |
| Redux Toolkit | Global state management |
| RTK Query | API requests and caching |
| AsyncStorage | Local data persistence |
| Expo SecureStore | Secure authentication storage |
| Expo ImagePicker | Camera and gallery integration |
| Expo FileSystem | Persistent local photo storage |
| REST Countries API | Country information |
| DummyJSON API | Authentication and registration |
| Feather Icons | Application icons |
| Jest | Unit testing |
| ESLint | Code quality validation |
| Git | Version control |

## 4. Installation and Setup

### Prerequisites

- Node.js and npm
- Git
- Expo Go or a compatible mobile development environment
- REST Countries API key

### Step 1: Clone the Repository

Clone this repository using Git and open the project directory.

### Step 2: Install Dependencies

```bash
npm install
```

### Step 3: Configure Environment Variables

Create a `.env` file in the project root using `.env.example` as a reference.

```env
EXPO_PUBLIC_REST_COUNTRIES_API_KEY=your_api_key_here
```

Replace the placeholder with a valid REST Countries API key.

Do not commit the `.env` file or publish actual API credentials.

### Step 4: Start the Application

```bash
npx expo start
```

Scan the displayed QR code using Expo Go on a compatible Android device.

Ensure that the computer and mobile device are connected to the same network.

## 5. Demo Login Credentials

The following DummyJSON test account can be used to explore the application.

- **Username:** emilys
- **Password:** emilyspass

Registration is simulated using the DummyJSON API. Newly registered accounts are not permanently stored by the API. Therefore, an existing DummyJSON account should be used for login.

## 6. Application Navigation

The application uses Expo Router with separate authentication and protected application flows.

```text
TravelMate
├── Authentication
│   ├── Login
│   └── Register
│
└── Protected Application
    ├── Home Tab
    │   ├── Countries List
    │   └── Country Details
    │       └── Personal Notes and Photos
    │
    └── Favourites Tab
        └── Saved Countries
```

Users must authenticate before accessing the protected application screens.

Country details are loaded using a country identifier passed through the navigation route instead of passing the entire country object.

## 7. Project Architecture

The project follows a feature-based folder structure to improve maintainability and separation of responsibilities.

```text
TravelMate/
├── __tests__/
│   ├── favouritesSlice.test.ts
│   └── notesSlice.test.ts
├── src/
│   ├── app/
│   ├── features/
│   │   ├── auth/
│   │   ├── countries/
│   │   ├── favourites/
│   │   └── notes/
│   ├── services/
│   ├── store/
│   ├── theme/
│   └── types/
├── .env.example
├── eslint.config.js
├── package.json
├── tsconfig.json
├── README.md
└── AI_USAGE.md
```

### Architecture Responsibilities

- **app:** Application screens and navigation.
- **features:** Feature-specific components and Redux slices.
- **services:** API integration, authentication and storage operations.
- **store:** Redux store configuration and typed hooks.
- **theme:** Centralized colours, spacing, typography and component sizes.
- **types:** TypeScript data models.
- **__tests__:** Automated unit tests.

## 8. State Management

Redux Toolkit is used to manage shared application state.

The application contains:

- Favourites slice for managing favourite country identifiers.
- Notes slice for managing personal notes and photo references.
- RTK Query for fetching and caching country information.

Redux Toolkit provides predictable state updates and reduces the complexity of sharing data between multiple screens.

RTK Query manages API requests, caching, loading states and error states without requiring separate manual API state management.

## 9. Data Persistence

Different storage mechanisms are used depending on the type of data.

| Data | Storage Mechanism |
|---|---|
| Authentication token | Expo SecureStore |
| Username | Expo SecureStore |
| Favourite countries | AsyncStorage |
| Personal notes | AsyncStorage |
| Photo references | AsyncStorage |
| Actual photo files | Expo FileSystem |

Favourite countries and personal memories are restored when the application starts.

Authentication tokens are stored separately using SecureStore rather than AsyncStorage.

## 10. Personal Notes and Photos Implementation

The assigned twist allows users to personalize their favourite countries by saving travel notes and photos.

Each favourite country can contain one editable personal note and one photo.

Photos can be captured using the device camera or selected from the gallery. Selected images are copied into the application's persistent document storage.

Notes and photo references are managed using Redux Toolkit and saved locally to maintain information after application restarts.

The application requests the required permissions before accessing the camera or gallery and provides error messages when permissions are denied.

## 11. User Interface Design

TravelMate uses a centralized teal-based visual theme.

The theme includes:

- Consistent colour palette.
- Reusable spacing values.
- Centralized typography.
- Consistent border radius and icon sizes.
- Feather icons.
- Scrollable layouts.
- Keyboard handling for authentication forms.
- Accessible touch targets.

The interface is designed to provide a consistent and user-friendly mobile experience.

## 12. Key Technical Decisions

### Decision 1: Redux Toolkit for State Management

I selected Redux Toolkit because favourite countries and personal memories need to be accessed from multiple screens. It provides a centralized way to manage these values without passing data through several components.

### Decision 2: RTK Query for API Integration

I used RTK Query because it provides built-in caching, loading states and error handling. This reduces repeated API requests and simplifies the implementation of country-related screens.

### Decision 3: SecureStore for Authentication

I selected Expo SecureStore for authentication tokens because authentication information requires more protection than ordinary application preferences.

### Decision 4: Persistent Photo Storage

I used Expo FileSystem to copy selected photos into persistent application storage because temporary image picker file locations may not remain available after restarting the application.

### Decision 5: Centralized Theme

I separated colours, spacing and typography into theme files to maintain a consistent appearance and make future interface changes easier.

## 13. Testing and Code Quality

Jest is used to test the Redux reducers.

### Favourites Tests

- Verify the initial state.
- Add a favourite country.
- Remove an existing favourite country.
- Restore saved favourite countries.

### Personal Notes and Photos Tests

- Save a personal note.
- Update an existing note.
- Remove a note without removing its photo.
- Save a country photo reference.
- Remove a photo without removing its note.
- Restore saved country memories.

### Test Results

| Validation | Result |
|---|---|
| Jest test suites | 2/2 passed |
| Jest unit tests | 10/10 passed |
| Failed tests | 0 |
| ESLint errors | 0 |
| ESLint warnings | 0 |
| TypeScript errors | 0 |

### Run Unit Tests

```bash
npm test
```

### Run ESLint

```bash
npx expo lint
```

### Run TypeScript Validation

```bash
npx tsc --noEmit
```

The automated tests focus on Redux state logic. Device functionality and persistence were also checked manually during development.

## 14. Application Screenshots

### Login Screen

![Login Screen](screenshots/login.png)

### Home Screen

![Home Screen](screenshots/home.png)

### Country Details Screen

![Country Details](screenshots/details.png)

### Favourites Screen

![Favourites Screen](screenshots/favourites.png)

### Personal Notes and Photos

![Personal Notes and Photos](screenshots/notes-photos.png)

## 15. Known Limitations

- DummyJSON registration is simulated and does not permanently create new accounts.
- Country information requires internet access.
- Each favourite country supports one personal note and one photo.
- Personal memories and favourites are stored locally on the device and are not synchronized across devices or separated by user account.
- Authentication restoration checks the presence of a stored token without validating its expiry.
- The Expo public environment variable is intended for development and does not provide production-level API key secrecy.
- Automated tests cover Redux reducers rather than full camera, authentication or storage integration.

## 16. Future Improvements

- Dark mode support.
- Multiple photos per country.
- Cloud-based data synchronization.
- Offline country information.
- Production authentication and token refresh.
- Travel itinerary planning.

## 17. References

- [React Native Documentation](https://reactnative.dev/)
- [Expo Documentation](https://docs.expo.dev/)
- [Expo Router](https://docs.expo.dev/router/introduction/)
- [Redux Toolkit](https://redux-toolkit.js.org/)
- [REST Countries](https://restcountries.com/)
- [DummyJSON](https://dummyjson.com/)
- [Jest](https://jestjs.io/)
- [TypeScript](https://www.typescriptlang.org/)

## 18. AI Usage

Details regarding AI assistance, generated suggestions, corrections and development decisions are documented in [AI_USAGE.md](AI_USAGE.md).

---

Developed by Nimasha Dissanayake – 234143D

IN3210 – React Native Assignment 2