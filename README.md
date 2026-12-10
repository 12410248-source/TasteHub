# TasteHub — CSCI426 Phase 1
A fictional restaurant ordering frontend built with React, Vite, Tailwind CSS and custom CSS. Menu search, category filtering, cart quantities, totals and simulated order tracking work locally. No backend, real payments or real messages.

## Setup
Install Node.js 22, then run `npm install` and `npm run dev`. Open the local URL shown in the terminal. Use `npm run build` to generate the production site and `npm run preview` to preview it.

## Pages
Home, About, Menu (services/features), Cart, Order Tracking, Contact. Navigation uses URL hashes so direct links work on static hosting. Cart and latest order are stored in localStorage.

## Screenshots
Desktop screenshots supplied after launching the application. Cart and tracking show their initial empty states. Mobile testing remains to be verified.

### Home
![Home page](screenshots/home.jpeg)

### About
![About page](screenshots/about.jpeg)

### Menu
![Menu page](screenshots/menu.jpeg)

### Cart
![Cart page](screenshots/cart.jpeg)

### Order Tracking
![Order Tracking page](screenshots/tracking.jpeg)

### Contact
![Contact page](screenshots/contact.jpeg)

## Deployment
Create a GitHub repository, upload the source and push to main. Under Settings > Pages select GitHub Actions. Run the included deployment workflow and verify the published URL. Keep genuine commit history as you review and improve the code.

## Manual checks
- Search for pizza; filter by Drinks; try an unmatched search.
- Add two $8 burgers and one $3 fries; total should be $19. Remove fries; total should be $16.
- Refresh and verify cart persistence. Place a demo order; cart should clear and tracker show $16.
- Advance status twice; final button should be disabled. Refresh and verify order persists.
- Check contact validation, all six links and mobile layout.

## Attribution
New code drafted with ChatGPT assistance; no existing repository or pre-built template was copied. Food icons use standard Unicode emoji. Review course rules on AI assistance before submission.
