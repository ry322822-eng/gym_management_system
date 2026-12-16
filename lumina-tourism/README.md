# Lumina Voyages — Glassmorphic Tourism Management Platform

A modern Full-Stack Tourism Management Web Application featuring **Ooty**, **Goa**, and **Darjeeling**, designed with a **frosted glassmorphic aesthetic**, ambient animated aurora glow, and real-time package customization.

---

## 🌟 Key Features

### 1. Destinations Covered
- 🍃 **Ooty (Udhagamandalam)**: 8 packages (3 to 10 Days) covering Nilgiri Toy Train, Pykara Lake, Doddabetta, Avalanche Lake, and Tea Planter Manors.
- 🌊 **Goa (Velha & Nova)**: 8 packages (3 to 10 Days) covering Baga, Palolem, Dudhsagar 4-tier waterfalls, Fontainhas Latin Quarter, private chartered catamaran yachts, and beach villas.
- 🏔️ **Darjeeling**: 8 packages (3 to 10 Days) covering Tiger Hill Kanchenjunga sunrise, UNESCO steam railway, Happy Valley Tea Garden, Mirik Lake, and ancient Tibetan monasteries.

### 2. Duration Span
- **3 to 10 Days** across **24 distinct, verified tour packages** (exceeding the 20-package minimum).

### 3. Accommodation Customization (Different Room Categories)
- **Standard Cozy Room**: Baseline budget (1.0x).
- **Deluxe Balcony Suite**: Panoramic valley/ocean view (+25%).
- **Colonial Heritage Chamber**: Restored 19th-century British Raj & Portuguese manor (+55%).
- **Royal Villa / Tea Planter's Bungalow**: Standalone estate villa with personal butler and private heated plunge pool (+95%).

### 4. Bespoke Travelling Options
- **Premium AC Volvo + Local Private Sedan** (Standard Included)
- **Scenic Vistadome / Toy Train Rail + Chauffeur Sedan** (+₹4,500)
- **Flight (Economy) + Luxury SUV (Innova Crysta)** (+₹12,000)
- **Flight + Self-Drive 4x4 Mahindra Thar / Jeep** (+₹9,500)
- **VIP Yacht Sailing / Heli-Transfer** (+₹28,000)

### 5. Curated Food & Dining Plans
- **EP (European Plan)**: Room only.
- **CP (Continental Plan)**: Bed & Breakfast with lavish morning buffet.
- **MAP (Modified American Plan)**: Breakfast + 4-course dinner buffet.
- **AP (American Plan)**: All meals included (Breakfast, Lunch, High Tea, Dinner).
- **Regional Gourmet Connoisseur Plan**: Authentic Goan seafood, Nilgiri Chettinad feasts, and Himalayan teas & dumplings.
- **Pure Veg & Jain Gourmet Plan**: Certified 100% vegetarian & Jain kitchen assurance.

### 6. Budget Slider & Dynamic Price Calculator
- Precision budget slider ranging from **₹9,000 to ₹1,05,000+** per person.
- Real-time price breakdown calculating room multiplier, travel difference, meal plan cost, and traveler count.
- Dual-currency toggle: **INR (₹)** and **USD ($)**.

### 7. Glassmorphic Aesthetic
- Multi-layered frosted glass panels (`backdrop-filter: blur(24px)`).
- Glowing specular borders and neon ambient aurora floating orbs.
- Interactive modals with day-by-day itineraries, photo galleries, and printable booking receipts.
- "My Trips" drawer persisting bookings in `localStorage` and backend JSON database.

---

## 🚀 Running the Project

### Start the Backend Server:
The server runs on pure Python 3 without any external dependencies:

```powershell
cd C:\Users\Admin\.gemini\antigravity\scratch\lumina-tourism
python backend\server.py 8080
```

Open your browser and navigate to:
**`http://localhost:8080/`**

### REST API Endpoints:
- `GET /api/health`: Health status & loaded package count
- `GET /api/packages`: Filterable package catalog (`?destination=ooty&min_days=3&max_days=7&max_budget=50000`)
- `GET /api/packages/<id>`: Detailed package information
- `GET /api/destinations`: List of destinations
- `GET /api/room-categories`: Accommodation categories and multipliers
- `GET /api/travel-options`: Available transit options
- `GET /api/food-options`: Dining meal plans
- `POST /api/bookings`: Create and persist tour bookings
- `GET /api/bookings`: Retrieve list of active bookings
- `POST /api/inquiries`: Custom itinerary inquiries
