# Creators.app — Frontend Assignment

A frontend-only implementation of a creator onboarding flow and a bookings dashboard, built with
**Next.js 16 (App Router)**, **React 19**, **Tailwind CSS 4** and **lucide-react**.

There is **no backend**. Authentication, OTP, availability saving and booking data are all mocked on
the client.

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run lint
```

## What's in the project

### 1. Landing page — `/`
Navbar with **Sign In** and **Join as a Creator** (both open the auth modal) and a placeholder hero.

### 2. Sign in / sign up modal
Opened from the navbar. Steps:

| Step | Notes |
| --- | --- |
| Email | Validates the email format. Toggle to mobile number. |
| Phone | Needs 10+ digits, then **Send Code**. |
| OTP | Any complete 6-digit code is accepted. Resend timer is 30 s. |
| Login | Existing account: `aanya@example.com`. Password: `Creators@123`. A wrong password shows an error. Success goes to `/home`. |
| Sign up | Any other email. Password needs 8+ characters with a letter, a number and a symbol. |
| Forgot password | Request, then "check your inbox", then back to log in. |
| Profile | First name, last name, username and photo. Taken usernames: `aanya`, `admin`, `creators` (suggestions are shown). |
| Crop / upload failed | Drag and zoom crop. Upload-failed appears if you are offline when saving. |

Google and Apple buttons are visual only.

### 3. Website builder — `/website`
Final onboarding step: preview, colour and font customisation.
**Skip to Dashboard** goes to `/home`. **Complete Building the Website** has no action yet.

### 4. Dashboard — `/home`
Sidebar layout with a home overview (loading placeholders). Below 1024px the sidebar becomes a
drawer opened from the top bar's menu button. Only **Home** and **Bookings** are wired up.

### 5. Bookings
Reach it via **Bookings** in the sidebar.

| Route | What it is |
| --- | --- |
| `/bookings` | First-time intro. Shown until availability has been saved once; after that it redirects to `/bookings/manage`. |
| `/bookings/availability` | Weekly hours, copy hours, unavailable days, booking rules, Availability/Pricing tabs. The Pricing tab has no design yet. |
| `/bookings/manage` | Booking dashboard: stats, requests (details drawer, accept, decline), upcoming calls, next-call card. |

Unsaved-changes modals ("Save changes to availability?"): edit the weekly hours **without saving**,
then click **← Bookings** or the sidebar (leave version), or the **Pricing** tab (tab-switch version).

To see the intro page again after saving, clear the flag in the browser console:

```js
localStorage.removeItem("creators.bookingsSetUp")
```

## Demo URLs for states and notifications

The designed states are switched with URL parameters, because there is no backend.

**Call notification modal** (top-right alert, works on any dashboard page):

- Starts in 10 min: <http://localhost:3000/bookings/manage?notify=soon>
- Live now: <http://localhost:3000/bookings/manage?notify=live>

**Next-call state** on the booking dashboard (next-call card and upcoming list):

- <http://localhost:3000/bookings/manage?call=soon>
- <http://localhost:3000/bookings/manage?call=live>
- <http://localhost:3000/bookings/manage?call=later>

The two can be combined, e.g. `/bookings/manage?call=live&notify=live`.

## Quick path through the whole app

1. `/` → **Sign In** → enter any new email → password → profile → `/website`
2. **Skip to Dashboard** → `/home`
3. Sidebar → **Bookings** → **Set up bookings** → change hours → **Save availability**
4. Sidebar → **Bookings** → `/bookings/manage`

Or jump straight to `/home` or `/bookings`.

## Project structure

```
src/
  app/
    page.tsx                  landing
    website/                  website builder
    (dashboard)/              sidebar layout
      home/
      bookings/               intro, availability/, manage/
  components/
    auth/                     sign-in modal and its steps
    layout/, sections/, ui/   navbar, hero, shared buttons/toast
    website/                  builder preview and customise panel
    dashboard/                sidebar, call notification, navigation guard
    bookings/                 landing, availability, requests, dialogs
  lib/                        mock data and small stores (accounts, bookings, profile)
```

## Mock data and storage

- `sessionStorage` `creators.profile` — profile from onboarding, shown in the website preview.
- `localStorage` `creators.bookingsSetUp` — set when availability is first saved.
- Mock accounts, usernames and booking requests live in `src/lib/`.

## Responsive behaviour

Designed for desktop; tablet and mobile adjustments only apply below the relevant breakpoints and do
not change the desktop layout. Checked at 1920, 1440, 1366, 1280, 768, 390 and 360px with no
horizontal overflow.

## Known gaps

- Google/Apple sign-in, Copy/Open on the booking-link bar, Past calls, View all, Join/Open lobby and
  the Pricing tab are placeholders.
- Home shows loading placeholders only; other sidebar items are inert.
