# Unravel — App Architecture

> Ground-floor reference for every page in the platform. Read this before building any screen so components, layout, and flows match the live product exactly.
>
> Reference screenshots were used to build this document and have been removed from the repo. The architecture below is the authoritative record.

---

## Platform Fundamentals

### No Login System
Unravel has no user accounts or passwords. Users arrive from their bank or credit card partner app (Emirates NBD, Tawuniya, Amex, UOB, etc.) already authenticated at that level. The platform is a white-labeled travel experience embedded in the partner's ecosystem.

- **Bookings** are retrieved by email verification code — no password ever
- **Personalisation** comes from the partner context, not a profile
- No "Sign in / Sign up" anywhere in the UI
- No persistent user state between sessions beyond booking email

### White-Label Model
Every partner gets the same platform with their brand applied via `data-brand`. The sidebar logo, support email, deal badges, and accent color all change per partner. Content (hotels, deals, destinations) can be curated per partner but the page structure is identical.

### Dual Viewport — Both Are First-Class
The app is fully responsive with two distinct layouts:

| Viewport | Navigation | Content Width |
|----------|-----------|--------------|
| Desktop (≥900px) | Left sidebar, 224px fixed | Max-width 1200px, centered |
| Mobile (<900px) | Bottom tab bar, 5 items | Full width, 16px gutters |

---

## App Shell

### Desktop Sidebar Navigation
Fixed left sidebar, `width: 224px`, `background: #f7f9fb`, `border-right: 1px solid #e0e0e0`.

**Structure (top to bottom):**
1. **Partner logo** — top-left, linked to Home
2. **Primary nav items:**
   - Home
   - Inspiration
   - Aide *(with "AI powered" badge in brand accent)*
   - Search
3. **Separator line**
4. **Deals** *(with "Up to X% off" pill badge in accent)*
5. **Separator line**
6. **Utility nav:**
   - Unravel Support
   - Give feedback
   - Bookings
7. **Footer:** "Powered by Unravel" logo mark, bottom of sidebar

Active item: text + icon in brand primary color, no background pill (clean underline-style highlight).

### Mobile Bottom Navigation
Fixed bottom bar, 5 equal-width items.
- Home · Inspiration · Search (center FAB) · Deals · More
- Active: icon + label in brand blue `#005eb8`
- Center FAB: `48×48px`, `border-radius: 99px`, `background: #36118e`, floats above bar

---

## Pages

---

### 1. Home / Explore
**Route:** `/`
**Screenshot:** `home.png`
**Context:** Entry page. First thing users see. No authentication required.

#### Layout (top to bottom)
1. **Hero banner** — full-width, brand gradient background, large headline, short tagline
2. **Search bar** — floats bridging hero bottom and content top; inputs: Destination, Check-in, Check-out, Guests + Rooms; "Search" CTA button; `border-radius: 8px`, `box-shadow: 0 2px 4px rgba(0,0,0,.1)`
3. **Content sections** — repeating pattern of `SectionHeader` + horizontal scroll carousel:
   - Featured hotels / Top destinations (DiscoveryCards)
   - Deals or flash sale section
   - Destination-themed carousels (e.g. "London", "Tokyo", "Dubai", "Bangkok")
   - Partner-specific curated collections

#### Key Components
- `HeroBanner` — brand gradient, headline, optional countdown or deal callout
- `SearchBar` — destination input (typewriter placeholder cycling cities), date range, guests/rooms stepper, Search CTA; bridges hero to content
- `SectionHeader` — title left + "See all →" in blue right
- `DiscoveryCard` — vertical, ~200px wide, image (video thumbnail with play overlay), tag ribbon (top-left), heart (top-right), hotel name, stars, location, score, price
- `HorizontalScroll` — `overflow-x: auto`, no scrollbar, `gap: 16px`, bleeds to screen edge on mobile

#### Content
- Hotel cards with name, city, star rating, score, original price, discounted price, discount %
- Destination names with hero images
- Deal banners with countdown timers

#### Navigation Out
- DiscoveryCard tap → Hotel Detail
- "See all →" → Search Listing (pre-filtered by section context)
- Search bar submit → Search Listing
- Deal banner CTA → Deals page

---

### 2. Inspiration (Video Feed)
**Route:** `/inspiration`
**Screenshot:** `explore-videos.png`
**Context:** Discovery and inspiration through immersive vertical video. TikTok-style experience.

#### Layout
- **Full-viewport vertical video feed** — one video fills the entire screen at a time
- Videos scroll vertically (swipe up/down to advance)
- **Overlay on each video (bottom):**
  - Discount badge (e.g. "20% off") — top-left
  - Hotel name + location — bottom-left
  - Price tag — bottom-left below name
  - Mute/unmute button — top-right
  - Explore CTA button — bottom-center
- **Aide panel** — can slide in from right side (desktop); shows Aide assistant intro with "Get Started" CTA. On mobile: bottom sheet or modal overlay.

#### Key Components
- `VideoCard` — full-viewport, autoplay muted video, tap to unmute
- `VideoOverlay` — discount badge, hotel name, price, Explore CTA
- `AideIntroPanel` — "Hey there! I'm Aide, your AI travel assistant", suggestion cards, Get Started CTA (slides in alongside video on desktop)

#### Content
- Short hotel/destination videos (hosted on CloudFront CDN)
- Each video linked to a bookable hotel
- Mix of hotel tours and destination atmosphere videos

#### Interactions
- Vertical swipe to next/previous video
- Tap video → mute/unmute toggle
- "Explore" CTA → Hotel Detail
- Aide panel open/close

#### Navigation Out
- "Explore" on video overlay → Hotel Detail
- "Get Started" in Aide panel → Aide chat page

---

### 3. Aide (AI Assistant)
**Route:** `/aide`
**Screenshot:** `aide.png`
**Context:** AI travel assistant. Users ask free-form questions about destinations, activities, hotels, recommendations.

#### Layout
1. **Page header** — "Aide" title + "Beta" badge + "New Chat" button (top-right)
2. **Empty state / landing state:**
   - Large greeting: "Hi. How can I help you?"
   - 4 suggestion cards in a horizontal row — each with a destination image + short prompt label (e.g. "Summer holiday destinations in Europe", "I'm looking for things to do in London", "Luxury stays in Dubai", "Must-try food spots in New York")
3. **Chat input bar** — fixed at bottom; placeholder text rotates through example prompts; send button (arrow icon)
4. **Active conversation state** — message thread above input, AI responses with text + inline hotel/destination cards

#### Key Components
- `AideHeader` — title, Beta badge, New Chat button
- `SuggestionCard` — destination image background, prompt label overlaid, tappable to pre-fill input
- `ChatInput` — full-width text input, rotating placeholder, send button
- `ChatBubble` — user message (right-aligned) / AI response (left-aligned, can contain rich cards)
- `InlineHotelCard` — compact hotel card that can appear inside an AI response

#### Content
- AI-generated text responses
- Inline hotel recommendations with images, price, rating
- Destination guides, activity suggestions, travel tips

#### Interactions
- Tap suggestion card → pre-fills chat input and submits
- Type and send → new message, AI responds
- "New Chat" → clears conversation
- Links in AI response → navigate to Hotel Detail or Destination pages

#### Navigation Out
- Hotel mention in AI response → Hotel Detail
- Destination mention → Destination page

---

### 4. Search (Entry / Pre-Results)
**Route:** `/search`
**Screenshot:** `search.png`
**Context:** Blank-state search screen before the user has submitted a query. Also shown when navigating to search via nav without prior context.

#### Layout
1. **Search bar** — destination input, date range, guests + rooms, Search CTA (same component as home page)
2. **Recently viewed** — horizontal scroll of 3 hotel cards (same DiscoveryCard)
3. **Popular destinations** — horizontal row of circular destination avatars (city image + name label beneath)

#### Key Components
- `SearchBar` — same as Home
- `RecentlyViewed` — up to 3 DiscoveryCards, sourced from local/session state
- `PopularDestinations` — circle image chips: Dubai, Abu Dhabi, Mecca, Bangkok, Amsterdam, Maldives

#### Navigation Out
- Search submit → Search Listing
- DiscoveryCard → Hotel Detail
- Destination circle → Destination page or Search Listing pre-filtered

---

### 5. Search Listing — List View
**Route:** `/list` (or `/search/results`)
**Screenshots:** `search-listing.png`, `list.png`
**Context:** Results after a search. Primary browsing interface for hotel discovery.

#### Layout (Desktop)
1. **Top search bar** — destination, dates, guests, Search CTA (pre-filled from query)
2. **Results header** — "X hotels match your search" or destination name + breadcrumb
3. **Left filter panel** (desktop only) — sticky, scrollable:
   - Price range slider (min–max AED)
   - Tourist rating (radio: Superb 9+, Very Good 8+, Good 7+, Pleasant 6+)
   - Property rating (star checkboxes: ★★★★★ through ★★)
   - Neighbourhood (checkboxes: list of local areas)
4. **Main content** — vertical list of `SearchResultCard` components
5. **Pagination / load more** at bottom

#### SearchResultCard anatomy
Horizontal card: image left (fixed width ~180px desktop / 110px mobile), details right.
- **Image:** hotel photo, tag ribbon (top-left if deal), discount badge (red %)
- **Details:**
  - Hotel name (bold, 15px)
  - Location (pin icon + city, country)
  - Star rating row
  - Score badge (blue, bottom-left-cut corner) + "X reviews"
  - Partner offer badge (e.g. "ENBD X Offer Applied") in accent color
  - Original price (strikethrough) + Final price (large, bold) in AED
  - "See Availability" button (primary, right-aligned)

#### View Toggle
Top of results: toggle between **List view** and **Map view** (icon buttons).

#### Filter Chips (mobile)
On mobile, filters collapse into a horizontal chip row: "Sort by", "Price range", "Rating", "Amenities" — each opens a bottom sheet.

#### Navigation Out
- SearchResultCard → Hotel Detail
- Map view toggle → Search Map
- Filter change → re-renders results

---

### 6. Search Listing — Map View
**Route:** `/list?view=map` (or similar)
**Screenshot:** `search-map.png`
**Context:** Same results as list view but with an interactive map. Left panel + full map.

#### Layout
1. **Top search bar** — same as list view
2. **Left panel** (fixed width) — vertical list of `SearchResultCard` (compact variant, ~4 visible)
3. **Map** (right, fills remaining space) — interactive map with price-pin markers

#### Key Components
- `MapPricePin` — shows price (e.g. "AED 12,309") at hotel location on map; selected pin highlighted in accent color
- `SearchResultCard` (compact) — image + name + score + price, no full amenity list
- Clicking a pin → highlights corresponding card in left panel (and vice versa)

#### Navigation Out
- Card or map pin → Hotel Detail
- List view toggle → Search Listing list view

---

### 7. Destination Page
**Route:** `/destination/:slug`
**Screenshot:** `destination.png`
**Context:** Curated editorial page about a specific destination. Entry point from carousels, search, or Aide recommendations.

#### Layout
1. **Header** — destination name + country flag emoji + "Share" button
2. **Photo grid** — 5-image mosaic layout (1 large left + 4 small right grid), "View All" button
3. **Description** — 2–3 sentences about the destination + "More" expand
4. **Hotels in [Destination]** — SectionHeader + horizontal scroll of DiscoveryCards + "View all X" link
5. **Seasonal content** — e.g. "[Destination] in Spring" — bullet list of travel tips
6. **Amazing experiences** — list of local experiences/activities (title + 1-line description each)
7. **"More suggestions"** link

#### Key Components
- `PhotoMosaic` — 5-up grid, primary image large, 4 thumbnails right
- `DiscoveryCard` (in horizontal scroll)
- `ExperienceItem` — icon/emoji + title + short description

#### Navigation Out
- DiscoveryCard → Hotel Detail
- "View all" → Search Listing filtered to destination
- Experience item → Attraction page

---

### 8. Attraction Page
**Route:** `/attraction/:id`
**Screenshot:** `attraction.png`
**Context:** Detail page for a specific attraction, experience, or landmark. Reached from Destination page or Aide responses.

#### Layout
1. **Header** — attraction name, star rating (e.g. 5★), review count (e.g. 123,895)
2. **Photo grid** — same 5-up mosaic as Destination page
3. **Opening hours** — "Open · Monday 8:00 AM – 8:00 PM" with expand toggle
4. **Reviews section** — row of compact review cards (reviewer name, review count number, short text snippet)
5. **"More reviews"** link

#### Key Components
- `AttractionHeader` — name, stars, review count
- `OpeningHours` — day/time, expandable
- `ReviewCard` — compact horizontal: avatar initial, name, count badge, text snippet

#### Navigation Out
- Back → Destination page
- "More reviews" → expanded reviews view

---

### 9. Hotel Detail — Property Details Tab
**Route:** `/hotel/:id`
**Screenshot:** `hotel-details.png`
**Context:** Full hotel information. First tab shown by default.

#### Layout
1. **Sticky top bar** — breadcrumb path, hotel name (truncated), price from (AED), "Select rooms" CTA
2. **Photo gallery** — 4-image mosaic + "View All" button (same 5-up grid pattern, or 4-up)
3. **Tabs:** "Property details" (active) | "Available rooms"
4. **Left main column:**
   - **"Why we think you'll love it"** — AI-generated highlights, 3–4 bullet points with icons. This is the Aide-powered insight block
   - **About the hotel** — location description, 3–4 sentences + "View all" expand
   - **Amenities** — categorised grid: Pool, Aquatics, Wellness, Fitness, Food & Drink, Internet, Parking, Sustainability, Accessibility, Cleaning services, Business facilities, Utility & Security, Activities, Reception services, General
   - **Important info** — cancellation, check-in/check-out policies, additional charges note
5. **Right sidebar (desktop):**
   - `AskAide` widget — "Ask Aide" label + 2–3 suggested questions as tappable chips + text input + "Ask Aide" button
   - `BookWithConfidence` block — Same hotels, better rates / No hidden rooms / Free cancellation on most stays
   - `SupportBlock` — agent avatar, contact email, "Chat with us" button

#### Key Components
- `StickyHotelBar` — hotel name (truncated), price, Select rooms CTA; stays fixed on scroll
- `PhotoMosaic` — 4-up or 5-up grid
- `TabBar` — Property details | Available rooms
- `AideInsightBlock` — "Why we think you'll love it" with AI bullets
- `AmenitiesGrid` — categorised, icon + label per amenity
- `AskAideWidget` — embedded Aide entry point on hotel page
- `BookWithConfidenceBlock` — trust signals (reused across checkout flow too)
- `SupportBlock` — contact info, chat CTA

#### Navigation Out
- "Select rooms" CTA or "Available rooms" tab → Hotel Rooms tab
- "Ask Aide" → Aide chat (pre-seeded with hotel context)
- Breadcrumb → Search Listing

---

### 10. Hotel Detail — Available Rooms Tab
**Route:** `/hotel/:id?tab=rooms` (or same route, tab state)
**Screenshot:** `hotel-rooms.png`
**Context:** Second tab of Hotel Detail. Shows selectable room types with pricing options.

#### Layout
1. **Same sticky top bar** as Property Details
2. **Same photo gallery**
3. **Tabs** — "Available rooms" now active
4. **Room filter chips** — "Breakfast included", "Free cancellation" (toggle chips to filter room list)
5. **Find your room** — text input to filter by keyword
6. **Room cards** — one per room type, vertically stacked:
   - Room image (left, fixed width)
   - Room name + bed type + size (m²)
   - "Room details ›" expand link
   - Price options — 2–3 columns (e.g. Room only, Breakfast included, Free cancellation variant):
     - Each option: cancellation policy label, max guests, price (strikethrough original + final AED), discount badge, "Select" button
     - "Details ›" link per option

#### Key Components
- `RoomFilterChips` — "Breakfast included", "Free cancellation"
- `RoomSearchInput` — keyword filter
- `RoomCard` — image + room info + pricing columns
- `RoomPriceOption` — cancellation label, guests, price, discount badge, Select CTA

#### Navigation Out
- "Select" → Booking Review (guest details form)

---

### 11. Booking Review (Guest Details)
**Route:** `/checkout` or `/booking/review`
**Screenshot:** `booking-review.png`
**Context:** First step of checkout. Collect guest details, apply coupons, review price breakdown.

#### Layout (two-column desktop)
**Left column — Guest Details form:**
1. **Back arrow** + hotel name in top bar
2. **"Guest Details"** section header
3. Title selector — Mr / Ms / Mrs (segmented control)
4. First Name + Last Name (side by side)
5. Phone number (flag + country code dropdown + number input)
6. Email address
7. Helper text: "We need your email & number to confirm the booking"
8. Privacy/Terms checkbox
9. **"Go to payment"** full-width primary CTA

**Right column — Booking summary sidebar:**
1. Hotel name + location + thumbnail image
2. Check-in / Check-out dates
3. Room type + occupancy + "Including taxes and fees"
4. Cancellation policy link
5. Coupon code field + applied coupon (shown with "Remove" button)
6. **Price break-up:**
   - Room type label
   - Original price (strikethrough)
   - Discount amount (green negative)
   - Partner offer applied (e.g. "ENBD X offer applied", negative)
   - **"To pay"** total (large, bold)
   - "You've saved AED X on this booking!" success message
7. "We price match" trust banner
8. "Special requests! (Optional)" expandable field

#### Key Components
- `TitleSelector` — segmented Mr/Ms/Mrs
- `PhoneInput` — flag selector + number
- `BookingSummaryCard` — hotel thumbnail, dates, room, cancellation policy
- `CouponField` — input + Apply/Remove
- `PriceBreakdown` — line items with original, discounts, total
- `PriceMatchBanner` — "We price match" trust signal
- `BookWithConfidenceBlock` — reused from Hotel Detail sidebar

#### Navigation Out
- "Go to payment" → Payment page
- Back arrow → Hotel Rooms

---

### 12. Payment
**Route:** `/checkout/payment` or `/payment`
**Screenshot:** `payment-details.png`
**Context:** Second and final step of checkout. Card payment only.

#### Layout (two-column desktop, same structure as Booking Review)
**Top bar:**
- Back arrow + "Payment" title
- Countdown timer (e.g. "04:48") — session/hold expires

**Left column — Payment form:**
1. Booking summary strip — hotel name + location, dates, nights, rooms, total price
2. **"Secure payment"** section header
3. Trust signals: "We use secure transmission", "We protect your personal information"
4. Card number field
5. Expiry (MM/YY) + CVC (side by side)
6. **"Pay now"** full-width primary CTA
7. "Safe and secure payment powered by Airwallex" + Airwallex logo
8. Compliance badges: GDPR, PCI SSO, ISO 27001

**Right column — Same booking summary card as Booking Review**

#### Key Components
- `CountdownTimer` — shows session hold expiry, counts down in real time
- `CardForm` — card number, expiry, CVC (Airwallex-powered)
- `SecurityBadges` — GDPR + PCI SSO + ISO 27001
- `BookingSummaryCard` — same component as Booking Review

#### Navigation Out
- "Pay now" success → Booking Confirmation (not in screenshots — implied)
- Back → Booking Review (guest details)
- Timer expires → room hold released, user redirected back

---

### 13. Deals
**Route:** `/deals`
**Screenshot:** `deals.png`
**Context:** Curated deals hub. Can be themed around a destination, season, or partner promotion.

#### Layout
1. **Featured hero deal** — large horizontal card: hotel image left, hotel name, location, score, partner offer badge, original price (strikethrough), final price, "See Availability" CTA. This is an editorial pick, typically the best deal.
2. **Deal collection header** — campaign title (e.g. "Japan Spring Mega Sale") + horizontal scroll of DiscoveryCards for that campaign
3. **Editorial banner** — full-width image with overlaid headline (e.g. "Japan in Full Bloom"), discount range, "Explore now" CTA
4. **Large hero banner** — full-bleed atmospheric image, large headline (e.g. "Spring in Tokyo, Save up to 60%"), subline, "Explore deals" CTA
5. **"Unmissable Deals" section** — filter chips (Top picks / Best areas / Affordable) + grid of hotel cards (DiscoveryCards, wrapping grid, not horizontal scroll)
6. **"Book with confidence"** trust block — 3 bullet trust signals + support avatar + email
7. Footer

#### Key Components
- `FeaturedDealCard` — editorial hero card (large horizontal format)
- `DealCampaignStrip` — title + horizontal scroll of DiscoveryCards
- `EditorialBanner` — image background, text overlay, CTA
- `HeroFullBleed` — atmospheric full-width image banner
- `FilterChips` — horizontal row (Top picks / Best areas / Affordable)
- `DealCardGrid` — wrapping grid of DiscoveryCards (not horizontal scroll)
- `BookWithConfidenceBlock` — reused trust section

#### Navigation Out
- Any hotel card → Hotel Detail
- Editorial banner CTA → Search Listing (filtered)
- Hero CTA → Search Listing or Deals sub-page

---

### 14. Bookings (No Login)
**Route:** `/bookings`
**Screenshot:** `bookings.png`
**Context:** Retrieve existing bookings without a user account. Email-based verification.

#### Layout (centred, minimal)
1. **"Fetch your bookings"** heading
2. Subtitle: "We will send a code to your email to complete the verification"
3. Email input — "Email used for booking"
4. **"Send verification code"** full-width primary CTA
5. **"Here to help"** section — explains email lookup logic
6. **"I want to talk to someone"** — partner support email link

#### Notes
- No password. No account. Pure email → OTP flow.
- After OTP verification, user sees their booking list with status (confirmed, cancelled, upcoming)
- This is the only "account-like" feature in the platform

#### Navigation Out
- OTP submitted → Booking list / Booking detail
- Support email → External email client

---

### 15. Support
**Route:** `/support`
**Screenshot:** `support.png`
**Context:** Self-service help. FAQ-first, with escalation to human support.

#### Layout
1. **"Book with confidence"** block — 3 trust bullets (Same hotels, better rates / No hidden costs / Free cancellation on most stays)
2. **Support block** — agent avatar, "Support at your fingertips", partner support email, "Chat with us" CTA button, "Know more" link
3. **"Frequently Asked Questions"** — ~25 collapsible FAQ items covering:
   - General (What is Unravel, do I need to register)
   - Booking management (cancel, modify, confirmation email)
   - Payment (taxes, currency, loyalty points, admin fees)
   - Policy (check-in, cancellation, special requests)
   - Technical (find booking without account)

#### Key Components
- `BookWithConfidenceBlock` — same as Hotel Detail + Checkout
- `SupportContactBlock` — avatar, email, chat CTA
- `FAQList` — collapsible accordion, ~25 items

#### Navigation Out
- "Chat with us" → external chat / WhatsApp
- Email link → mail client

---

## User Journey Flows

### Primary Booking Flow
```
Home ──► Search (entry) ──► Search Listing (list)
                                    │
                          [Map view toggle]
                                    │
                            Search Map View
                                    │
                            Hotel Detail (property details tab)
                                    │
                            Hotel Detail (available rooms tab)
                                    │
                            Booking Review (guest details)
                                    │
                            Payment
                                    │
                            Booking Confirmation ← (implied, not in screenshots)
```

### Inspiration-Led Flow
```
Inspiration (video feed) ──► Hotel Detail ──► Available Rooms ──► Booking Review
         │
    [Aide panel]
         │
         ▼
       Aide ──► Hotel recommendations ──► Hotel Detail
```

### Deals Flow
```
Home (deal section) ──► Deals page ──► Hotel Detail ──► Available Rooms
     │
  [See all deals]
     │
     ▼
  Deals page ──► Search Listing (filtered)
```

### Destination Discovery Flow
```
Home (destination carousel) ──► Destination page ──► Hotel Detail
                                        │
                               [Amazing experiences]
                                        │
                                  Attraction page
```

### Bookings Retrieval Flow
```
Sidebar "Bookings" ──► Bookings (email entry) ──► OTP verification ──► Booking list/detail
```

---

## Recurring Patterns Across Pages

### BookWithConfidenceBlock
Appears on: Hotel Detail sidebar, Booking Review, Payment, Support, Deals footer.
Content: "Same hotels, better rates" · "No hidden costs" · "Free cancellation on most stays" · Support avatar + email + Chat CTA.

### StickyTopBar (checkout + hotel detail)
Back arrow + context title (hotel name or step name) + primary CTA (price + action) — sticks to top on scroll.

### PhotoMosaic
1 large image left + 4 smaller images right in a grid. "View All" button bottom-right. Used on Hotel Detail and Destination pages.

### SectionHeader + HorizontalScroll
Every content section on Home and Deals follows this: title + "See all →" + bleed-to-edge horizontal scroll of cards.

### AskAideWidget
Embedded on Hotel Detail sidebar. Pre-seeds Aide with hotel context. 2–3 suggestion chips + freeform input. Appears only on Hotel Detail, not elsewhere.

### CountdownTimer
Payment page only. Shows session hold (e.g. "04:48"). Counts down in real time. Rooms held for user during checkout.

### PartnerOfferBadge
On SearchResultCard and BookingSummaryCard. Shows partner-specific discount (e.g. "ENBD X Offer Applied"). Color matches brand accent.

---

## Content & Data Types

| Content Type | Where Used | Key Fields |
|---|---|---|
| Hotel | All pages | name, city, country, stars, score, reviewCount, price, originalPrice, discountPct, amenities, images |
| Destination | Home, Destination page, Search | name, country, heroImage, description, hotels[], experiences[] |
| Deal | Home, Deals | hotel ref, discountPct, expiresAt, campaignName, tag |
| Room | Hotel Rooms | name, bedType, sizeM2, images, priceOptions[], cancellationPolicy |
| Attraction | Destination, Attraction page | name, rating, reviewCount, hours, images, reviews[] |
| Video | Inspiration | videoUrl, hotelRef, thumbnailUrl, discountPct |
| Booking | Bookings, Checkout | confirmationCode, hotelRef, roomRef, checkIn, checkOut, guests, totalPrice, guestName, email |

---

## What Each Page Does NOT Have
- No global search in the header (search is a nav item / dedicated page)
- No user profile page or account settings (no login)
- No wishlist/saved hotels view (heart saves are ephemeral per session)
- No reviews submission (read-only, pulled from third party)
- No flight/car/activity booking (hotels only)
- No currency selector in UI (currency is set by partner config)
