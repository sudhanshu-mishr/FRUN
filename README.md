# TerraRun

TerraRun is a mobile application for capturing territories by running.

## Prerequisites

*   [Node.js](https://nodejs.org/) (LTS recommended)
*   [Expo CLI](https://docs.expo.dev/get-started/installation/) (`npm install -g expo-cli`)
*   [EAS CLI](https://docs.expo.dev/build/setup/) (`npm install -g eas-cli`) for deployment

## Installation

1.  Clone the repository:
    ```bash
    git clone <repository-url>
    cd terrarun
    ```

2.  Install dependencies:
    ```bash
    npm install
    ```

## Configuration

### Firebase

1.  Create a project in the [Firebase Console](https://console.firebase.google.com/).
2.  Enable Authentication (Email/Password), Firestore, and Realtime Database.
3.  Copy your web app configuration.
4.  Update `firebase.js` with your configuration keys:
    ```javascript
    const firebaseConfig = {
      apiKey: "YOUR_API_KEY",
      authDomain: "YOUR_AUTH_DOMAIN",
      projectId: "YOUR_PROJECT_ID",
      storageBucket: "YOUR_STORAGE_BUCKET",
      messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
      appId: "YOUR_APP_ID"
    };
    ```

### Mapbox

1.  Create an account at [Mapbox](https://www.mapbox.com/).
2.  Get your public access token and secret download token.
3.  Update `app.json` with your download token:
    ```json
    "RNMapboxMapsDownloadToken": "YOUR_MAPBOX_DOWNLOAD_TOKEN"
    ```
4.  (Optional) Setup your public token in the app logic where Mapbox is initialized (usually configured via `Mapbox.setAccessToken`).

## Testing

This project uses [Jest](https://jestjs.io/) for testing.

To run the tests:

```bash
npm test
```

This will run the test suite using `jest-expo` preset.

## Deployment

This project uses [Expo Application Services (EAS)](https://expo.dev/eas) for building and deploying.

### 1. Login to Expo

```bash
eas login
```

### 2. Configure EAS

If not already configured, initialize EAS:

```bash
eas build:configure
```

This will create an `eas.json` file in your project root.

### 3. Build for Android/iOS

To build for Android (generating an APK or AAB):

```bash
eas build --platform android --profile preview
```

To build for iOS (requires Apple Developer account):

```bash
eas build --platform ios --profile preview
```

### 4. Submit to Stores

To submit your build to the App Store or Google Play Store:

```bash
eas submit --platform android
# or
eas submit --platform ios
```

Follow the prompts to select the build and provide necessary information.
