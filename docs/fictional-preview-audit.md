# Fictional website previews — December 1, 2026

The homepage JewelHire capture contained a real retailer label and applicant identities. Replaced it with a code-rendered preview of the same pipeline layout, using Hawthorne Jewelers, Avery Brooks, and six newly authored fictional applicants. The tour selector uses the same component.

A wider source/OCR pass found real staff and retailer references in the old JewelLink and CountRetail tour images, the CountRetail traffic image, the reporting image, and guided customer/owner content. Changes:

- JewelLink tour selector now uses its existing fictional demo composition.
- CountRetail uses illustrative Hawthorne location metrics; no store camera captures.
- Reporting uses a fictional dashboard.
- Guided workflows consistently use Emma Parker, Avery Brooks, and Downtown/Lakeside/Uptown/Westbridge locations.
- Five replaced raw integration captures are removed from the public deployment asset directory.
- Existing Linkd POS, CRM, inbox, inventory, repairs, bridal, opportunities, timepieces, and review previews already use authored demo records. Registered product/integration brands remain correctly named.
- The subsequent trailer privacy request supersedes the earlier approval of the unchanged trailer. The homepage now references versioned, blurred desktop and mobile encodes. Customer/staff names, retailer labels, and displayed contact/address details are covered in the CRM, inbox, repairs, POS customer picker, and closing profile shots. The source master in Downloads remains unchanged; branding, captions, timing, and the original audio track are preserved. The poster is generated from the sanitized video, and old public encodes are removed from the deployment source.

The USA badge is a shared component placed outside the top slider's individual panels, above its navigation. It is visible for all four slides on desktop and at 390px; the JewelHire badge also uses this component.

Validation: 32 rendered/API checks, scoped ESLint, whitespace check, source-name search, OCR of screenshot/demo/integration assets, desktop framing checks, and 390px overflow plus all-four-slide badge checks. OCR is a discovery aid; it is not proof that every video frame or archived unused asset is free of identifying text.

Trailer follow-up validation: full decoding of both 32-second encodes; original audio stream SHA-256 matches both outputs; OCR at quarter-second intervals (129 samples) found no matches for the discovered identity terms; inspected scene contact sheet and full-resolution repair frame. Both media paths and the poster are versioned to avoid reuse of the earlier cached assets. This is a visual anonymization pass, not an audio-content audit.

## Fictional-label trailer revision

The owner subsequently requested clean fictional labels instead of blur blocks. Version 5 starts from the selected original v3 master, retaining its authored demo customers (for example, Avery Collins, Jordan Hayes, Morgan Reed), example.com email addresses, and 555-01xx telephone numbers. Remaining real retailer/staff references are replaced with Hawthorne Jewelers, Downtown, Avery Brooks, and a fictional estimate address. Text overlays follow the moving interface with feature-based affine tracking, preserve dialog dimming, and avoid covering unrelated UI. This supersedes the blurred version 4 encodes and poster; the original download is preserved.

Version 5 validation: full 960-frame decode of both encodes; audio stream hash matches the original master; quarter-second OCR (129 samples) found zero matches for the original retailer/staff/address identifiers and 255 recognitions of the replacement store/staff/location labels; inspected reference and transition frames. Cloudflare Pages build, scoped ESLint, and 32 rendered/API tests passed.
