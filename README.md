# GlowPro Beauty Distribution Co. — B2B Wholesale Platform 
A responsive B2B wholesale web platform and delivery route dispatcher designed for salon owners and beauty supply distributors across India. The portal showcases commercial machinery, salon equipment, bulk supplies, and special promotional offers, featuring automated order ticket generation and a real-time wholesaler dispatch dashboard.
Key Features

For Salon Buyers & Owners
* **Multi-Category Catalog:** Seamless filtering across **5 primary categories** (Skincare, Haircare, Makeup Products, Salon Equipment, and Salon Essentials) plus a dedicated **Wholesaler Special Deals** tab.
* **Pricing in Indian Rupees (₹):** Standardized B2B volume pricing and flash discount badges.
* **Instant Order & Delivery Ticket Generation:** Generates a printable order ticket with verified salon contact details, delivery address, itemized breakdown, and scheduled delivery window.
* **Interactive Logistics Route Planner:** Powered by **Leaflet.js**, allowing salons to preview delivery routes, estimated distances, and transit times from central distribution hubs.

For Wholesale Distributors
* **Live Product Publishing:** Wholesalers can log in and upload available stock, price tiers, and custom discount badges.
* **Wholesaler Order Dispatch Dashboard:** Real-time dashboard displaying incoming salon orders, verified delivery addresses, phone numbers, total receipts, and payment statuses.


Design Philosophy & Aesthetic
Inspired by luxury, expressive, and bookish visual aesthetics (featuring deep rich chocolates `#6B4226`, warm rose golds `#B76E79`, soft creams `#FFF0E5`, and gold accents). The design incorporates glassmorphism, elegant typography (`Playfair Display` + `Plus Jakarta Sans`), and subtle dynamic micro-interactions.

Tech Stack & Dependencies
* **Frontend Structure:** HTML5 (Semantic Structure)
* **Styling & Layout:** Custom CSS3 (Flexbox, CSS Variables) & [Bootstrap 5.3 CDN](https://getbootstrap.com/)
* **Interactivity & Logic:** Vanilla JavaScript (ES6+ Data Structures, DOM Manipulation)
* **Map & Route Logistics:** [Leaflet.js API CDN](https://leafletjs.com/) (Open-source interactive mapping)
* **Icons:** Bootstrap Icons CDN
* **Backend Architecture (WordPress Specifications):** Custom Post Types (`wholesale_product`, `salon_order`), Custom Taxonomies, Custom Meta Boxes, and WP REST API Endpoints configured in `functions.php`.
