# Auren Dental Studio: MuleRun Build Prompt (v3)

## How to use (saves credits)
1. Start **one** MuleRun session and keep every step in it.
2. Paste **Step 1**. Check the home page on your phone before continuing.
3. Paste **Step 2**, then **Step 3**.
4. Use a **fix prompt** only for a problem you can actually see. Put several fixes in one message.
5. Never ask to "rebuild" or "improve everything". Name the page, section and problem.
6. Check your credit balance before each step. Publish only after Step 3.

---

## STEP 1: Foundation, images and Home page (copy all)

Build a premium website for **Auren Dental Studio**, a dental clinic in Jaipur. Work in stages. In this stage build only the shared design, images and Home page. Do not ask follow-up questions; use these details exactly.

### Efficiency rules
- Static site: HTML, one CSS file, vanilla JavaScript, one data file `data.js`. No framework, backend, database, 3D library or paid API.
- One `index.html` with hash routes (`#/about`) so page refresh works after publishing. JavaScript sets a unique title and shows one H1 for each view.
- Keep clinic details, treatments, fees and FAQ in `data.js`; every page reads from it.
- Shared header, footer and components written once and reused.
- Generate each image only once, then reuse it. Never regenerate an approved image.
- Do not write extra documentation, variations or alternative designs. Reply with the preview and a short list of what is done.

### Language and honesty
- All visible text in clear professional English. No Hindi or Hinglish.
- Never show the words "sample", "demo", "placeholder" or "lorem ipsum".
- Do not invent reviews, ratings, patient numbers, awards, years of experience, doctor names, degrees, registration numbers or street address.
- Footer, small but readable, on every page: **"Concept design. Auren is not an operating clinic. Imagery is AI-generated."**
- Add `noindex, nofollow`.

### Clinic details
- Name: Auren Dental Studio
- Tagline: Where every smile is understood. (Show it under the footer logo, in the booking banner and in the Home page title.)
- Location: Jaipur, Rajasthan
- Phone: +91 92509 17041 (`tel:+919250917041`)
- WhatsApp: `https://wa.me/919250917041` with encoded text "Hello, I would like to ask about an appointment at Auren Dental Studio."
- Hours: Monday to Saturday, 10:00 AM to 8:00 PM. Sunday by appointment.

### Design system
| Use | Colour |
|---|---|
| Headings, dark sections, primary buttons | Midnight Pine `#0F2A2E` |
| Page background | Porcelain `#F8F6F2` |
| Cards | White `#FFFFFF` |
| Soft sections | Sage Mist `#E3ECE8` |
| Decorative lines and icons only | Champagne `#B89B6A` |
| Small gold-toned text on light backgrounds | Bronze `#725A32` |
| Body text | Ink `#1C2526` |

- Fonts: Cormorant Garamond (headings, weight 600), Inter (body, 16–18px)
- Desktop H1 64–72px, mobile H1 40–44px
- Spacing scale in multiples of 8; sections 112px desktop, 64px mobile; content width 1200px
- Radius: cards 16px, buttons pill; one soft shadow style; thin 1px dividers
- Thin line icons in one style
- Logo: inline SVG, a fine single-line tooth form with a small spark, beside "AUREN" and "Dental Studio"
- The look is quiet luxury: large photography, whitespace, few colours. No neon, heavy gradients, glowing blobs or crowded cards.

### Images (photorealistic editorial photography)
Add this to every image prompt: *"Candid editorial photograph for a premium dental clinic, full-frame camera, natural window light from one side, soft realistic shadows, true skin pores and fine hair detail, natural tooth shade, relaxed unposed expressions, true-to-life colours, warm porcelain walls with deep green accents, uncluttered background. No text, letters, signs, screens facing the camera, logos or watermarks. No plastic or airbrushed skin, glowing teeth, extra or fused fingers, duplicated faces, bent or floating objects, impossible equipment or 3D render look."*

| File | Final size | Scene |
|---|---|---|
| hero.webp | 2400×1600 | 50mm, eye level. Indian woman dentist, early 30s, deep green scrubs, seated beside an adult Indian patient who sits upright in a dental chair; they talk and smile naturally, no mask, no tools, hands resting. Both people in the right half, heads fully inside the frame; plain softly lit wall fills the left side |
| hero-mobile.webp | 1080×1350 | Do not generate. Crop hero.webp around both people, faces in the upper half |
| reception.webp | 1600×1000 | 28mm, straight vertical lines. Empty reception, curved honed-stone desk, warm concealed light, one olive plant, two chairs |
| treatment-room.webp | 1600×1000 | 35mm. Empty treatment room with exactly one modern dental chair, one overhead lamp, closed cabinets, large frosted window, clear floor |
| lounge.webp | 1200×900 | 35mm. Empty waiting lounge, two linen armchairs, round side table, arched wall niche with a ceramic vase |
| hygiene.webp | 1200×900 | 85mm close-up. One dental mirror and one probe laid parallel on a folded deep green cloth on a clean steel tray, soft background |
| consultation.webp | 1200×900 | 50mm. Dentist and adult patient seated across a small table, looking at a tablet seen from behind; hands mostly relaxed on the table |
| family.webp | 1200×900 | 50mm. Indian parent and child of about eight seated together, chatting with a smiling dentist at child's eye level in a bright consultation room; no instruments |
| dentist-1.webp | 900×1125 | 85mm head-and-shoulders portrait. Indian woman, early 30s, deep green scrubs, gentle closed-lip smile, plain warm-grey backdrop |
| dentist-2.webp | 900×1125 | Same framing, backdrop and light. Indian man, late 30s, ivory clinical coat, short neat hair |
| dentist-3.webp | 900×1125 | Same framing, backdrop and light. Indian woman, mid 40s, thin-frame glasses, deep green scrubs |

- hero.webp, reception.webp and treatment-room.webp should look like one clinic: same wall colour, pale oak wood and brushed metal.
- The three portraits must be clearly different people. Generate dentist-1 before hero.webp and use it as the reference for the hero dentist if the tool supports it.
- Inspect each image at full size: eyes, teeth, hands, chair, lamp and straight lines. Regenerate a faulty image once. If it still fails, use a simpler crop without the faulty part and tell me.
- Generate at the nearest supported ratio, then crop and resize. Export WebP: hero under 300KB, others under 180KB.

### Header
- Logo; Home, About, Treatments, Dentists, Fees, Gallery, Patient Info, Contact; "Book Appointment" button
- Transparent over hero with readable contrast, solid porcelain after scrolling
- Full-screen mobile menu that closes on link tap
- Switch to the mobile menu below 1100px
- Below 768px add a fixed bottom bar: Call, WhatsApp, Book. Add page padding so it covers nothing; hide it on the booking view and while the menu is open

### Home hero
- Full-width photograph, 90vh desktop, with a soft porcelain gradient on the left for text contrast
- Mobile: image on top, text below; buttons visible without long scrolling
- Eyebrow: "Dental care in Jaipur"
- H1: "Thoughtful dentistry for confident smiles"
- Text: "Clear explanations, carefully planned treatment and a calm setting for you and your family."
- Buttons: "Book Appointment" and "WhatsApp Us"
- Strip below: Opening hours | Call the clinic | Request a visit
- Motion: one slow image zoom (1.05 to 1) and gentle text fade

### Home sections, in order
1. Six treatment cards: Check-up and Consultation, Cleaning and Polishing, Root Canal Treatment, Dental Implant, Braces and Clear Aligners, Children's Dental Visit
2. "Care designed around you": split image and four points: Clear explanations, Written treatment plan, Comfort-focused care, Fees discussed before treatment
3. Your visit in four steps: Request, Consult, Plan, Treat and follow up
4. Heading "Our areas of care" with three portraits: General and Restorative Dentistry (dentist-3), Orthodontics (dentist-2), Children and Preventive Dentistry (dentist-1). Show these titles, not names
5. "Our patient promise": Listen first; Explain your options; Agree the plan and fee; Support your recovery
6. Indicative fees, linking to Fees: Check-up and Consultation ₹300; Cleaning and Polishing ₹1,000; Root Canal Treatment from ₹3,500; Dental Implant from ₹25,000 (crown extra); Braces from ₹25,000; Clear Aligners from ₹35,000; Children's Dental Visit from ₹500
7. Common questions:
   - How do I book? Use the booking page, WhatsApp or phone.
   - Is my time confirmed immediately? No. It is confirmed after the clinic replies.
   - What will treatment cost? Indicative fees are listed. The final fee is discussed after examination.
   - What if I am nervous? Tell us before you begin; we can explain each step and pause when needed.
8. Booking banner, then footer with quick links, treatments, hours, contact and policy links

### Motion
Fade-and-rise on scroll (once), soft image hover zoom, button hover. Nothing else. Respect reduced-motion settings; content must stay visible if JavaScript animation fails.

Links to pages that come in Step 2 may open a simple "Loading soon" view for now. The "Braces and Clear Aligners" card opens the Orthodontic filter on Treatments.

Finish Step 1 and stop.

---

## STEP 2: Remaining pages (copy all)

Keep the same design, files, header, footer, rules and images. Do not change the look or wording of the approved Home page. Add the treatment data and all FAQ answers below to `data.js`. Add these pages.

1. **About:** clinic approach, values (clarity, comfort, hygiene, respect), reception and treatment-room images, hygiene routine: clean surfaces between patients, sterilise reusable instruments, use new single-use items, wear protective equipment
2. **Treatments:** filters All, General, Restorative, Cosmetic, Orthodontic, Children; checklist "Add to appointment" that carries into booking
3. **Treatment detail:** one template driven by `data.js` for all 13 items: overview, may help if, steps, aftercare, fee, "Book" button. Add: "Suitability, steps and fees are confirmed after examination."
4. **Dentists:** the same three areas of care and portraits, treatments in each area, booking button
5. **Fees:** searchable table titled "Indicative fees" with note "Final fees depend on examination, materials and complexity. You will be told the fee before treatment begins."
6. **Gallery:** clinic spaces and care moments with lightbox. No before/after results
7. **Patient Info:** first visit, what to bring (ID, current medicines, past dental records), health conditions and allergies to mention, aftercare, cancellations (please inform the clinic as early as possible), dental emergencies, full FAQ accordion
8. **Book Appointment:** 4 steps: treatments (or "Not sure, need advice"), preferred date and time, details (name, 10-digit Indian mobile, optional note), review
   - Dates from today to 60 days ahead, using India time
   - Monday to Saturday: 30-minute slots from 10:00 AM to 7:30 PM; today shows only future slots, and if none remain, ask for another date
   - Sunday: no slots; show and send "By appointment, time to be confirmed", and allow the visitor to continue
   - "Not sure, need advice" clears other treatments, and selecting a treatment clears it
   - A "Book" button preselects that treatment
   - Mobile number: 10 digits starting 6, 7, 8 or 9
   - Inline errors, back button keeps entries
   - Final button "Send request on WhatsApp" opens `https://wa.me/919250917041` with the encoded name, mobile, treatments, date, time and note
   - Then show on screen: "Your request is ready in WhatsApp. Press send. Your appointment is confirmed only after the clinic replies."
   - Do not store form data
9. **Contact:** call, WhatsApp, hours, "Jaipur, Rajasthan", booking link, short form (name and question, both required) that opens WhatsApp. No map pin
10. **Privacy and Terms:** plain English: form details are placed in a WhatsApp message that the visitor chooses to send; the site does not save them; WhatsApp's own policy applies; fonts load from an outside provider; fees are indicative; appointments are confirmed only after a reply; website information is not medical advice. Do not add analytics, cookies or tracking
11. **Page not found** view

Remove every "Loading soon" view.

### Treatment data (use exactly)
| Treatment | Group | Fee | Overview | May help if | Steps | Aftercare |
|---|---|---|---|---|---|---|
| Check-up and Consultation | General | ₹300 | Examination and advice | You want a routine check or have a concern | Discuss, examine, plan | Follow the advice and review dates |
| Cleaning and Polishing | General | ₹1,000 | Removes plaque, tartar and surface stains | Gums bleed or deposits have built up | Examine, scale, polish | Brush twice daily, clean between teeth |
| Tooth-coloured Filling | Restorative | from ₹800 | Repairs a damaged area of a tooth | You have a cavity or small chip | Prepare, fill, shape | Wait if numb before chewing; report high bite |
| Root Canal Treatment | Restorative | from ₹3,500 | Treats infected tissue inside a tooth | Deep decay, lasting pain or infection | Assess, clean canals, seal | Avoid hard chewing until restored |
| Crown | Restorative | from ₹4,000 | Covers and protects a weak tooth | A tooth is broken or heavily filled | Prepare, record shape, fit | Clean carefully around edges |
| Three-unit Bridge | Restorative | from ₹12,000 | Replaces one missing tooth using neighbours | There is a gap with suitable support teeth | Prepare, record shape, fit | Clean under the bridge daily |
| Dental Implant (crown extra) | Restorative | from ₹25,000 | Implant placed in bone to support a tooth | A tooth is missing and health and bone allow | Assess, place, heal, restore | Follow surgical advice and reviews |
| Tooth Extraction | General | from ₹700 | Removes a tooth that cannot be kept | Severe damage, infection or crowding | Assess, numb, remove | Bite on gauze as instructed; do not rinse for 24 hours; avoid smoking and straws while healing; contact the clinic if bleeding or pain continues |
| Teeth Whitening | Cosmetic | from ₹5,000 | Lightens natural tooth shade | Teeth are stained and gums are healthy | Assess, protect gums, whiten | Limit staining food and drink |
| Veneer (per tooth) | Cosmetic | from ₹6,000 | Thin cover for the front of a tooth | Chips, shape or colour concerns | Plan, prepare, fit | Avoid biting hard objects |
| Braces | Orthodontic | from ₹25,000 | Gradually moves teeth | Teeth are crowded or the bite is uneven | Assess, fit, adjust, retain | Clean around brackets; wear retainer |
| Clear Aligners | Orthodontic | from ₹35,000 | Removable trays that move teeth | Your case is suitable and you can wear them as advised | Assess, plan, wear, retain | Remove to eat or drink anything except water; clean teeth and trays |
| Children's Dental Visit | Children | from ₹500 | Gentle check and prevention advice | Your child needs a routine visit or has a concern | Welcome, examine, advise | Supervise brushing |

### FAQ answers (use exactly)
- How do I book? Use the booking page, WhatsApp or phone.
- Is my time confirmed immediately? No. It is confirmed after the clinic replies.
- What will treatment cost? Indicative fees are listed. The final fee is discussed after examination.
- Will treatment hurt? Comfort options depend on the treatment. Tell the dentist about any worry.
- When should a child first visit? By the first birthday or within six months of the first tooth.
- How often should I have a check-up? Your dentist will suggest an interval based on your oral health.
- What if I am nervous? Tell us before you begin; we can explain each step and pause when needed.
- What should I do in an emergency? Call the clinic. For breathing or swallowing difficulty, spreading swelling, heavy bleeding that will not stop, or serious facial injury, go to a hospital emergency department immediately.
- What if a tooth is knocked out? See a dentist immediately. Hold an adult tooth by the crown, not the root; rinse gently in milk or saline if dirty, and carry it in milk or saliva. Do not push a baby tooth back in.

Finish Step 2 and stop.

---

## STEP 3: Quality check (copy all)

Test the whole site and fix only real faults. Do not redesign or regenerate good images. Check:
- 360, 390, 768, 1024 and 1440px: no sideways scroll, overlap, cut faces or hidden text
- Mobile bottom bar (Call, WhatsApp, Book) does not cover content or booking buttons
- Every menu item, button, filter, accordion, lightbox, call and WhatsApp link works
- Selected treatments, date, time and details appear correctly in the WhatsApp message
- Fees match on cards, detail pages and Fees page
- The words "sample", "demo", "placeholder" and "lorem" appear nowhere in visible text, titles, alt text or messages
- Footer concept line is on every page
- Readable contrast, keyboard focus, alt text, 44px tap targets, one H1 and a unique title per page
- Images load fast and have set dimensions; lazy load all except the hero; target Lighthouse 90+ on mobile
- Refreshing any page works after publishing
- Name and tagline are spelled exactly: Auren Dental Studio, "Where every smile is understood."
- Images show no distorted faces, hands, equipment or unreadable lettering

Report each check as Pass or Fail with what you fixed. Say clearly if you could not test something. Then publish and give the link.

---

## Fix prompts (use only when needed)
- **Hero:** "Change only the Home hero. Keep faces clear, text readable and both buttons visible at 390px."
- **Image:** "Replace only [file name]. Problem: [describe]. Keep size, lighting and style. Update nothing else."
- **Mobile:** "Fix only [page, section] at [width]. Problem: [describe]."
- **Booking:** "Fix only booking step [number]. Expected: [result]. Actual: [result]."
- **Consistency:** "Match [section] to the spacing, type and buttons used on Home. Change nothing else."
