# Sailor Stock Transfer (Windows app)

Apps developed by Rangpur Team.

A Windows desktop app (Electron). It works fully offline: the Excel and PDF libraries are inside the app.
GitHub builds the installer `Sailor-Stock-Transfer-Setup-1.0.0.exe` for you. Nothing needs to be installed on your PC.

## Files

| File | What it is |
|---|---|
| `index.html` | The app screen |
| `main.js` | Opens the app window, menu, Save dialog for Excel/PDF |
| `package.json` | App name, version, installer settings |
| `xlsx.full.min.js`, `jspdf.umd.min.js`, `jspdf.plugin.autotable.min.js` | Excel and PDF libraries (offline) |
| `icon.ico`, `icon.png` | Sailor app icon |
| `build.yml` | GitHub instructions that build the .exe (goes in `.github/workflows/`) |

## Build the .exe on GitHub

1. Create a new repository, e.g. `Sailor-Stock-Transfer-App`.
2. **Add file → Upload files**, drag in all files from the zip, **Commit changes**.
3. **Add file → Create new file**. In the name box type exactly `.github/workflows/build.yml`
   (the `/` creates the folders). Paste everything from `build.yml` and **Commit changes**.
4. Open the **Actions** tab. "Build Windows App" runs for about 3–5 minutes until it shows a green tick.
5. Open **Releases** (right side of the repository page). Download `Sailor-Stock-Transfer-Setup-1.0.0.exe`.

## Install on an outlet PC

Run the Setup .exe → choose folder → **Install**. A **Sailor Stock Transfer** icon appears on the desktop and in the Start menu.

The app is not code-signed, so Windows may show "Windows protected your PC".
Click **More info → Run anyway**. This happens once.

## Share with outlets

Send the Releases page link: `https://github.com/YOUR-USERNAME/REPO-NAME/releases/latest`
(the repository must be Public for outlets to download without a GitHub login).

## Update the app

1. Upload the changed `index.html` (or other file).
2. In `package.json` raise `"version"`, e.g. `1.0.0` → `1.0.1`.
3. GitHub builds a new Setup .exe on the Releases page. Outlets install it over the old one.
