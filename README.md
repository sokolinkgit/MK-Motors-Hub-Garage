# Tyrell Automotive — Nairobi, Kenya

> *Strictly in the Business of Delivering Dreams.*

Pure **HTML5, CSS3, and Vanilla JavaScript** single-page automotive marketplace for **Tyrell Automotive** in **Nairobi, Kenya**.

## Contacts & Social

- **Phone / WhatsApp**: `0113286668`
- **Email**: `TyrellAutomotiveKe@gmail.com`
- **Instagram**: [https://www.instagram.com/tyrell_automotive?evlk=ZDNlZDc0MzIxNw==](https://www.instagram.com/tyrell_automotive?evlk=ZDNlZDc0MzIxNw==)

## Key Features

- **Brand Identity & Logo**: Extracted transparent **Tyrell Automotive** wordmark/emblem (`tyrell-logo-dark.png`, `tyrell-logo-white.png`, `tyrell-logo-gold.png`, and `tyrell-favicon.png`) sourced from `assets/images/Tyrell Automotive Range Rover Advertisement.png`, paired with a deep obsidian navy (`#09131F`), champagne gold (`#D4AF63`), and crisp white (`#FFFFFF`) palette.
- **Top Utility Strip & Sticky Header**: Prominent **Instagram** link at the top of the site (desktop and mobile), direct call/email links, and quick section navigation.
- **Hero & 2-Second Live Showcase Window**: Showcases the Range Rover advertisement banner, direct imports, locally used units, and partner showrooms with pause and floating mini-window controls.
- **3-Toggle Marketplace**:
  1. **Import with Tyrell Automotive**: 4-step direct sourcing process (`Japan`, `UK`, `UAE`, `South Africa`), popular direct-import showcase cards with landed guides, and a custom import request form (WhatsApp & Email).
  2. **Locally Used Cars**: Multi-attribute search & filters (Body Type, Make, Year, Budget, Fuel, Drivetrain, Sort), 12 vehicles linked to partner showrooms, side-by-side comparison tray (up to 3 cars), specs modal with deposit/installment estimator, and a Sell / Trade-In modal.
  3. **Showrooms**: Filterable directory of partner showrooms (by Nairobi corridor or keyword), per-showroom stock viewer with referral attribution for commission tracking, and a **Showroom Registration Form** inviting dealerships across Kenya to register and sell through Tyrell Automotive on a commission basis.
- **Mobile 2-Per-Row Grid**: Displays imports, locally used vehicles, and showrooms cleanly at **2 cards per row** on mobile (`<= 768px`) without horizontal overflow.

## Project Structure

- `index.html` — Main semantic markup, 3-toggle marketplace, modals, and contacts
- `css/styles.css` — Responsive design system and mobile 2-column grid layout
- `js/data.js` — Brand config, hero slideshow, import showcase, partner showrooms, and locally used inventory
- `js/app.js` — Vanilla JS tab switching, filtering, modals, comparisons, and WhatsApp/Email form handlers
- `assets/images/` — Brand artwork, extracted transparent logos, Range Rover import crop, and vehicle/showroom photography

## Run Locally

```bash
python3 -m http.server 8000 --bind 0.0.0.0
```
