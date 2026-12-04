# Production Meta tracking repair — December 4, 2026

The browser pixel requires an explicit advertising choice. Zero reported events
therefore does not establish zero website arrivals. Test Events also does not
establish production attribution. Keep those distinctions in campaign reports.

The trial signup gateway previously saved a Sales Force lead without emitting
an advertising conversion. This release adds consent-gated server PageView and
Lead events using the existing Linkd dataset `1129846359674735`. Regular form
browser/server copies share the CRM submission ID; PageView copies share a
random event ID. Trial interest is a Lead, never StartTrial or Purchase.

## Production configuration

Add the encrypted **META_CONVERSIONS_ACCESS_TOKEN** Pages production secret
for the existing Linkd dataset, using direct integration without additional
Dataset Quality API permissions. Never include the token in browser code,
git, logs, or this document. Without it the server integration safely skips.
No test-event code is sent by production.

The explicit advertising choice is mirrored into a first-party cookie for
server enforcement. DNT and GPC override it. Decline clears this cookie and
Meta browser identifiers. Server events include only a fixed public page path,
event name/ID/time, request IP/user agent, and existing validated Meta click and
browser IDs. No names, email addresses, phones, passwords, form contents,
account IDs, query strings, or billing details are sent. No Meta SDK is added
to signup, account, or billing screens.

The public server endpoint accepts only bounded same-origin PageView requests;
Lead events are emitted only by validated forms after Sales Force acknowledges
receipt. CRM failure cannot generate a conversion. Meta failure never changes
a successfully accepted form into an error. Each Meta call has a four-second
limit. Failed calls log only the event type and failed status; there is no
durable retry queue in this release.

## Release verification

Run `npm test` and `npm run lint`. Publish the exact reviewed commit. Verify a
consented public page and an explicitly labeled internal inquiry in the live
site, then verify the accepted server event, CRM owner and notification delivery.
Keep QA activity separate from actual campaign leads. Never backfill earlier
leads without their recorded advertising choice.

Meta references:
- https://developers.facebook.com/docs/marketing-api/conversions-api/parameters/v25.0/
- https://developers.facebook.com/documentation/meta-pixel/reference
