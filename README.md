# Currency App (React Expo) — Client for the Currency API

Mobile app that consumes the Spring Boot RESTful API (`apiMonedas`). It lets you
sign in, pick a currency and query its exchange changes within a date range.

## Architecture (MVP — Model-View-Presenter)

```
src/
  config.js                  API base URL
  models/                    Entities (Model): User, Currency, CurrencyChange
  model/                     Data access (Model): UserModel, CurrencyModel
  presenters/                Logic (Presenter): LoginPresenter, QueryPresenter
  views/                     Passive screens (View): LoginView, QueryView
App.js                       Session state and navigation between views
```

- **View**: only renders and delegates user actions to the presenter. It holds
  no business logic.
- **Presenter**: receives the view (a contract of callbacks) and the model.
  It orchestrates the logic and tells the view what to show.
- **Model**: entities + API access (fetch).

## Prerequisites

1. The `apiMonedas` API must be running on the PC (`localhost:8080`).
2. The phone and the PC must be on the **same WiFi network**.
3. Set the PC's IP in `src/config.js` (the `API_BASE_URL` field).
   To find it: `ip -4 addr` (Linux) or `ipconfig` (Windows).

## Run

```bash
cd appmonedas
npm install        # first time only
npx expo start
```

Scan the QR code with the **Expo Go** app on your Android phone.

## Test credentials

Username: `admin` · Password: `sa`
