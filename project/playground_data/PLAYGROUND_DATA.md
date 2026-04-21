# Playground Data Reference

> 19 CSV files with real hotel content for realistic UI prototyping.
> All data sourced April 2026. Properties are real hotels worldwide.
> Use these files to populate cards, search results, deal sections, and detail screens.

---

## Key Relationship: property_id

Most tables join on `property_id` (integer). The primary table is `hotels_demo.csv`.

```
hotels_demo (property_id) ──┬── hotel_images (property_id)
                             ├── hotel_profiles (property_id)
                             ├── hotel_amenities (property_id)
                             ├── hotel_rooms (property_id) ── hotel_room_images (room_id)
                             │                              └── hotel_room_amenities (room_id)
                             ├── hotel_ratings (property_id)
                             ├── hotel_descriptions (property_id)
                             ├── hotel_policies (property_id)
                             ├── hotel_fees (property_id)
                             ├── hotel_landmarks (property_id)
                             ├── hotel_ranking (property_id)
                             ├── hotel_checkin (property_id)
                             ├── hotel_themes (property_id)
                             └── collection_items (hotel_id) ── page_sections (collection_id)
```

---

## File Schemas

### hotels_demo.csv
Core hotel profile. Start here.

| Column | Type | Example |
|--------|------|---------|
| `property_id` | int | `1` |
| `name` | string | `Treehouse Hotel London` |
| `city` | string | `London` |
| `country` | string | `GB` |
| `country_code` | string | `GB` |
| `star_rating` | int | `4` |
| `guest_rating` | float | `4.4` |
| `guest_review_count` | int | `413` |
| `category_name` | string | `Hotel` |
| `gimmonix_product_id` | float | `4175541.0` |
| `confidence_score` | float | `99.8` |
| `created_at` | datetime | `2026-04-13T10:07:44Z` |

---

### hotel_images.csv
Multiple images per property at 3 resolutions.

| Column | Type | Example |
|--------|------|---------|
| `id` | uuid | `2c3b709a-...` |
| `property_id` | int | `115695865` |
| `hero_image` | bool | `False` |
| `category` | int | `21001` (room type code) |
| `caption` | string | `Room` |
| `url_70px` | string | `https://i.travelapi.com/.../photo_t.jpg` |
| `url_350px` | string | `https://i.travelapi.com/.../photo_b.jpg` |
| `url_1000px` | string | `https://i.travelapi.com/.../photo_z.jpg` |

**Usage:** Use `url_350px` for card thumbnails, `url_1000px` for hero/detail views.

---

### videos_unravel.csv
Hotel video content with multiple format URLs and thumbnail images.

| Column | Type | Notes |
|--------|------|-------|
| `video_id` | uuid | — |
| `item_id` | uuid | Hotel or destination ID |
| `item_type` | string | `HOTEL` or `DESTINATION` |
| `caption` | string | Short marketing headline |
| `image` | JSON | Nested object with `twoX`/`threeX` keys, each containing `square`, `portrait`, `landscape`, `thumbnail`, `fullscreen`, `transcoded` URLs |
| `source` | string | `HOTELPARTNER` |
| `video_urls` | JSON | Object with `low` (360p_FL), `med` (720p), `mini` (360p) MP4 URLs |
| `city` | string | — |
| `country` | string | — |
| `description` | string | Full marketing description |
| `latitude` / `longitude` | float | — |

**Usage:** Parse `video_urls.med` for the main video src. Use `image.twoX.portrait` for video card thumbnails.

---

### demo_cities.csv
Destination cities for search and discovery UI.

| Column | Type | Example |
|--------|------|---------|
| `id` | uuid | — |
| `destination_id` | uuid | — |
| `city` | string | `Dubai` |
| `country` | string | `UAE` |
| `country_code` | string | `AE` |
| `country_flag` | emoji | `🇦🇪` |
| `region` | string | `Middle East` |
| `display_order` | int | `1` |
| `is_active` | bool | `True` |
| `hero_image` | string | URL or empty |

**Cities available:** Dubai · Abu Dhabi · Mecca · London · Maldives · Bangkok · Paris · (2 more)

---

### hotel_amenities.csv
Per-property amenity list, useful for amenity badges and filter chips.

| Column | Type | Example |
|--------|------|---------|
| `id` | uuid | — |
| `property_id` | int | — |
| `amenity_name` | string | `Dry cleaning/laundry service` |
| `amenity_id` | int | `2070` |
| `category` | string | `Cleaning services` |
| `is_highlight` | bool | `False` (True = show prominently) |
| `method` | string | `haiku` (generation source) |

**Usage:** Filter `is_highlight = True` for the top 5–6 amenity chips on a hotel card.

---

### hotel_profiles.csv
Extended hotel info including pricing and text descriptions.

| Column | Type | Notes |
|--------|------|-------|
| `property_id` | int | — |
| `name` | string | — |
| `profile_text` | string | Long marketing description |
| `tags` | string | JSON array of tags |
| `avg_price` | float | Average nightly rate |
| `price_t14` / `price_t28` / `price_t56` | float | Price for 14/28/56-day windows |
| `price_segment` | string | e.g. `budget`, `midscale`, `luxury` |

---

### hotel_rooms.csv
Room types per property.

| Column | Type | Example |
|--------|------|---------|
| `property_id` | int | — |
| `room_id` | int | `325584486` |
| `name` | string | `Deluxe 2 Singles` |
| `description` | string | HTML-formatted room description |
| `area_sqm` / `area_sqft` | float | `28.0` / `301.0` |
| `max_adults` / `max_children` / `max_total` | int | — |
| `bed_groups` | string | `2 Twin Beds` |
| `views` | string | `City view` |
| `amenity_count` | int | `42` |

---

### hotel_room_images.csv
Images for specific room types. Join on `room_id`.

---

### hotel_room_amenities.csv
Amenities for specific room types. Join on `room_id`.

---

### hotel_ratings.csv
Guest rating breakdown per property.

| Column | Type | Notes |
|--------|------|-------|
| `property_id` | int | — |
| `rating` | float | Overall guest score |
| `count` | int | Number of reviews |

---

### hotel_descriptions.csv
Long-form marketing copy per property. Join on `property_id`.

---

### hotel_policies.csv
Cancellation, check-in, and other policy text per property.

---

### hotel_fees.csv
Service charges and resort fees per property.

---

### hotel_landmarks.csv
Nearby points of interest with distances per property.

---

### hotel_ranking.csv
Editorial ranking and category per property. Use for "Top Picks" sorting.

---

### hotel_checkin.csv
Check-in and check-out times per property.

---

### hotel_themes.csv
Theme tags per property (e.g. `Business property`, `Luxury`, `Beach`).

| Column | Type | Example |
|--------|------|---------|
| `property_id` | int | — |
| `theme_id` | int | `2328` |
| `theme_name` | string | `Business property` |

---

### page_sections.csv
Page layout configuration. Drives section rendering on the home/explore screen.

| Column | Type | Example |
|--------|------|---------|
| `id` | uuid | — |
| `section_type` | string | `video_hotels` · `fab_deals` · `mood_stays` · `hotel_grid` |
| `collection_id` | string | References `collection_items.collection_id` |
| `title` | string | `Boutique Escapes in Paris` |
| `subtitle` | string | `Handpicked luxury stays` |
| `display_order` | int | — |
| `card_style` | string | `video` · `fab_deal` · `standard` |
| `bg_style` | string | `default` · `brand_subtle` |
| `is_active` | bool | — |

**Usage:** Iterate `page_sections.csv` ordered by `display_order` to render the home feed. `brand_subtle` bg_style maps to `--surface-subtle` token.

---

### collection_items.csv
Maps hotels to named collections (e.g. "paris-escapes", "wellness-offers").

| Column | Type | Notes |
|--------|------|-------|
| `collection_id` | string | Matches `page_sections.collection_id` |
| `hotel_id` | int | Matches `hotels_demo.property_id` |
| `display_order` | int | Order within collection |
