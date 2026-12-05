# AIH Rex Legal — Website Plan
 
*Compiled 4 December 2026 from the project discussion. Items marked **(idea)** were suggested but not decided.*
 
---
 
## 1. Client overview
 
| Item | Detail |
|---|---|
| **Name** | AIH REX LEGAL INTERNATIONAL ("AIH") |
| **Location** | Australia. The client brief refers to **NSW** professional obligations, so the firm is most likely based in New South Wales. *(To confirm.)* |
| **Scale / positioning** | Described by the developer as a "billion-dollar company". The website must feel world-class and must not look cheap. |
| **Practice areas** (from client brief) | Criminal (incl. Criminal & Traffic Law), Civil, Family, Immigration, Property, International Corporate & Commercial |
| **Target clients** | Individuals with personal legal matters (criminal, family, immigration, property) in Australia and abroad, plus Australian and international corporate clients. Ongoing corporate work could be on a monthly subscription. |
| **Client's request** | A full digital client-management platform that covers the whole client journey from first enquiry to closing the matter, not just Zoom/Teams consultations. |
| **Developer** | Building the site for the client with Claude Code (Claude Pro plan). |
 
---
 
## 2. Competitor analysis summary
 
The client brief named 5 Australian firms. Their public sites were reviewed in text and in desktop screenshots. Their logged-in client portals could not be viewed.
 
| Firm | Site | What they do well | Weaknesses |
|---|---|---|---|
| **Lawmax** (Perth, WA) | lawmax.com.au | Best intake form: 5-step progress bar, auto-saved progress, "Save & Email Me a Link", PEP / anti-money-laundering declaration, "takes about 10 minutes" estimate, separate forms per practice area, trust stats near the top (31+ years, 3,000+ matters, fixed fees) | Generic template look (stock skyscraper photo, default blue). No calendar booking (sends you to the contact page). Online payment not explained. |
| **Sprintlaw** | sprintlaw.com.au | Most polished of the five. Fixed fees stated early and repeated. Clear 4-step flow: free quote → accept online + e-sign → speak with lawyer → delivery (5–10 working days). Notification cards floating over the hero photo ("Document delivered"). Quote form with icon tiles. Vertical timeline. Membership with a dashboard preview. Free tools (legal health check, AI answers). | Too playful and startup-like for a premium firm. Case tracking not shown publicly. |
| **Lawpath** | lawpath.com.au | Navigation organised by client problems rather than services. Quiz for undecided users. 550+ automated documents. AI contract review in plain English. Compliance deadline reminders. Lawyer calls bookable in-platform. | Startup look (bright purple). Prices not shown. Some broken or duplicated links. |
| **LegalVision** | legalvision.com.au | Hero sections written for different client types. Strong trust signals (client logos, Trustpilot/Google ratings, awards). Monthly membership with unlimited legal help. Member portal for booking, requesting help and downloading documents. | Loud orange and uppercase headlines feel shouty. Busy page. |
| **Quick Laws** | quicklaws.com.au | Separate application page per service. Plain language. Fixed fees with "no surprises". Third-party payment (they never see card details). Live chat bubble. | Cheapest-looking of the five (Squarespace, stock photos, colours that don't match). Save/resume and document delivery not explained. |
 
**Gaps AIH will exploit:**
- None of the sites looks like a premium, billion-dollar firm. They look like startup software or templates.
- None covers the whole journey well. Case tracking, payments and document delivery are weak or missing on almost all of them.
- Prices and next steps are often unclear.
 
---
 
## 3. Website goals & positioning
 
**Positioning:** a premium, international firm with the most transparent, smooth and modern online client experience of any law firm.
 
**Goals (in priority order, as agreed):**
1. **User experience first.** A visitor never wonders where to go. Every step is obvious.
2. **Design second.** Best-in-class and pixel-perfect: colours, fonts, spacing.
3. **Features third.** Documents, payments and case tracking that look modern and feel smooth.
4. **Transparency.** The client always sees status, next step, timing and cost.
5. **Reliability.** Nothing breaks or loses data, even on a poor network.
6. **Differentiation.** Include features no current law-firm site offers (see §6).
 
**Combined model (from client brief):**
- **Lawmax** for the online application and intake.
- **Sprintlaw** for ongoing digital service and the portal.
- **LegalVision** for consultation, engagement and membership.
 
---
 
## 4. Sitemap
 
| Page | Purpose | Key sections |
|---|---|---|
| **Home** | Send each visitor to the right place immediately | One question, "What do you need help with?", with a plain-language input plus clickable problem tiles. Three doors: *Start a new matter* · *I'm an existing client* · *Urgent help now*. Trust signals (stats, client logos, reviews, awards). How it works (steps). Practice areas. Final call to action. |
| **Practice area pages** (Criminal & Traffic, Civil, Family, Immigration, Property, International Corporate & Commercial) | Explain one service and start the application | Identical template on every page: who it's for → what we do → price or price range → how long it takes → documents you'll need → "Start" button |
| **How it works** | Show the full 5-stage client journey | Application → Engagement → Matter management → Final consultation → Completion |
| **Pricing / Fees** | Cost transparency | Fixed fees or ranges per service. Membership plans *(idea)*. |
| **About / Team** | Credibility | Real photos of the lawyers and offices (no stock photos). Experience. Awards. |
| **Apply (intake)** | Smart application per practice area | See §5 |
| **Book a consultation** | Calendar booking | Calendar picker shown in the client's time zone |
| **Client portal (login)** | Existing clients | See §6 |
| **Urgent help** *(idea)* | Emergencies such as an arrest | 24/7 one-click contact |
| **Contact** | General enquiries | Phone, SMS, email, chat |
| **Legal pages** | Compliance | Privacy policy (a dedicated page, unlike Lawmax), terms |
 
**Navigation rules:**
- At most 5 menu items.
- One main button per page. If there is a second, it is clearly secondary.
- Navigation is organised around client problems (Lawpath style).
 
---
 
## 5. "How to apply" flow
 
1. **Choose your issue.** Pick a practice area or describe the problem in plain words. Undecided users can take a short quiz *(idea)*.
2. **Smart questionnaire.** A separate form for each practice area, never one generic contact form.
   - Questions change based on earlier answers.
   - A progress bar shows the steps (e.g. Your details → Other party → Legal matter → Matter details → Review & submit).
   - A time estimate is shown up front.
   - Every answer auto-saves, and the client can resume on any device via an emailed link.
   - Drafts are saved offline too *(idea)*.
3. **Basic case information and documents.** The required-documents checklist is generated from the answers *(idea)*.
4. **Book the initial consultation.** Video or phone, in a calendar shown in the client's time zone.
5. **Engagement.**
   - Conflict-of-interest check
   - Identity verification (video ID *(idea)*)
   - PEP / AML declaration
   - Costs disclosure and quote
   - Costs agreement e-signed online
   - Payment arranged
6. **Portal access.** The matter moves into the client portal (§6).
 
**Full journey:**
 
| Stage | What happens |
|---|---|
| 01 Application | Initial application and consultation (steps 1–4 above) |
| 02 Engagement | Step 5 above |
| 03 Matter management | Upload evidence, receive advice, secure messaging, track progress |
| 04 Final consultation | Book it, review outcomes, approve final documents, receive final advice |
| 05 Completion | Download final documents, final invoice, outstanding payments, file closure confirmation, feedback |
 
---
 
## 6. Client portal features
 
**Confirmed core features (from client brief):**
- Client login with two-factor authentication
- Document upload: evidence and requested files
- Online payment, receipts and invoices
- Case/matter tracking
- Book consultations (initial, existing matter, final)
- Secure messaging with the solicitor
- Download final documents
- E-signatures
 
**Portal layout:**
- The portal opens on a **"Your next step"** card, e.g. "Upload your passport (2 min)".
- Below it: case timeline, document checklist, payments, messages.
- Everything is at most one click away.
- Statuses are written in plain language, e.g. "Your lawyer Sarah is reviewing your documents. Usually takes 2 days."
 
**Differentiating features:**
 
| Feature | Description |
|---|---|
| Parcel-style case tracker *(idea)* | Each stage shows its date, the responsible lawyer, and the expected time to the next step |
| Live fee meter *(idea)* | Shows the budget, the amount spent so far and upcoming costs, so there are no surprise bills |
| Auto document checklist *(idea)* | Built from the client's intake answers, with an upload button and tick for each item |
| Upload quality check *(idea)* | Catches blurry, cropped or wrong documents at the moment of upload |
| AI plain-language explanations *(idea)* | Summarises documents and letters in the client's language. The final advice always comes from a lawyer. |
| Multi-language and time zones *(idea)* | For international clients, e.g. Bangla, Hindi, Arabic, Chinese |
| Shared access *(idea)* | Limited access for family members, sponsors or accountants (useful in immigration and family matters) |
| Urgent help button *(idea)* | 24/7 contact for criminal emergencies |
| WhatsApp / SMS / email updates *(idea)* | Status changes sent through the client's preferred channel |
| Video ID verification *(idea)* | Remote identity checks, important for international clients |
| Calendar sync *(idea)* | Court dates and deadlines added to Google or Apple Calendar |
| Membership / subscription *(idea)* | Ongoing corporate legal service for a monthly fee (LegalVision model) |
 
---
 
## 7. Design direction
 
**Mood:** calm, expensive and confident. Premium comes from restraint, not decoration. All of the styles below are *(idea)* until the client approves them.
 
**Do not look like** the 5 competitor sites, which read as startup software or templates.
 
**Reference sites:** private banks, top global law firms, Apple, Stripe, Linear.
 
| Element | Direction |
|---|---|
| **Colours** | One deep primary (ink navy or near-black). Warm ivory background instead of pure white. One restrained accent (muted brass or gold) used only on each page's main action. No gradients. No bright purple, teal or orange. |
| **Fonts** | Two families only. Headings in an elegant serif (paid: Tiempos Headline or GT Sectra; free: Newsreader or Instrument Serif). Body in a clean sans-serif (Inter or Geist). |
| **Imagery** | Real photos of the lawyers and offices, or none at all, relying on typography and product screenshots instead. No stock skyscrapers, handshakes or couples at laptops. |
| **Layout** | Strict 8px spacing grid. Generous whitespace. Few elements per screen. |
| **Motion** | Slow and subtle: fade-ins, and a case timeline that fills in smoothly. Nothing that bounces. |
| **Consistency** | Build a **design system first**: tokens for colour, type, spacing, buttons and form fields. This is what keeps the site pixel-perfect. |
| **Mobile** | Mobile-first. Clients will photograph and upload documents from their phones. |
 
**Elements worth borrowing:**
- Sprintlaw's floating status cards and icon-tile quote form (in a more restrained style)
- LegalVision's trust signals
- Lawmax's intake progress bar
 
---
 
## 8. Content & language
 
- **Primary language:** English (Australian firm).
- **Other languages:** Bangla, Hindi, Arabic, Chinese and others for international clients *(idea)*. Not decided.
- **Tone:**
  - Plain language, no legal jargon
  - Reassuring and professional, never shouty (no uppercase slogans)
  - Every status and step explains what happens next and how long it takes
- **Content rules:**
  - Show prices or ranges before the client starts
  - Give a time estimate for every form
  - Keep the same page template for every practice area
 
---
 
## 9. Tech / hosting
 
**Reliability** (aim: no lost work, even on a bad network):
- Resumable, chunked uploads that continue where they stopped (e.g. the tus protocol) *(idea)*
- Auto-save, plus offline drafts that sync when the connection returns *(idea)*
- Progressive Web App (PWA) for app-like speed on weak networks *(idea)*
- CDN, with hosting and data kept in Australia *(idea)*
 
**Payments:**
- A trusted processor such as Stripe *(idea)*
- Protection against double charges
- Instant receipts
- The firm never handles card details
 
**Security:**
- Encryption
- Two-factor authentication
- Access logs showing who viewed each file
 
**Ready-made integrations** (from client brief, rather than building everything from scratch):
 
| Tool | Purpose |
|---|---|
| Clio Grow | Intake, forms and scheduling |
| Clio for Clients | Client portal |
| LEAP | Practice management and trust accounting |
| LawConnect | Client communication and document sharing |
| Actionstep | Workflow automation |
| Microsoft Bookings | Consultation scheduling |
| InfoTrack | Identity verification |
| DocuSign | E-signatures |
 
**Build approach:**
- Phase 1: landing page, smart application forms, booking and payment.
- Phase 2: portal, case tracking and document upload.
- Phase 3: AI and the differentiating features.
- *(All phases are ideas until scope is agreed.)*
 
**Developer workflow:**
- Build with Claude Code.
- Use a Claude.ai Project as the project "director": it holds the full project info and a progress log, and is used to brainstorm and to generate prompts for Claude Code.
 
---
 
## 10. Open questions / undecided items
 
1. **Scope of version 1:** a brochure site with forms, or the full portal? This needs written agreement with the client.
2. **Build vs integrate:** does the firm already use Clio, LEAP or another practice-management system? Which parts of the portal come from ready-made tools?
3. **Office location(s):** is NSW confirmed? Are there other offices?
4. **Final list of practice areas** and the services within each.
5. **Pricing:** fixed fees and/or ranges per service? Will there be membership or subscription plans?
6. **Languages:** English only at launch, or multilingual (including Bangla)?
7. **Brand assets:** does AIH have a logo, colours or brand guidelines, or does the design start fresh?
8. **Photography:** will the firm provide real photos of its lawyers and offices?
9. **Compliance** (the client must confirm): NSW professional obligations, confidentiality, costs disclosure, trust accounting, cybersecurity, the Australian Privacy Act, AML/CTF, and data residency.
10. **AI features:** how far AI explanations may go without counting as legal advice.
11. **Payment provider:** Stripe, or the firm's existing provider?
12. **Hosting provider** and budget.
13. **Which differentiating features (§6) are in scope**, and in which phase.
14. **Next step:** design mockups of the homepage and the portal's main screen for the client to review before coding.
 