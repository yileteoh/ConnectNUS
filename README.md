# ConnectNUS

ConnectNUS is a mobile app that helps NUS students meet each other. Students can find a study buddy, join campus events, post in the forum and chat, all in one place.

Signing up needs an NUS student email, such as `e1234567@u.nus.edu`.

## Features

- **Buddy matching:** suggests other students based on faculty, year, shared modules and shared interests. Each student has one buddy at a time.
- **Events:** create, search and join events such as study groups, makan jios and sports sessions, and save them to the phone's calendar.
- **Recommended events:** Google Gemini ranks upcoming events to suit each student's faculty and interests.
- **Chat:** private chats and event group chats, with photos, documents, replies and online status.
- **Forum:** posts, comments, likes and bookmarks, plus a list of trending discussions.
- **Points and badges:** students earn points for taking part, move up six levels from Freshie to NUS Legend, and unlock six kinds of badges.
- **Notifications:** alerts for chats, event changes, forum activity and buddy requests, plus a reminder the day before an event.
- **NUS links:** shortcuts to Canvas, EduRec, NUS Library and NUSMods.

## How it is built

| Part | Built with | Folder |
| --- | --- | --- |
| Mobile app | Expo SDK 54, React Native 0.81, Expo Router | `frontend/` |
| Backend API and live chat | Node.js, Express 5, Socket.IO | `backend/` |
| Database and sign-in | Firebase (Firestore and Authentication) | |
| Photos and documents | Cloudinary | |
| Event recommendations | Google Gemini | |
| Push notifications | Expo push service | |
| Hosting | Render for the backend, Expo EAS for Android builds | |

## Run it on your computer

You need:

- Node.js 22
- a Firebase project with Firestore and email/password sign-in turned on
- a Gemini API key
- a Cloudinary account with an unsigned upload preset

### 1. Start the backend

```bash
cd backend
npm install
cp .env.example .env
```

Put your Gemini API key in `backend/.env`, and save your Firebase service account key as `backend/serviceAccountKey.json`. Then run:

```bash
npm start
```

The API is now at `http://localhost:3000/api`.

### 2. Start the app

```bash
cd frontend
npm install
cp .env.example .env
```

Fill in your Firebase and Cloudinary values in `frontend/.env`. Then run:

```bash
npx expo start
```

Scan the QR code with Expo Go on your phone.

The app talks to the address in `extra.backendUrl` in `frontend/app.json`, which is the live backend. To use your own backend, change it there. On a phone, use your computer's network address, because `localhost` means the phone itself.

Git ignores `.env` and `serviceAccountKey.json`. Never commit them.

## Tests and checks

```bash
cd backend
npm test
npm run lint

cd ../frontend
npm run lint
```

The tests use a mock database, so they don't need any keys. GitHub Actions runs all of these checks on every push to `main` and every pull request.

## Deployment

### Backend on Render

Render deploys the backend from `main` with these settings:

| Setting | Value |
| --- | --- |
| Root directory | `backend` |
| Build command | `npm install` |
| Start command | `node server.js` |

It needs two environment variables:

| Name | Value |
| --- | --- |
| `FIREBASE_SERVICE_ACCOUNT` | the whole Firebase service account JSON on one line, with no quotes around it |
| `GEMINI_API_KEY` | your Gemini API key |

If `FIREBASE_SERVICE_ACCOUNT` is missing or is not valid JSON, the server stops at startup and the deploy fails.

### Android app on Expo

Save these environment variables in the Expo project first:

- `EXPO_PUBLIC_FIREBASE_API_KEY`
- `EXPO_PUBLIC_CLOUDINARY_CLOUD_NAME`
- `EXPO_PUBLIC_CLOUDINARY_UPLOAD_PRESET`

Then build an APK that can be installed directly on an Android phone:

```bash
cd frontend
npx eas-cli build --platform android --profile preview
```

Keep `tar` at version 7 in the `overrides` section of `frontend/package.json`. Expo SDK 54 can't build the Android app with version 8.

### Android push notifications

Android notifications are delivered through Firebase. Three things connect them:

1. **`frontend/google-services.json`:** download it from your Firebase project settings, under the Android app `com.connectnus.app`.
2. **`frontend/app.config.js`:** create it with this code, which points the build to that file:

   ```js
   const { expo } = require('./app.json');

   export default {
     expo: {
       ...expo,
       android: { ...expo.android, googleServicesFile: './google-services.json' },
     },
   };
   ```

3. **A Firebase service account key:** upload it in the Expo project under Credentials, in the "FCM V1 service account key" section of the Android app. It can be the same key the backend uses. If you replace that key later, upload the new one in Expo too, or notifications stop.

Git ignores the first two files, but `.easignore` still lets them reach Expo's builds. Expo reads `.easignore` instead of `.gitignore`, so list any new secret file in both.

## Technical Proof of Concept

[Click here for the Technical PoC video link](https://youtu.be/2NjtpPkxi4k)
