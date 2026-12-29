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
Google Chrome 120 or later on a computer. Other Chromium browsers are untested. Phones, Firefox and Safari are not supported.

## Install
1. On this repository's **Releases** page, download `AdShield-extension.zip`.
2. Unzip it into a folder you will keep. Chrome loads the extension from that folder.
3. Open `chrome://extensions` and turn on **Developer mode**.
4. Click **Load unpacked** and select the unzipped folder (the one containing `manifest.json`).
5. Click the puzzle icon in the toolbar and pin **AdShield**.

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
