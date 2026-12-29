# AdShield Privacy Policy

Last updated: 2026-12-29

AdShield is a browser extension that blocks ads and trackers. This policy explains what AdShield does with data.

## What AdShield stores locally
- Your on/off protection setting, saved in your browser's local extension storage.
- A matched-rule count for the current tab, shown in the popup. This is computed locally and is not kept as a history.

## What AdShield does not do
- AdShield does not collect, transmit, sell, or share your browsing history, page contents, or personal data.
- AdShield contains no analytics, advertising, or remote code. All blocking rules run locally in your browser.
- The only network requests made by the extension code are to its own packaged files. Page requests are blocked or allowed locally by declarative rules; they are not sent to AdShield servers (there are none).

## Permissions explained
- Access to all sites (`<all_urls>`): required so blocking rules and element hiding can apply on the pages you visit.
- `declarativeNetRequest`: applies the blocking rulesets.
- `scripting`: hides ad elements inside pages and handles YouTube ad placeholders.
- `storage`: saves your on/off setting locally.
- `declarativeNetRequestFeedback`: powers the matched-rule counter in the popup.

## Third-party filter lists
AdShield ships with EasyList and EasyPrivacy rules and AdGuard redirect resources. These are static files bundled with the extension; using them does not send your data to those projects.

## Changes
If this policy changes, the updated version will be published in the project repository and in the store listing before the new version ships.

## Contact
Open an issue on the AdShield GitHub repository: https://github.com/stu0ezz-hue/AdShield/issues
