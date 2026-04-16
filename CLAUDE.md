# PetCradle — Developer Reference

## Project Overview
PetCradle is a full-stack pet care marketplace connecting **Pet Owners**, **Verified Creches (pet boarding/sitters)**, and **Vets** in India.

Core value props:
- Verified creche listings (platform-vetted, vet-referenced)
- In-app payments (Razorpay) — no direct contact shared
- In-app messaging — keeps all communication on platform
- Pet health profiles and booking history for owners
- Subscription-based creche model (Basic / Featured / Premium)

## Tech Stack
- **Framework**: Next.js 14 (App Router, TypeScript)
- **Styling**: Tailwind CSS + CSS custom properties
- **Animations**: Framer Motion
- **Auth**: Firebase Authentication (email/password + Google)
- **Database**: Firestore
- **Storage**: Firebase Storage (pet photos, creche photos, vaccination records)
- **Realtime**: Firestore listeners for in-app chat
- **Payments**: Razorpay (Indian payments)

## Environment Variables Required
Create `.env.local` with the following:
```
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=
NEXT_PUBLIC_FIREBASE_DATABASE_URL=
NEXT_PUBLIC_RAZORPAY_KEY_ID=
RAZORPAY_KEY_SECRET=
```

## Design System

### Color Tokens (globals.css CSS variables)
| Token | Hex | Usage |
|-------|-----|-------|
| `--cream` | `#F5F0E8` | Page background |
| `--bark` | `#2C1A0E` | Primary text, borders, shadows |
| `--amber` | `#D4780A` | Accent, CTAs, highlights |
| `--sage` | `#5C7A5A` | Success states, verified badges |
| `--terracotta` | `#C4522A` | Warnings, alerts, moat section |
| `--sand` | `#E8DCC8` | Secondary background, cards |
| `--muted` | `#8A7A6A` | Secondary text, labels |
| `--white` | `#FDFAF4` | Card backgrounds, inputs |

### Typography
- **Display / Headings**: `Fraunces` (serif) — weights 300, 600, 900
- **Body / UI**: `DM Mono` (monospace) — weights 400, 500
- Import: Google Fonts

### Design Language
- Warm, organic, brutalist-lite
- Hard box-shadows: `4px 4px 0 var(--bark)`
- Bold 2px borders on interactive elements
- NO gradients, NO rounded pill buttons (except tags/badges)
- Every interactive element should feel tactile

### Tailwind Shorthand
- `shadow-hard` → `4px 4px 0 #2C1A0E`
- `shadow-hard-amber` → `4px 4px 0 #D4780A`
- `shadow-hard-sand` → `4px 4px 0 #E8DCC8`
- `shadow-hard-sage` → `4px 4px 0 #5C7A5A`
- `shadow-hard-terra` → `4px 4px 0 #C4522A`
- `font-display` → Fraunces serif
- `font-body` → DM Mono monospace

## Firebase Collections (Firestore)

### `users/{uid}`
```
{
  uid: string
  email: string
  displayName: string
  role: 'owner' | 'creche' | 'admin'
  createdAt: Timestamp
  photoURL?: string
}
```

### `creches/{crecheId}`
```
{
  id: string
  ownerId: string  // uid of creche owner
  name: string
  description: string
  city: string
  area: string
  address: string
  petTypes: string[]  // ['dog', 'cat', 'bird', 'rabbit', ...]
  capacity: number
  pricePerNight: number
  photos: string[]  // Storage URLs
  verified: boolean
  verificationStatus: 'pending_review' | 'approved' | 'rejected'
  vetReference?: string
  hasInsurance: boolean
  rating: number
  reviewCount: number
  subscriptionTier: 'basic' | 'featured' | 'premium'
  houseRules: string[]
  createdAt: Timestamp
}
```

### `bookings/{bookingId}`
```
{
  id: string
  crecheId: string
  ownerId: string  // pet owner uid
  petIds: string[]
  checkIn: Timestamp
  checkOut: Timestamp
  nights: number
  totalAmount: number
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled'
  paymentId?: string  // Razorpay payment ID
  createdAt: Timestamp
}
```

### `pets/{petId}`
```
{
  id: string
  ownerId: string
  name: string
  species: string
  breed: string
  age: number
  weight?: number
  healthNotes: string
  vaccinationRecords: string[]  // Storage URLs
  photoURL?: string
  createdAt: Timestamp
}
```

### `messages/{conversationId}/messages/{messageId}`
```
{
  senderId: string
  text: string
  timestamp: Timestamp
  read: boolean
}
```

### `reviews/{reviewId}`
```
{
  crecheId: string
  bookingId: string  // only from verified bookings
  ownerId: string
  rating: number  // 1-5
  text: string
  createdAt: Timestamp
}
```

### `applications/{applicationId}`
```
{
  crecheId: string
  status: 'pending_review' | 'approved' | 'rejected'
  submittedAt: Timestamp
  reviewedAt?: Timestamp
  reviewedBy?: string
  notes?: string
}
```

## Architectural Decisions
1. **No component libraries** — all UI built from scratch with Tailwind + design tokens
2. **App Router** — all pages use Next.js 14 app directory with server/client components
3. **Firebase client SDK** — used on client side; admin operations done via API routes
4. **Razorpay** — server-side order creation in API routes, client-side checkout
5. **In-app chat** — Firestore real-time listeners, conversation ID = sorted join of both UIDs
6. **Role-based routing** — middleware checks user role from Firestore for dashboard access

## Page Routes
| Route | Description |
|-------|-------------|
| `/` | Landing page |
| `/creches` | Browse & search creches |
| `/creches/[id]` | Creche profile |
| `/vets` | Vet listings (shell) |
| `/shop` | Accessories shop (shell) |
| `/auth` | Login / Signup |
| `/onboarding/creche` | Creche application form |
| `/dashboard/owner` | Pet owner dashboard |
| `/dashboard/creche` | Creche operator dashboard |
| `/admin` | Admin panel |
