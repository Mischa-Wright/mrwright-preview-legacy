# mrwright-preview-legacy — Private Wealth Website Preview

Design preview for **Mischa Wright Insurance Agency** (Mr Wright Insures / Trusted LTC), built in the **Private Wealth** direction: full-bleed Tahoe & Sierra photography, warm ivory and deep pine surfaces, high-contrast serif typography (`Cormorant Garamond` + `Inter`), and restrained brass accents.

## Preview Safeguards (Flip Before Launch)
- Every HTML page includes `<meta name="robots" content="noindex,nofollow">`. Remove before going live on a production domain.
- `robots.txt` is set to `Disallow: /`. Update before launch.
- Forms run in preview mode and do not submit anywhere. Connect to FormSubmit or another approved endpoint at launch.
- Client Portal (`portal.html`) is a clearly labeled placeholder with no login or file upload fields.

## Image Licensing
See `LICENSES.md` for full documentation of all photography used in this preview.

## Preview-only color switcher (remove at launch)
A small **Preview: color** control sits in the bottom-right corner so Mischa can compare four palettes on the same layout:
- A Pine & Brass (default): ?palette=a
- B Tahoe Blue & Sand: ?palette=b
- C Sage & Cream: ?palette=c
- D Slate & Terracotta: ?palette=d

The choice is stored in localStorage (mrw-palette) and can be shared with ?palette=a, ?palette=b, ?palette=c or ?palette=d. This control is preview-only and must be removed before launch.
