# HMO Conference landing page

The site deploys from `deploy-v6/`.

| Path | Edition |
|---|---|
| `deploy-v6/index.html` → `/` | **2027** Student Scientific Conference (registration open) |
| `deploy-v6/2026/index.html` → `/2026/` | 2026 Scientific Conference (archive, unchanged content) |
| `deploy-v6/assets/` | Logos and speaker photos shared by both editions |
| `email-2027/` | Poster-style HTML invitation email for students (not deployed) |

## Filling in 2027 details
In `deploy-v6/index.html`:
- `EVENT` (search `2027 EDITION SETTINGS`): programme date, time and the key dates shown in the Register section.
- `TWEAK_DEFAULTS.date`: date shown in the hero box (`dd / mm / 2027`).
- `ABSTRACTS`: add accepted student abstracts (same fields as the 2026 page); add `talk(no, end)` rows in `Programme`.
- `Registration` → `ENDPOINT_URL`: Google Apps Script that writes registrations to the sheet (currently the same script as 2026).

In `email-2027/email-moi-dang-ky-2027.html`: replace every `[dd/mm/2027]`.
