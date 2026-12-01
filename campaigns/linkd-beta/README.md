# Linkd beta campaign

Mailchimp draft: https://us21.admin.mailchimp.com/campaigns/edit?id=12758642

- Subject: Meet Linkd. Lock in your $249 beta rate.
- Preview text: Not ready to switch during Christmas? Plan ahead with beta pricing—or schedule a personal demo.
- Sender: Linkd by JewelLink <info@jewellink.com> (existing verified sender).
- Audience: all subscribed contacts; 21,141 when reviewed December 1, 2026.
- State: draft; no send time or automatic resend configured.
- Primary CTA: `/schedule-demo` with campaign UTMs. Requests go to support@jewellink.com, with preferred timing, contact details and source URL.
- Secondary CTA: `/start`. Trial begins immediately; recurring billing starts after three days unless canceled, even when store transition is planned later.
- Video: the currently published v5 trailer with fictional demo identities, linked to the homepage `#film` player. Static play-button thumbnail supports email clients that cannot embed video.

`email.html` is the editable source. `artwork.html` renders the existing official logo and trailer poster for email-compatible screenshots; it does not alter the original logo or video. Assets live in `public/assets/campaigns/`.

Checks: desktop and mobile Mailchimp previews; no Gmail clipping warning. Live demo request test was clearly labeled `[TEST] Linkd campaign demo flow 2026-12-01` and was accepted by Postmark. Actual support-inbox receipt was not independently observed. Do not mistake this QA lead for a prospect.
