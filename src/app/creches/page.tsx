'use client';

import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import CrecheCard from '@/components/CrecheCard';

type PetType = 'dog' | 'cat' | 'bird' | 'rabbit' | 'fish' | 'hamster' | 'reptile' | 'other';

interface Creche {
  id: string;
  name: string;
  city: string;
  area: string;
  petTypes: PetType[];
  pricePerNight: number;
  rating: number;
  reviewCount: number;
  verified: boolean;
  subscriptionTier: string;
  capacity: number;
  photos: string[];
  description: string;
  houseRules: string[];
  hasInsurance: boolean;
  verificationStatus: 'approved';
  ownerId: string;
  createdAt: null;
}

const MOCK_CRECHES: Creche[] = [
  {
    id: 'creche-1',
    name: 'Pawsome Haven',
    city: 'Bangalore',
    area: 'Indiranagar',
    petTypes: ['dog', 'cat', 'rabbit'],
    pricePerNight: 800,
    rating: 4.8,
    reviewCount: 124,
    verified: true,
    subscriptionTier: 'premium',
    capacity: 8,
    photos: [],
    description: 'A cozy home stay for your pets in the heart of Indiranagar. Our house has a large garden and dedicated play area.',
    houseRules: ['Pets must be vaccinated', 'Drop-off between 8am–10am', 'No aggressive breeds without prior notice'],
    hasInsurance: true,
    verificationStatus: 'approved',
    ownerId: 'mock',
    createdAt: null as any,
  },
  {
    id: 'creche-2',
    name: 'Furry Friends Villa',
    city: 'Mumbai',
    area: 'Bandra West',
    petTypes: ['dog', 'cat'],
    pricePerNight: 1400,
    rating: 4.6,
    reviewCount: 89,
    verified: true,
    subscriptionTier: 'premium',
    capacity: 5,
    photos: [],
    description: 'Premium pet boarding in Bandra with air-conditioned rooms, live CCTV access, and daily updates for pet parents.',
    houseRules: ['Vaccination mandatory', 'Max 2 pets per family', 'Pick-up by 7pm'],
    hasInsurance: true,
    verificationStatus: 'approved',
    ownerId: 'mock',
    createdAt: null as any,
  },
  {
    id: 'creche-3',
    name: 'The Bird & Bunny Inn',
    city: 'Pune',
    area: 'Koregaon Park',
    petTypes: ['bird', 'rabbit', 'hamster', 'fish'],
    pricePerNight: 500,
    rating: 4.3,
    reviewCount: 47,
    verified: false,
    subscriptionTier: 'basic',
    capacity: 12,
    photos: [],
    description: 'Specialist small pet boarding. We have experience with exotic birds, bunnies, and small mammals. Safe, quiet and clean.',
    houseRules: ['Bring your pet\'s own food', 'No cats or dogs allowed', 'Advance booking required'],
    hasInsurance: false,
    verificationStatus: 'approved',
    ownerId: 'mock',
    createdAt: null as any,
  },
  {
    id: 'creche-4',
    name: 'Tail Waggers Home',
    city: 'Delhi',
    area: 'Vasant Kunj',
    petTypes: ['dog'],
    pricePerNight: 950,
    rating: 4.9,
    reviewCount: 203,
    verified: true,
    subscriptionTier: 'premium',
    capacity: 6,
    photos: [],
    description: 'Dog-only boarding in a spacious Delhi farmhouse. Daily walks, grooming sessions, and fresh home-cooked meals included.',
    houseRules: ['Dogs must be spayed/neutered or well-behaved', 'Vet records required', 'Socialisation assessment for first stay'],
    hasInsurance: true,
    verificationStatus: 'approved',
    ownerId: 'mock',
    createdAt: null as any,
  },
  {
    id: 'creche-5',
    name: 'Meow Manor',
    city: 'Bangalore',
    area: 'HSR Layout',
    petTypes: ['cat', 'rabbit'],
    pricePerNight: 700,
    rating: 3.8,
    reviewCount: 31,
    verified: false,
    subscriptionTier: 'basic',
    capacity: 10,
    photos: [],
    description: 'Cat-focused home boarding with separate rooms for shy cats. We understand feline needs and provide a calm environment.',
    houseRules: ['Indoor stay only', 'Must bring litter box and familiar toys', 'Minimum 2-night stay'],
    hasInsurance: false,
    verificationStatus: 'approved',
    ownerId: 'mock',
    createdAt: null as any,
  },
  {
    id: 'creche-6',
    name: 'Happy Paws Retreat',
    city: 'Mumbai',
    area: 'Powai',
    petTypes: ['dog', 'cat', 'bird', 'reptile', 'hamster'],
    pricePerNight: 2000,
    rating: 4.7,
    reviewCount: 156,
    verified: true,
    subscriptionTier: 'premium',
    capacity: 15,
    photos: [],
    description: 'Luxury multi-pet boarding facility in Powai. Dedicated staff for each pet, 24/7 monitoring, and spa grooming on request.',
    houseRules: ['All species welcome with prior consultation', 'Emergency vet on call', 'Photo updates every morning'],
    hasInsurance: true,
    verificationStatus: 'approved',
    ownerId: 'mock',
    createdAt: null as any,
  },
];

const ALL_PET_TYPES: PetType[] = ['dog', 'cat', 'bird', 'rabbit', 'fish', 'hamster', 'reptile', 'other'];
const CITIES = ['All Cities', 'Bangalore', 'Mumbai', 'Delhi', 'Pune'];

export default function CrechesPage() {
  const [cityFilter, setCityFilter] = useState('All Cities');
  const [petTypeFilter, setPetTypeFilter] = useState<PetType[]>([]);
  const [minRating, setMinRating] = useState(0);
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');

  const togglePetType = (type: PetType) => {
    setPetTypeFilter((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]
    );
  };

  const filtered = useMemo(() => {
    return MOCK_CRECHES.filter((c) => {
      if (cityFilter !== 'All Cities' && c.city !== cityFilter) return false;
      if (petTypeFilter.length > 0 && !petTypeFilter.some((t) => c.petTypes.includes(t))) return false;
      if (minRating > 0 && c.rating < minRating) return false;
      if (minPrice && c.pricePerNight < Number(minPrice)) return false;
      if (maxPrice && c.pricePerNight > Number(maxPrice)) return false;
      return true;
    });
  }, [cityFilter, petTypeFilter, minRating, minPrice, maxPrice]);

  const activeFilterCount = [
    cityFilter !== 'All Cities' ? 1 : 0,
    petTypeFilter.length,
    minRating > 0 ? 1 : 0,
    minPrice || maxPrice ? 1 : 0,
  ].reduce((a, b) => a + b, 0);

  const clearFilters = () => {
    setCityFilter('All Cities');
    setPetTypeFilter([]);
    setMinRating(0);
    setMinPrice('');
    setMaxPrice('');
  };

  return (
    <main className="min-h-screen bg-cream">
      {/* Page Header */}
      <div className="bg-bark px-6 py-10 border-b-4 border-amber">
        <div className="max-w-7xl mx-auto">
          <p className="font-body text-xs text-sand uppercase tracking-widest mb-2">
            Browse
          </p>
          <h1 className="font-display text-4xl text-cream">Find a Creche</h1>
          <p className="font-body text-sm text-muted mt-2">
            {MOCK_CRECHES.length} verified homes across India
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-10 flex flex-col lg:flex-row gap-8">
        {/* Sidebar Filters */}
        <aside className="lg:w-64 flex-shrink-0">
          <div
            className="bg-white border-2 border-bark p-6 sticky top-6"
            style={{ boxShadow: '4px 4px 0 #2C1A0E' }}
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-display text-lg text-bark">Filters</h2>
              {activeFilterCount > 0 && (
                <div className="flex items-center gap-2">
                  <span className="bg-amber border-2 border-bark text-bark font-body text-xs px-2 py-0.5 font-medium">
                    {activeFilterCount}
                  </span>
                  <button
                    onClick={clearFilters}
                    className="font-body text-xs text-muted hover:text-terracotta transition-colors"
                  >
                    Clear
                  </button>
                </div>
              )}
            </div>

            {/* City Filter */}
            <div className="mb-6">
              <p className="font-body text-xs text-muted uppercase tracking-wider mb-2">City</p>
              <div className="flex flex-col gap-1">
                {CITIES.map((city) => (
                  <button
                    key={city}
                    onClick={() => setCityFilter(city)}
                    className={`text-left font-body text-sm px-3 py-2 border-2 transition-colors ${
                      cityFilter === city
                        ? 'border-bark bg-amber text-bark'
                        : 'border-transparent text-muted hover:border-sand hover:bg-sand'
                    }`}
                  >
                    {city}
                  </button>
                ))}
              </div>
            </div>

            {/* Pet Type Filter */}
            <div className="mb-6">
              <p className="font-body text-xs text-muted uppercase tracking-wider mb-2">Pet Types</p>
              <div className="flex flex-wrap gap-1">
                {ALL_PET_TYPES.map((type) => {
                  const active = petTypeFilter.includes(type);
                  return (
                    <button
                      key={type}
                      onClick={() => togglePetType(type)}
                      className={`font-body text-xs capitalize px-2 py-1 border-2 border-bark transition-colors ${
                        active ? 'bg-sage text-white' : 'bg-white text-muted hover:bg-sand'
                      }`}
                    >
                      {type}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Rating Filter */}
            <div className="mb-6">
              <p className="font-body text-xs text-muted uppercase tracking-wider mb-2">
                Min Rating
              </p>
              <div className="flex gap-1">
                {[0, 3, 3.5, 4, 4.5].map((r) => (
                  <button
                    key={r}
                    onClick={() => setMinRating(r)}
                    className={`font-body text-xs px-2 py-1 border-2 border-bark transition-colors ${
                      minRating === r ? 'bg-amber text-bark' : 'bg-white text-muted hover:bg-sand'
                    }`}
                  >
                    {r === 0 ? 'Any' : `${r}★`}
                  </button>
                ))}
              </div>
            </div>

            {/* Price Range */}
            <div>
              <p className="font-body text-xs text-muted uppercase tracking-wider mb-2">
                Price / Night (₹)
              </p>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  value={minPrice}
                  onChange={(e) => setMinPrice(e.target.value)}
                  placeholder="Min"
                  className="w-full border-2 border-bark bg-cream font-body text-xs text-bark px-2 py-2 focus:outline-none focus:border-amber placeholder:text-muted"
                />
                <span className="text-muted font-body text-xs flex-shrink-0">to</span>
                <input
                  type="number"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(e.target.value)}
                  placeholder="Max"
                  className="w-full border-2 border-bark bg-cream font-body text-xs text-bark px-2 py-2 focus:outline-none focus:border-amber placeholder:text-muted"
                />
              </div>
            </div>
          </div>
        </aside>

        {/* Results */}
        <div className="flex-1 min-w-0">
          {/* Results header */}
          <div className="flex items-center justify-between mb-6">
            <p className="font-body text-sm text-muted">
              <span className="text-bark font-medium">{filtered.length}</span> creche{filtered.length !== 1 ? 's' : ''} found
            </p>
            {activeFilterCount > 0 && (
              <div className="flex items-center gap-2">
                <span className="font-body text-xs text-muted">Active filters:</span>
                <span
                  className="bg-amber border-2 border-bark text-bark font-body text-xs px-2 py-0.5"
                  style={{ boxShadow: '1px 1px 0 #2C1A0E' }}
                >
                  {activeFilterCount}
                </span>
              </div>
            )}
          </div>

          {filtered.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col items-center justify-center py-24 border-2 border-dashed border-sand bg-white"
            >
              <div
                className="w-16 h-16 bg-sand border-2 border-bark flex items-center justify-center mb-4"
                style={{ boxShadow: '2px 2px 0 #2C1A0E' }}
              >
                <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                  <circle cx="12" cy="12" r="8" stroke="#8A7A6A" strokeWidth="2"/>
                  <path d="M18.5 18.5L24 24" stroke="#8A7A6A" strokeWidth="2" strokeLinecap="round"/>
                  <path d="M9 12h6M12 9v6" stroke="#8A7A6A" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
              </div>
              <h3 className="font-display text-xl text-bark mb-2">No creches found</h3>
              <p className="font-body text-sm text-muted text-center max-w-xs mb-6">
                Try adjusting your filters to see more results.
              </p>
              <button
                onClick={clearFilters}
                className="bg-amber border-2 border-bark text-bark font-body text-sm px-5 py-2 hover:bg-bark hover:text-cream transition-colors"
                style={{ boxShadow: '2px 2px 0 #2C1A0E' }}
              >
                Clear All Filters
              </button>
            </motion.div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {filtered.map((creche, i) => (
                <motion.div
                  key={creche.id}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.07, duration: 0.3, ease: 'easeOut' }}
                >
                  <CrecheCard creche={creche} />
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
