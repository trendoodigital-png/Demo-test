==============================================================
COLESTZEN LANDING WEBSITE TEMPLATE  –  README
==============================================================
Open index.html in any browser. No build step, no server needed.

--------------------------------------------------------------
0. BUILD THE ZIP (product-website.zip)
--------------------------------------------------------------
macOS  Linux (inside the project folder)
  zip -r product-website.zip index.html privacy-policy.html terms-of-use.html 
      disclaimer.html contact.html shipping-returns.html assets README.txt
Windows PowerShell
  Compress-Archive -Path index.html,privacy-policy.html,terms-of-use.html,disclaimer.html,contact.html,shipping-returns.html,assets,README.txt -DestinationPath product-website.zip

--------------------------------------------------------------
1. CHANGE PRODUCT NAME  TEXT
--------------------------------------------------------------
Edit the CONFIG block at the top of assetsjsscript.js
PRODUCT_NAME, PRODUCT_TAGLINE, PRODUCT_DESCRIPTION, PRODUCT_URL, etc.
Elements marked data-cfg=... update automatically.
Also search-and-replace Colestzen and example.com in the HTML head
tags and the JSON-LD block of index.html (static for SEOAI crawlers).

--------------------------------------------------------------
2. CHANGE PRODUCT IMAGES
--------------------------------------------------------------
Put WebP files into assetsimages with these exact names and sizes
  product-main.webp   960x1024  your REAL product photo (transparent bg)
  product-hero.webp   1200x1200 hero scene
  product-bottle.webp 800x800   single bottle
  product-pack.webp   1200x800  multi-bottle bundle
  ingredient-1..5.webp 600x600  (displayed 1610, centre-cropped)
  lifestyle-1..3.webp 800x1000
  testimonial-1..3.webp 96x96   (only if you add real testimonials)
Until a file exists, the site falls back to product-main.webp, or to a
neutral placeholder. Nothing breaks.

Convert your uploaded PNGJPG
  cwebp -q 82 product.png -o assetsimagesproduct-main.webp
  (or python -c from PIL import Image; Image.open('product.png').save('assetsimagesproduct-main.webp','WEBP',quality=82))
Keep each file under ~150 KB where possible.

--------------------------------------------------------------
3. CHANGE COLORS
--------------------------------------------------------------
Edit PRIMARY_COLOR  PRIMARY_DARK_COLOR  SECONDARY_COLOR  ACCENT_COLOR in
CONFIG, and the root variables at the top of assetscssstyle.css.
Current palette is derived from the Colestzen label
  teal #2B7A74, dark teal #174844, mint #DCEFEC, aqua #6FB8AF, whitegray.
Update meta name=theme-color and the hex pattern colour (%232B7A74) in
style.css --hex if you change the primary colour.

--------------------------------------------------------------
4. CHANGE PRICES
--------------------------------------------------------------
CONFIG PRICE_2_BOTTLES, PRICE_3_BOTTLES, PRICE_6_BOTTLES = PRICE PER BOTTLE
(number, e.g. 59). Totals and savings are calculated automatically; savings are
shown only when a bigger pack is genuinely cheaper per bottle than the
2-bottle price. null shows $XX.
Also set DAYS_PER_BOTTLE after checking the label's serving size.
POPULAR_PACKAGE  POPULAR_LABEL only use Most Popular if it is true.

--------------------------------------------------------------
5. CHANGE BUY_URL  AFFILIATE LINKS
--------------------------------------------------------------
CONFIG BUY_URL = 'httpsyour-link'. Every [data-buy] button (hero, benefits,
ingredients, pricing, guarantee, final CTA, sticky mobile bar) is updated and
gets rel=nofollow sponsored noopener. Keep the Affiliate Disclosure.

--------------------------------------------------------------
6. TESTIMONIALS
--------------------------------------------------------------
CONFIG.TESTIMONIALS = [{ name'Jane D.', location'Austin, TX', rating5,
  text'...', verifiedtrue, image'assetsimagestestimonial-1.webp' }];
Only add real testimonials with permission. verifiedtrue only if verified.
Empty array shows Customer feedback can be added here.
RATING  REVIEW_COUNT show only if real, supplied numbers.

--------------------------------------------------------------
7. INGREDIENTS
--------------------------------------------------------------
CONFIG.INGREDIENTS copy from the product's Supplement Facts panel.
Never add doses, studies or citations you can't document. Use research
only for a real URL.

--------------------------------------------------------------
8. LEGAL INFORMATION
--------------------------------------------------------------
Edit COMPANY_NAME, COMPANY_ADDRESS, SUPPORT_EMAIL, SUPPORT_PHONE,
LAST_UPDATED in CONFIG. Fill every [placeholder] in shipping-returns.html and
the governing-law line in terms-of-use.html. HAVE ALL LEGAL PAGES REVIEWED BY A
QUALIFIED LAWYER. They don't claim GDPRCCPA compliance.
Set GUARANTEE_DAYS only to the real guarantee period.

--------------------------------------------------------------
9. DEPLOY
--------------------------------------------------------------
Upload the folder contents to Netlify (drag & drop), Cloudflare Pages, GitHub
Pages, Vercel (static) or any web host. Then replace httpswww.example.com
everywhere (canonical, ogurl, ogimage, JSON-LD) with your real domain, and add
sitemap.xml  robots.txt if desired.

--------------------------------------------------------------
10. ANALYTICS
--------------------------------------------------------------
Paste your analytics snippet (e.g. GA4 gtag) before head. If you serve
visitors in regions that require consent, add a consent banner and update the
Privacy Policy.

--------------------------------------------------------------
11. CONTACT FORM
--------------------------------------------------------------
contact.html has no backend. Options Formspree  Netlify Forms  Getform.
Remove the submit handler in script.js (Contact form block), then set
form action=httpsformspree.iofXXXX method=POST (or add the
data-netlify=true attribute). Never put secrets in front-end code.

--------------------------------------------------------------
12. GENERATE AI IMAGES (SECURELY)
--------------------------------------------------------------
Generate images offline in your AI tool (Midjourney, Firefly, DALL·E, Imagen,
etc.) with your real product photo as the reference, convert to WebP, and
upload the files. NEVER put an image-API key into this static site.
Important do not let the AI redraw the label text. Composite your real
product photo (product-main.webp) over a generated background if needed.

--------------------------------------------------------------
13. AI IMAGE PROMPTS (palette from Colestzen teal #2B7A74, white, soft gray,
    mint, pale honeycomb pattern; white round bottle with white ribbed cap)
--------------------------------------------------------------
GLOBAL SUFFIX (add to every prompt)
  Match the exact packaging of the reference image. Do not alter the label.
   No invented text, no extra logos, no watermarks. Photorealistic.

HERO (product-hero.webp, 11)
  Premium commercial product photography of two white supplement bottles with
  teal label bands, matching the exact packaging of the reference image, on an
  elegant pale-mint stone pedestal, soft studio lighting, realistic shadows,
  high-end supplement advertising photography, clean composition, generous
  negative space, teal and soft aqua colour palette derived from the packaging,
  subtle honeycomb pattern in the background, no fake label text, no extra logos.

PRODUCT BOTTLE (product-bottle.webp, 11)
  Single white supplement bottle with teal label, isolated on a seamless
  off-white to pale-mint gradient, soft studio light, gentle contact shadow,
  centred, sharp focus, packaging exactly as in the reference.

PRODUCT + INGREDIENTS SCENE
  The reference bottle on a light wooden kitchen counter surrounded by fresh
  [ADD REAL INGREDIENTS FROM THE LABEL], soft window light, premium editorial
  wellness photography, teal accents, no text.

LIFESTYLE 1 (lifestyle-1.webp, 45)
  Photorealistic lifestyle scene of an adult in their 50s enjoying a calm
  morning routine with breakfast and a glass of water at a sunlit kitchen
  table, the reference bottle subtly in the background, authentic lighting,
  premium wellness advertising photography, teal-and-white palette, no medical
  claims, no fake text.

LIFESTYLE 2 (lifestyle-2.webp, 45)
  Editorial overhead of a heart-conscious meal vegetables, whole grains,
  olive oil on a light table, teal ceramic accents, soft natural light.

LIFESTYLE 3 (lifestyle-3.webp, 45)
  A couple in their 50s–60s walking outdoors on a sunny day, relaxed and
  natural, no exaggerated transformation imagery.

INGREDIENT (ingredient-N.webp, 11, repeat per REAL ingredient)
  Premium editorial ingredient photography featuring [INGREDIENT], natural
  realistic appearance, soft studio lighting, sophisticated wellness brand
  aesthetic, pale mintteal background harmonized with the product packaging.

BUNDLE (product-pack.webp, 32)
  Photorealistic commercial product photography showing 3 bottles (also make
  2- and 6-bottle versions) of the exact product packaging in a staggered
  arrangement on a clean pale-mint studio surface, realistic shadows, packaging
  remains accurate, no altered label text.

GUARANTEE BACKGROUND (optional)
  Abstract deep-teal gradient with faint hexagon outlines, subtle light
  bloom, no text.

SOCIAL-PROOF  LIFESTYLE (testimonials only if real)
  Do NOT generate fake customer portraits. Use real photos supplied with
  permission, or leave the avatar out.

--------------------------------------------------------------
14. PRE-LAUNCH CHECKLIST
--------------------------------------------------------------
[ ] Real BUY_URL      [ ] Real prices      [ ] Real ingredients
[ ] Guarantee days    [ ] Company details  [ ] Domain in canonicalOGJSON-LD
[ ] Images added      [ ] Legal reviewed   [ ] Remove any claim you can't back up
[ ] Test at 32037539043076810241440 px, and keyboard navigation
[ ] Validate JSON-LD (search.google.comtestrich-results)