# AdShield

A privacy-focused browser extension that blocks ads and trackers, free and without subscriptions.

## Why
To give users one simple, local protection tool with no paid tier and no accounts.

## Features
- Blocks ad and tracker requests with EasyList and EasyPrivacy rules
- Hides ads left inside web pages
- Handles YouTube ads (not yet verified on live YouTube)
- On/off switch and a matched-rule count for the current tab
- Light and dark popup

## Requirements
Google Chrome 120 or later on a computer. Store packages are prepared for Chrome/Edge, Firefox 128+, and Safari (via the AdShield app). Other Chromium browsers are untested. Phones are not supported (desktop Safari/extension via the macOS app only).

## Install
From a store (once published): install AdShield from the Chrome Web Store, Firefox Add-ons, or the App Store, then pin it in the toolbar.

Manual install (developer/unpacked):
1. On this repository's **Releases** page, download `AdShield-extension.zip` (or build a store package — see Development).
2. Unzip it into a folder you will keep. The browser loads the extension from that folder.
3. In Chrome/Edge, open `chrome://extensions`, turn on **Developer mode**, click **Load unpacked**, and select the unzipped folder (the one containing `manifest.json`). In Firefox, use `about:debugging` → **This Firefox** → **Load Temporary Add-on** and pick `manifest.json`.
4. Click the puzzle icon in the toolbar and pin **AdShield**. On Safari, install/build the AdShield app from `dist/safari` in Xcode and enable the extension in Safari Settings.

## Use
Click the AdShield icon to turn protection on or off. The current page reloads automatically. Turning protection back on reloads the current tab; other open tabs pick up the change on their next reload.

## Update
Replace the folder contents with the new release, then click the reload icon on AdShield in `chrome://extensions`.

## Uninstall
Click **Remove** on AdShield in `chrome://extensions`, then delete the folder.

## Troubleshooting
- **Ads still appear:** reload the page. YouTube changes often, so some video ads may get through.
- **A site is broken:** turn protection off and reload.
- **The extension shows an error:** other ad blockers can use up Chrome's rule limit. Disable them and reload AdShield.

## Permissions and privacy
AdShield asks for access to all sites so it can apply blocking rules. `declarativeNetRequest` applies the blocking rulesets, `scripting` hides ads inside pages, `storage` saves the on/off setting, and `declarativeNetRequestFeedback` powers the counter. The extension code does not collect or send browsing data.

## Technology
JavaScript, TypeScript, Chrome Manifest V3, Node.js, AdGuard DNR converter.

## Project structure
| Path | Contents |
|---|---|
| `apps/browser-extension` | The extension |
| `packages/core` | TypeScript filtering logic (not yet used by the extension) |
| `filters` | Source filter lists |
| `scripts` | Post-processing of filter data |
| `tests` | Automated checks |

## Development
Requires Node.js 22.

```sh
npm ci
npm test               # build packages/core and run tests
npm run build:filters  # rebuild redirects and element-hiding data
```

The step that converts `filters/*.txt` into `rules_1.json` and `rules_2.json` is not yet scripted.

Store packages (prepared in `dist/packages/`): `AdShield-chrome-v0.2.0.zip` for the Chrome Web Store/Edge, `AdShield-firefox-v0.2.0.zip` for Firefox (rules split for Firefox limits), and a Safari Xcode project in `dist/safari`. Listing copy, privacy policy, icons, and submission steps live in `store-assets/` (`STORE_LISTING.md`, `PRIVACY_POLICY.md`, `SUBMISSION_GUIDE.md`). Publishing to each store still needs your own store developer account.

## Limitations
- YouTube ads stitched into the video stream may not be blocked
- Procedural filters and scriptlet rules are not supported
- No custom rules, automatic list updates or lasting statistics

## Roadmap
1. Verify and improve YouTube ad handling
2. Script the full filter conversion
3. Custom rules and list updates
4. Local statistics and a dashboard
5. Firefox, then Safari
6. macOS DNS protection

## Third-party data
[EasyList and EasyPrivacy](https://easylist.to/pages/licence.html) and AdGuard resources keep their own licenses. A license for AdShield itself has not been chosen yet.
