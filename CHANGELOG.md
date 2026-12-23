# @linked.cm/capacitor

## 2.0.0

### Major Changes

- [#32](https://github.com/linked-cm/capacitor/pull/32) [`85ac7e7`](https://github.com/linked-cm/capacitor/commit/85ac7e72eed636c22e97c37a33ed81b6e42eca69) Thanks [@abdipramana](https://github.com/abdipramana)! - Support Linked Core 3. Requires `@_linked/core` ^3.0.0, `@_linked/auth` ^4.0.0, `@_linked/react` ^3.0.0 and the matching majors of the other `@_linked` packages. 1.x remains for core 2.

  The ontology is registered by `ontologies/index`, and the package no longer registers the `capacitor` prefix: an app lists it in its own prefix map (`linked prefixes`). Removed: `ontologies/capacitor.data`, `ontologies/capacitor.register` and `linkedOntology` (now `registerOntologies`). Term and shape IRIs, components, hooks and backend exports are unchanged.

  Fixed: the WhatsApp sign-in button shows an error when checking the code fails, instead of nothing.

## 1.1.1

### Patch Changes

- [#30](https://github.com/linked-cm/capacitor/pull/30) [`35157dd`](https://github.com/linked-cm/capacitor/commit/35157dd11419004de0cb14491d3d17662447f1df) Thanks [@abdipramana](https://github.com/abdipramana)! - Add an optional `channel` to `useAutomaticUpdates` so apps can prefer a Capgo Live Update channel other than `production` (for example `dev` for staging OTA). Empty values still default to `production`. Capgo dashboard device overrides continue to win when `allowSet` is false.

## 1.1.0

### Minor Changes

- [#28](https://github.com/linked-cm/capacitor/pull/28) [`c8b735a`](https://github.com/linked-cm/capacitor/commit/c8b735a276431afc3a62e980d13c0f2ae0d266c0) Thanks [@abdipramana](https://github.com/abdipramana)! - Add a presentation-free release-control engine that apps can adopt without coupling to a specific product status API.

  **New exports**

  - `@linked.cm/capacitor/hooks/useMandatoryNativeUpdate` — compare the installed iOS/Android binary to an app-supplied minimum, recheck on foreground/minimum changes, and open the store update flow
  - `@linked.cm/capacitor/hooks/useReleaseGate` — inject `loadStatus`, apply maintenance first, enforce the native minimum second, and expose `otaEnabled`
  - `@linked.cm/capacitor/utils/releaseStatus` — shared `ReleaseStatus` types plus `normalizeReleaseStatus` / `tryNormalizeReleaseStatus` / `pickReleaseStatus`
  - `@linked.cm/capacitor/utils/releaseStatusCache` — injected `ReleaseStatusCache` with last-valid retention and `createReleaseStatusHandler`
  - `@linked.cm/capacitor/utils/releaseStatusClient` — deduped `/status` client with last-valid fallback

  **`useAutomaticUpdates` options (backward compatible defaults)**

  - `enabled` (default `true`) — while `false`, still calls `notifyAppReady()`, but skips channel/health/store/OTA work
  - `checkNativeStoreVersion` (default `true`) — disable when a mandatory native gate already owns store updates

  **Typical composition**

  ```ts
  const gate = useReleaseGate({
    loadStatus: () => statusClient.load(), // must return normalized ReleaseStatus
    fallbackMinimumVersion: COMPILED_MINIMUM_NATIVE_VERSION,
  });

  useAutomaticUpdates({
    enabled: gate.otaEnabled,
    checkNativeStoreVersion: false,
  });
  ```

  Server caches must call `load()` then `start()`, and `stop()` on dispose. See the package README for full examples.

## 1.0.0

### Major Changes

- [#26](https://github.com/linked-cm/capacitor/pull/26) [`35b571e`](https://github.com/linked-cm/capacitor/commit/35b571e4711faff440c0e11b31f2a21ded2d6fff) Thanks [@flyon](https://github.com/flyon)! - The ontology moves to `https://linked.cm/ont/capacitor/` and ships as Turtle with generated
  accessor modules.

  - **New namespace.** `LocationUpdateAction` moves from
    `http://lincd.org/ont/lincd-capacitor/LocationUpdateAction` to
    `https://linked.cm/ont/capacitor/LocationUpdateAction` (prefix `capacitor`), declared
    `rdfs:subClassOf schema:UpdateAction`. Stored nodes typed with the old class are invisible to
    this release until the app rewrites the namespace.
  - **Generated accessor modules.** `src/data/capacitor.ttl` is the only source of terms;
    `linked generate-ontology` writes `ontologies/capacitor` (one named export per term),
    `ontologies/capacitor.data` (`ns`, `dataFiles`, `loadData`, `_ontologyResource`) and
    `ontologies/capacitor.register`. Import the terms as a namespace:
    `import * as capacitor from '@linked.cm/capacitor/ontologies/capacitor'`.
  - **Removed:** the aggregated `capacitor` and `lincdCapacitor` objects, `_self` (now
    `_ontologyResource` in `ontologies/capacitor.data`), `legacyNs`, `ns`/`dataFiles`/`loadData`
    from `ontologies/capacitor` (now in `ontologies/capacitor.data`), the module
    `ontologies/lincd-capacitor`, and the JSON-LD data `lincd-capacitor.json`.
  - The package is built with `linked build`, which ships `lib/esm/data/capacitor.ttl` and
    `shapes.ttl`. `react` is a declared peer dependency (`^18.2.0 || ^19.0.0`).
  - Requires `@_linked/core` ^2.46.0, `@_linked/schema` ^1.9.2, `@_linked/sioc` ^1.6.2,
    `@_linked/react` ^2.1.0, `@_linked/server-utils` ^1.17.0, `@_linked/auth` ^3.21.0 and
    `@_linked/primitives` ^1.10.0; built with `@_linked/cli` ^1.61.0.

## 0.3.7

### Patch Changes

- [#24](https://github.com/linked-cm/capacitor/pull/24) [`c975917`](https://github.com/linked-cm/capacitor/commit/c975917de2b4d53822a2e6ea751960e2b183b21a) Thanks [@abdipramana](https://github.com/abdipramana)! - Fix manual Capgo OTA downloads by forwarding the checksum returned by `getLatest()` to the native downloader. Encrypted and delta updates now also receive the returned session key and manifest.

## 0.3.6

### Patch Changes

- [#22](https://github.com/linked-cm/capacitor/pull/22) [`4c50080`](https://github.com/linked-cm/capacitor/commit/4c50080dd9456b730e3a16a1a9e12d07c198bd01) Thanks [@abdipramana](https://github.com/abdipramana)! - Support WhatsApp OTP sign-in in cookie-less native clients with short-lived signed challenges.

## 0.3.5

### Patch Changes

- [#20](https://github.com/linked-cm/capacitor/pull/20) [`4f2a72a`](https://github.com/linked-cm/capacitor/commit/4f2a72a1641200837b3efbd03a3febfb024bc4d3) Thanks [@abdipramana](https://github.com/abdipramana)! - Check deterministic WhatsApp WebID and telephone-property matches together so
  an existing duplicate identity is rejected instead of authenticated.

- [#20](https://github.com/linked-cm/capacitor/pull/20) [`4f2a72a`](https://github.com/linked-cm/capacitor/commit/4f2a72a1641200837b3efbd03a3febfb024bc4d3) Thanks [@abdipramana](https://github.com/abdipramana)! - WhatsApp code requests now obtain a 360dialog access token and send it as `Authorization: bearer` together with `D360-API-KEY`. The template payload includes `WA_D360_TEMPLATE_NAMESPACE` and a deterministic language policy.

  `generateOTPWhatsapp` still returns `{ sent: true }` only after the provider answers HTTP 2xx. A 2xx response without `messages[0].id` is treated as delivered, and the code is stored on the session only then. A rejected send clears any previous code. `WA_D360_USERNAME` and `WA_D360_PASSWORD` are required.

## 0.3.4

### Patch Changes

- [#18](https://github.com/linked-cm/capacitor/pull/18) [`b3a3633`](https://github.com/linked-cm/capacitor/commit/b3a36335996ac527ff97ae18a8b2b35b06a3e15e) Thanks [@abdipramana](https://github.com/abdipramana)! - Invalidate previous WhatsApp OTPs when a resend fails or is not confirmed by the provider.

## 0.3.3

### Patch Changes

- [#15](https://github.com/linked-cm/capacitor/pull/15) [`d0d7d2e`](https://github.com/linked-cm/capacitor/commit/d0d7d2e5d8b016e5ff4f30b55aefef099df05ef9) Thanks [@abdipramana](https://github.com/abdipramana)! - Use the configured account shape when resolving existing WhatsApp identities,
  declare both WhatsApp OTP endpoints public, and stop logging plaintext OTPs.

## 0.3.2

### Patch Changes

- [#12](https://github.com/linked-cm/capacitor/pull/12) [`f625398`](https://github.com/linked-cm/capacitor/commit/f625398e7be59d214663cf94f6fcddbe85b38f8d) Thanks [@abdipramana](https://github.com/abdipramana)! - Reject WhatsApp sign-in when a normalized telephone matches multiple identities instead of authenticating an arbitrary query result.

## 0.3.1

### Patch Changes

- [#11](https://github.com/linked-cm/capacitor/pull/11) [`641906a`](https://github.com/linked-cm/capacitor/commit/641906a016d5d488096fcc8a3f3bb2c744b22d8e) Thanks [@carlenmy](https://github.com/carlenmy)! - Label the WhatsApp verification code input and keep its six numeric slots usable on narrow screens.

## 0.3.0

### Minor Changes

- [#9](https://github.com/linked-cm/capacitor/pull/9) [`19f4d89`](https://github.com/linked-cm/capacitor/commit/19f4d890aa9775c64471b1aed10cff6543a01530) Thanks [@flyon](https://github.com/flyon)! - Depend on `@_linked/auth@^3.1.0` (was `^1.2.3`), so an app on `@_linked/react` 2 no longer installs `@_linked/react` 1 through auth 1.x. `@_linked/server-utils` moves from `~1.0` to `^1.12.0`: auth 3 needs `^1.9.0`, and the old range installed a second copy whose `BackendProvider` differed from auth's.

  Minor rather than patch: an app that installs this release runs auth 3, which changes what it stores and how it signs in. This is a breaking change for consumers, and minor is the breaking-change bump for a 0.x package.

  **Before deploying, the app must be ready for auth 3.** See auth's changelog for 2.0.0 and 3.0.0:

  - **Stored auth data needs a one-time migration.** Auth 2.0 moved every auth class and property from `http://lincd.org/ont/auth/` to `https://linked.cm/ont/auth/`. Until `migrateAuthNamespace(store)` from `@_linked/auth/utils/migrateNamespace` has run on each dataset that holds auth shapes, credentials written by auth 1.x are invisible, including the `AuthCredential` records this package creates for WhatsApp sign-ups. This package does not migrate anything itself.
  - Browsers now get the auth tokens as httpOnly cookies set by the server, and access tokens last 15 minutes. Native apps keep receiving the refresh token in the body once `CapacitorProvider` registers its token storage, as before.
  - Apple sign-in needs `APPLE_CLIENT_ID` and/or `APPLE_CLIENT_ID_IOS` on the server, or every Apple sign-in is rejected.

  Changes in this package for auth 3:

  - **Apple sign-in uses a server-issued nonce.** `SigninWithAppleButton` now calls `createOAuthNonce` first and requests the identity token with that nonce. It used to generate the nonce on the device. Auth 3 rejects any nonce it did not issue ("Invalid or expired Apple sign-in nonce"), so every Apple sign-in would have failed. The new `signinWithApple(auth, scopes)` runs the same flow. `loginWithApple(scopes, nonce?)` takes the nonce as a second argument and leaves it out of the payload when none is given. `createAppleNonce` is deprecated. An app with an RPC exposure list must expose `createOAuthNonce: 'public'`.
  - **Facebook sign-in no longer works.** Auth 3 does not verify Facebook tokens, so it rejects `signinOAuth('facebook', …)` and `SigninWithFacebookButton` calls `onCallback` with `{ error: 'Unsupported OAuth provider' }`. The button stays exported. Hide it until auth supports Facebook.
  - OAuth `onCallback` can receive `{ error, action: 'sign_in_to_link' }` when the email belongs to an account that already has a password. The user signs in the usual way and then calls `useAuth().linkOAuthIdentity`.
  - WhatsApp sign-in passes `refreshTokenExpiresIn`/`refreshTokenExpiresAt` to `updateAuth`, so native storage keeps the refresh token for as long as the server does.
  - Account-removal listeners are now awaited, and a failure stops the removal. If deleting the account's `LocationUpdateAction` fails, the account is no longer removed.

## 0.2.0

### Minor Changes

- [#7](https://github.com/linked-cm/capacitor/pull/7) [`e8cb340`](https://github.com/linked-cm/capacitor/commit/e8cb340225d3f4fceaacbbd51ee821e399440551) Thanks [@flyon](https://github.com/flyon)! - Depend on `@_linked/react@^2.0.0` (was `^1.1.0`), and on the first releases of its linked dependencies that use it: `@_linked/primitives@^1.8.0` (was `^1.7.0`), `@_linked/schema@^1.5.0` (was `~1.0`) and `@_linked/sioc@^1.4.0` (was `1.x`). `@_linked/core` moves to `^2.27.0`, the core peer range `@_linked/react` 2 requires.

  The APIs used from `@_linked/react` — `createLinkedComponentFn` and `cl` — did not change in 2.0.

  `@_linked/auth` stays at `^1.2.3`. Auth 1.x still depends on `@_linked/react@^1`, so one copy of react 1 remains, nested under auth, until this package moves to auth 3 — a separate change, since auth 2 and 3 changed stored data and the token transport.

  Minor: this is a 0.x package and the change is a dependency move that consumers do not have to act on.

## 0.1.0

### Minor Changes

- [#2](https://github.com/linked-cm/capacitor/pull/2) [`bd088c4`](https://github.com/linked-cm/capacitor/commit/bd088c450ad047e66cd595097444d6ac7d220a8d) Thanks [@abdipramana](https://github.com/abdipramana)! - First release of the native app helpers. Shape registration stays `@linked.cm/capacitor`. The location term stays `http://lincd.org/ont/lincd-capacitor/LocationUpdateAction`.

  Import the sign-in buttons from their component paths. Each one takes `onCallback`. A cancelled prompt does not call it. Any other failure calls it with `{ error }`.

  ```tsx
  import { SigninWithGoogleButton } from "@linked.cm/capacitor/components/SigninWithGoogleButton";
  import { SigninWithAppleButton } from "@linked.cm/capacitor/components/SigninWithAppleButton";
  import { SigninWithFacebookButton } from "@linked.cm/capacitor/components/SigninWithFacebookButton";
  import { SigninWithWhatsappButton } from "@linked.cm/capacitor/components/SignInWithWhatsapp";

  <SigninWithGoogleButton onCallback={(result) => {}} />;
  ```

  `SigninWithAppleButton` renders nothing on Android. `SigninWithWhatsappButton` collects a phone number, sends a code, then accepts a 6-digit code. The server reads `WA_D360_API_KEY`, `WA_D360_USERNAME`, `WA_D360_PASSWORD`, `WA_D360_TEMPLATE_NAMESPACE`, and `WA_D360_TEMPLATE_NAME`.

  `LocationEnabler` stores the device position through `LocationUpdateAction.updateUserLocation` when the switch turns on. `SafeAreaContainer` writes the native insets to `--safe-area-*`. `CapacitorProvider` handles deep links and stores auth tokens in native preferences.

  `useAutomaticUpdates` confirms the current bundle, checks the store version, polls `{SITE_ROOT}/__health`, and downloads a newer bundle. `useNativeAppUpdate` prompts for a store update. `IOS_APP_STORE_ID` is the numeric store id.

  Import `CapacitorBackendProvider` from `@linked.cm/capacitor/backend` on the server only. See `readme.md` for the entry points and the sign-in environment variables.
