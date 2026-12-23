# G.S ABOU MAROUANE — School Finance

A static French / Arabic (RTL) school-finance app. It uses Moroccan dirhams (MAD), Supabase Auth, and the shared `public.app_state` row for multi-device data. The interface and application features run from the repository root without a build step.

## Run locally

From this directory (the one containing `index.html`), run:

```sh
python3 -m http.server 8000
```

Open `http://localhost:8000`. The app loads Supabase JavaScript v2 from jsDelivr; internet access is required.

## Supabase setup and management users

The app is configured with the project URL and publishable key. The publishable key is intended for browser use; **never add a private server credential to this repository**. Keep the existing RLS policies enabled: only authenticated users with a matching `public.profiles` row may access `public.app_state`.

Public sign-ups are disabled and there is no sign-up form. To add a management user:

1. In the Supabase dashboard, open **Authentication → Users → Add user** and create the user with their email and password.
2. Copy the new Auth user's UUID. In the SQL editor, add their profile row (use `management` or `admin` for full management access):

   ```sql
   insert into public.profiles (id, email, role)
   values ('AUTH_USER_UUID', 'manager@example.com', 'management');
   ```

Accounts are created and managed in Supabase; authentication credentials are never stored in school data. Users without a profile row cannot access school data. Any signed-in user with another profile role receives read-only access.

## Features

- Arabic RTL and French interface; MAD amounts and existing school branding.
- Dashboard; classes and student records with Massar number, guardian, phone, home address, tuition, and transport fees.
- Payments and advances with cash / bank transfer / cheque methods and printable branded receipts.
- Expense tracking and financial reports with date ranges, class/student filters, cash summaries, print, and CSV export.
- Document archive records and management-only JSON backup export/import.
- Supabase Auth sessions persist across reloads. Data is shared across devices and saved to `app_state` with version checks to avoid silently overwriting concurrent changes.

Archived file entries keep document metadata and the selected filename; document contents are not uploaded.

## Backups and free-tier availability

Use the management **Users** page to export a JSON backup regularly. Backups contain sensitive student and financial data; store them securely. Importing a backup replaces the current school data in Supabase, so confirm that the selected file is the intended restore.

Supabase free projects may pause after periods of inactivity. If the project is paused, the app cannot load or save data until the project is resumed in the Supabase dashboard. Keep regular JSON backups; do not treat the free-tier database as the only copy.

## GitHub Pages

Deploy the contents of this folder from the repository root (or configure Pages to use this folder as the site root). `index.html`, `app.js`, and `styles.css` are all at this folder's root; `.nojekyll` is included for GitHub Pages.

## Data behavior

The first authorized session initializes an empty state when `app_state.data` is empty. The app does not import old browser-local demo records or seed demo users. Browser localStorage is used only for the language preference; Supabase JS stores its Auth session using its default browser storage.

Every school-data mutation schedules a full-state save after about 600 ms. The app checks the server version before updating and uses a version-conditional update. If another device has saved first, the app reloads the latest server state and warns rather than overwriting it.

Advances are counted as cash received and shown separately in reports, but are not allocated against monthly tuition balances. Cash balance is calculated from recorded payments minus recorded expenses.
