# Demo engagement measurement — December 9, 2026

The original retargeting campaign is paused while its replacement is prepared.

A referrer check compared the entire referrer string with `linkd.com`. A Facebook or Instagram redirect containing the destination URL could therefore suppress consented tracking. The check now compares the parsed hostname. Private Linkd referrers still prevent advertising events. Regression coverage reproduces the link-shim failure and verifies DNT remains authoritative. This is a verified failure mode, not proof of what happened during either historical paid click.

`LinkdDemoEngaged` is separate from `Lead`: it requires a selected workflow, at least 30 seconds of focused/visible time after advertising consent, and an interaction inside the workflow, or completion of a guided workflow. It uses fixed workflow labels and shared browser/server event IDs. It is never a form submission or a qualified sales lead. A successful inquiry still requires confirmed Sales Force receipt.

Public event endpoints return `X-Linkd-Meta-Status` so an accepted Meta delivery can be distinguished from a consent/configuration skip. They return no identifiers or credentials. Missing consent, GPC and DNT still prevent delivery. No unconsented events are backfilled.

Campaign reporting must distinguish link clicks, consented PageViews, demo starts, engaged demos, completed demos and accepted leads. Counts in Events Manager are dataset-wide and may include QA. They are not automatically attributable to a paid campaign. Zero recorded landing-page views alone does not prove visitors bounced.

The planned audience uses the existing JewelLink Directors Managers customer list as an Advantage+ suggestion, with US location and the existing Linkd POS-customer audience as hard exclusion. AI expansion means this becomes prospecting guided by customers, not customer-only retargeting. Recheck saved settings before any restart. Keep the existing total budget cap and campaign off during review.
