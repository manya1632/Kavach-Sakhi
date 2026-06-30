# Kavach Saathi × Meesho Demo

**Bharat's Agentic AI Shield-Companion** — A complete e-commerce demo replicating Meesho.com with 7 integrated AI features called "Kavach Saathi."

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| State | Zustand (persisted to localStorage) |
| Animations | Framer Motion |
| Forms | React Hook Form + Zod |
| Icons | Lucide React |
| Voice | Web Speech API (browser-native, Hindi) |
| Location | Browser Geolocation API |
| Images | next/image + placehold.co |

## 🚀 Setup

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Deploy to Vercel
vercel deploy
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📄 Demo Routes

| Route | Description |
|-------|-------------|
| `/` | Home page with hero carousel, product grid |
| `/product/1` | Product detail with AI chat widget |
| `/checkout` | Checkout with DigiPIN address feature |
| `/confirmation` | Order confirmation with verification call |
| `/orders` | My orders with AI return verifier |
| `/seller/login` | Seller login (phone: 9876543210, OTP: 123456) |
| `/seller/dashboard` | Seller dashboard with metrics |
| `/seller/add-product` | AI-powered product listing creation |

## 🤖 7 AI Features (Kavach Saathi)

### Feature 1: Catalog Truth Builder
**Location:** `/seller/add-product`
- Upload 1–4 product photos
- AI generates 4 model shots (Front, Back, Left, Right views)
- Each shot labeled "Powered by Nano Banana 2"
- 3-second simulated processing with progress bar

### Feature 2: Honest Spec Enforcer  
**Location:** `/seller/add-product` (after Feature 1)
- Pre-fills product form with extracted specs
- Fields: name, category, color (with hex picker), fabric, GSM, dimensions, washing care
- All fields show "✓ AI Validated" badges
- Editable form with Zod validation

### Feature 3: Cross-Seller Size Translator
**Location:** `/product/[id]` → floating "AI Saathi" button (bottom-right)
- Chat widget with Hindi/English responses
- Size recommendation: "Sunita didi, aapne Brand A ka L liya tha, fit tha. Iss Brand B ka L thoda chhota — XL lo!"
- Web Speech API speaks in Hindi (lang: 'hi-IN')

### Feature 4: Image-Truth Review Filter
**Location:** `/product/[id]` → Reviews section
- Two tabs: "Verified Reviews" (default) | "All Reviews"
- Banner: "Kavach Saathi filtered 15 reviews with irrelevant images"
- Tooltip on "All Reviews" tab: recommends verified reviews

### Feature 5: Trusted Voice Q&A + Learning Loop
**Location:** Same chat widget as Feature 3
- Lookup table with Hinglish responses for: size, fabric, discount, washing, delivery, return, color, seller
- After 2 AI responses: shows feedback form ("Was this helpful?")
- On submit: "AI is learning from your feedback... Agle baar better suggest karungi!"

### Feature 6: Bharat Address Guardian (DigiPIN)
**Location:** `/checkout`
- Big pink button: "ENABLE CURRENT LOCATION & GET DIGIPIN"
- 2-second loader → shows: "Bilaspur, Chhattisgarh | DigiPIN: 4F8-K5J-L9X (10-meter precision)"
- Auto-fills PIN code: 495001
- Wrong PIN detection with auto-correct suggestion

### Feature 7: Return Authenticity Verifier
**Location:** `/orders` → "Return / Replace" button on delivered orders
- 4-step modal: Welcome → Upload Video → AI Analysis → Result
- 4 possible outcomes (randomly chosen):
  - 🟢 **GREEN** (60% chance): All checks passed, refund in 24hr + Trusted Returner Badge
  - 🟡 **YELLOW** (15%): Minor verification, refund in 3 days  
  - 🟠 **ORANGE** (10%): Need one more angle
  - 🔴 **RED** (15%): Manual hub inspection required

## 🎨 Design System

```
Primary Pink:    #F43397
Pink Hover:      #E91E76
Pink Light:      #FCE7F3
Kavach Plum:     #501049
Kavach Saffron:  #F97316
Success:         #10B981
```

Fonts: **Poppins** (headings) + **Inter** (body)

## 📱 Demo Journey

### Buyer Journey
1. Visit `/` → Click any product card
2. On product page → Click "AI Saathi" floating button (bottom-right)
3. Ask "What size should I buy?" → Hindi voice plays
4. Scroll to Reviews → See Kavach Saathi filter banner
5. Click "Buy Now" → Checkout page
6. Click "ENABLE CURRENT LOCATION & GET DIGIPIN" → Location detected
7. Click "Place Order" → Confirmation with verification call countdown
8. Visit `/orders` → Click "Return / Replace" → Video upload modal

### Seller Journey
1. Click "Become a Seller" → `/seller/login`
2. Phone: `9876543210`, OTP: `123456` → Dashboard
3. Click "Add Product" → Upload photos
4. Click "Generate Listing with AI" → 3-second loader
5. Review AI-generated model shots + pre-filled specs
6. Click "Confirm & List Product" → Success toast → Dashboard

## 📁 Project Structure

```
/
├── app/
│   ├── layout.tsx              # Root layout (conditional navbar/footer)
│   ├── page.tsx                # Home page
│   ├── product/[id]/page.tsx   # Product detail
│   ├── checkout/page.tsx       # Checkout
│   ├── confirmation/page.tsx   # Order confirmation
│   ├── orders/page.tsx         # My orders
│   └── seller/
│       ├── login/page.tsx
│       ├── dashboard/page.tsx
│       └── add-product/page.tsx
├── components/
│   ├── layout/    (Navbar, Footer, CategoryBar, PublicLayout)
│   ├── home/      (HeroBanner, ProductGrid, ProductCard)
│   ├── product/   (ProductImages, SizeSelector, ReviewsSection, AISaathiChatWidget)
│   ├── checkout/  (DigiPinButton, OrderSummary)
│   ├── orders/    (OrderCard, ReturnVerifierModal)
│   ├── seller/    (SellerSidebar, ProductUploadFlow, AIGenerationResults)
│   └── common/    (KavachBadge, LoadingSpinner, Toast)
└── lib/
    ├── store.ts          # Zustand stores (cart, user, AI)
    ├── mockData.ts       # Products, orders, reviews
    ├── aiResponses.ts    # Chat lookup table
    ├── hindiVoice.ts     # Web Speech API wrapper
    ├── digipinLookup.ts  # DigiPIN utility
    ├── returnVerifier.ts # Random outcome generator
    └── utils.ts          # Helpers
```

## ⚠️ Notes

- All AI logic is simulated client-side (no real backend)
- Voice requires browser support for Web Speech API (Chrome recommended)
- Geolocation is simulated (returns Bilaspur, CG data)
- Cart and user state persisted to localStorage via Zustand

---

*Built for hackathon demo. Powered by Kavach Saathi AI — Every order, every step, every Bharat woman.* 🛡️
