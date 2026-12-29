# AdShield — Store Submission Guide

Prepared packages (in `dist/packages/`):

- `AdShield-chrome-v0.2.0.zip` — Chrome Web Store (also accepted by Edge Add-ons)
- `AdShield-firefox-v0.2.0.zip` — Firefox AMO (rules split into 7 rulesets for Firefox limits)
- Safari: Xcode project in `dist/safari/AdShield/AdShield.xcodeproj` (build/sign in Xcode, submit via App Store Connect)

Icons are in `apps/browser-extension/icons/` (16/32/48/128). Promo tile: `store-assets/promo-440x280.png`. Listing copy: `STORE_LISTING.md`. Privacy policy: `PRIVACY_POLICY.md` — publish it at a public URL (e.g. a GitHub Pages or repo link) and paste that URL where stores ask.

## 1) Chrome Web Store
1. Go to https://chrome.google.com/webstore/devconsole and sign in with your Google account.
2. Pay the one-time $5 developer registration fee (in the browser; never share payment details in chat).
3. Click "New item", upload `AdShield-chrome-v0.2.0.zip`.
4. Fill the listing from `STORE_LISTING.md`: icon 128, promo 440x280, description, category (Privacy & Security), language English.
5. Privacy section: declare no user data collection; paste the public privacy-policy URL. Justify `<all_urls>` host permission: "Applies blocking rules and element hiding on pages the user visits."
6. Submit for review. Review can take days. Edge: reuse the same zip at https://partner.microsoft.com (Edge Add-ons).

## 2) Firefox AMO
1. Go to https://addons.mozilla.org/developers/ and sign in (free).
2. Click "Submit a New Add-On", upload `AdShield-firefox-v0.2.0.zip` (source code = same zip; bundled EasyList/EasyPrivacy/AdGuard data keeps its own licenses — note this in review notes).
3. Listing: name, summary, and description from `STORE_LISTING.md`. Privacy policy URL required.
4. Submit. AMO signing is automatic after review. Note: Firefox guarantees 30,000 static rules; AdShield enables ~115k rules split across 7 rulesets (within the 50-ruleset and 330k global limits). If a future Firefox profile enforces stricter limits, split/trim further.

## 3) Safari (macOS/iOS via Xcode)
1. Enroll in the Apple Developer Program ($99/year) at https://developer.apple.com — paid by you in the browser.
2. Open `dist/safari/AdShield/AdShield.xcodeproj` in Xcode. Select the AdShield project, choose your Team under Signing & Capabilities for all targets.
3. The extension resources are already copied to `Shared (Extension)/Resources`. If Xcode shows them missing, drag that Resources folder into the Extension targets (macOS + iOS) with "Copy items if needed".
4. Product → Archive for macOS (and iOS if desired), then Distribute App → App Store Connect. Create the app record with the listing copy and privacy URL from this folder, then submit for review.
5. Users install the AdShield app, then enable the extension in Safari Settings → Extensions.

## Manual install (no store)
- Chrome/Edge/Brave: `chrome://extensions` → Developer mode → Load unpacked → select the unzipped folder containing `manifest.json`.
- Firefox: `about:debugging` → This Firefox → Load Temporary Add-on → select `manifest.json` in the unzipped firefox package (temporary until restart; store install is permanent).
- Safari: build/run from Xcode in Development, or install the signed app from the App Store once published.
