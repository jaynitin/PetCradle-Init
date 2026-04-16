'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { db } from '@/lib/firebase';

const PET_TYPES = ['dog', 'cat', 'bird', 'rabbit', 'fish', 'hamster', 'reptile', 'other'] as const;
type PetType = typeof PET_TYPES[number];

interface FormData {
  // Step 1
  name: string;
  city: string;
  area: string;
  address: string;
  description: string;
  // Step 2
  capacity: string;
  petTypes: PetType[];
  pricePerNight: string;
  // Step 3
  houseRules: string;
  vetReference: string;
  hasInsurance: boolean;
}

const initialForm: FormData = {
  name: '',
  city: '',
  area: '',
  address: '',
  description: '',
  capacity: '',
  petTypes: [],
  pricePerNight: '',
  houseRules: '',
  vetReference: '',
  hasInsurance: false,
};

const STEPS = ['Business Details', 'Capacity & Pets', 'House Rules', 'Review & Submit'];

export default function CrecheOnboardingPage() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState(1);
  const [form, setForm] = useState<FormData>(initialForm);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const goTo = (next: number) => {
    setDirection(next > step ? 1 : -1);
    setStep(next);
  };

  const updateField = <K extends keyof FormData>(key: K, value: FormData[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const togglePetType = (type: PetType) => {
    setForm((prev) => ({
      ...prev,
      petTypes: prev.petTypes.includes(type)
        ? prev.petTypes.filter((t) => t !== type)
        : [...prev.petTypes, type],
    }));
  };

  const handleSubmit = async () => {
    setLoading(true);
    setError('');
    try {
      await addDoc(collection(db, 'creches'), {
        name: form.name,
        city: form.city,
        area: form.area,
        address: form.address,
        description: form.description,
        capacity: Number(form.capacity),
        petTypes: form.petTypes,
        pricePerNight: Number(form.pricePerNight),
        houseRules: form.houseRules.split('\n').filter(Boolean),
        vetReference: form.vetReference,
        hasInsurance: form.hasInsurance,
        verificationStatus: 'pending_review',
        rating: 0,
        reviewCount: 0,
        verified: false,
        photos: [],
        createdAt: serverTimestamp(),
      });
      router.push('/dashboard/creche');
    } catch (err: any) {
      setError(err.message ?? 'Failed to submit. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const variants = {
    enter: (dir: number) => ({ x: dir > 0 ? 60 : -60, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir: number) => ({ x: dir > 0 ? -60 : 60, opacity: 0 }),
  };

  return (
    <main className="min-h-screen bg-cream px-4 py-12">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="mb-10">
          <p className="font-body text-xs text-muted uppercase tracking-widest mb-2">
            PetCradle — Creche Registration
          </p>
          <h1 className="font-display text-3xl text-bark">
            Set up your creche
          </h1>
        </div>

        {/* Progress */}
        <div className="mb-10">
          <div className="flex items-center gap-0">
            {STEPS.map((label, i) => (
              <div key={i} className="flex items-center flex-1 last:flex-none">
                <div className="flex flex-col items-center">
                  <div
                    className={`w-8 h-8 border-2 border-bark flex items-center justify-center font-body text-xs font-medium transition-colors ${
                      i < step
                        ? 'bg-sage text-white'
                        : i === step
                        ? 'bg-amber text-bark'
                        : 'bg-white text-muted'
                    }`}
                  >
                    {i < step ? (
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                        <path d="M2 6l3 3 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    ) : (
                      i + 1
                    )}
                  </div>
                  <span className={`font-body text-xs mt-1 whitespace-nowrap ${i === step ? 'text-bark' : 'text-muted'}`}>
                    {label}
                  </span>
                </div>
                {i < STEPS.length - 1 && (
                  <div className={`flex-1 h-0.5 mx-1 mb-4 transition-colors ${i < step ? 'bg-sage' : 'bg-sand'}`} />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Card */}
        <div
          className="bg-white border-2 border-bark overflow-hidden"
          style={{ boxShadow: '4px 4px 0 #2C1A0E' }}
        >
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={step}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.22, ease: 'easeInOut' }}
              className="p-8"
            >
              {step === 0 && (
                <Step1 form={form} update={updateField} />
              )}
              {step === 1 && (
                <Step2 form={form} update={updateField} togglePet={togglePetType} />
              )}
              {step === 2 && (
                <Step3 form={form} update={updateField} />
              )}
              {step === 3 && (
                <Step4 form={form} error={error} />
              )}
            </motion.div>
          </AnimatePresence>

          {/* Footer nav */}
          <div className="px-8 pb-8 flex items-center justify-between">
            <button
              onClick={() => goTo(step - 1)}
              disabled={step === 0}
              className="font-body text-sm text-muted hover:text-bark disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
            >
              ← Back
            </button>
            {step < 3 ? (
              <button
                onClick={() => goTo(step + 1)}
                className="bg-amber border-2 border-bark text-bark font-body text-sm px-6 py-2 hover:bg-bark hover:text-cream transition-colors"
                style={{ boxShadow: '2px 2px 0 #2C1A0E' }}
              >
                Continue →
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                disabled={loading}
                className="bg-sage border-2 border-bark text-white font-body text-sm px-6 py-2 hover:bg-bark transition-colors disabled:opacity-50"
                style={{ boxShadow: '2px 2px 0 #2C1A0E' }}
              >
                {loading ? 'Submitting...' : 'Submit Application'}
              </button>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}

// ---- Step Components ----

function FieldLabel({ children }: { children: React.ReactNode }) {
  return (
    <label className="font-body text-xs text-muted uppercase tracking-wider block mb-1">
      {children}
    </label>
  );
}

function TextInput({
  value,
  onChange,
  placeholder,
  type = 'text',
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
}) {
  return (
    <input
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className="w-full border-2 border-bark bg-cream font-body text-sm text-bark px-3 py-2 focus:outline-none focus:border-amber placeholder:text-muted"
    />
  );
}

function Step1({
  form,
  update,
}: {
  form: FormData;
  update: <K extends keyof FormData>(k: K, v: FormData[K]) => void;
}) {
  return (
    <div className="space-y-5">
      <h2 className="font-display text-xl text-bark mb-6">Business Details</h2>
      <div>
        <FieldLabel>Creche Name</FieldLabel>
        <TextInput value={form.name} onChange={(v) => update('name', v)} placeholder="Pawsome Haven" />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <FieldLabel>City</FieldLabel>
          <TextInput value={form.city} onChange={(v) => update('city', v)} placeholder="Bangalore" />
        </div>
        <div>
          <FieldLabel>Area / Neighbourhood</FieldLabel>
          <TextInput value={form.area} onChange={(v) => update('area', v)} placeholder="Koramangala" />
        </div>
      </div>
      <div>
        <FieldLabel>Full Address</FieldLabel>
        <TextInput value={form.address} onChange={(v) => update('address', v)} placeholder="123, 5th Cross, Indiranagar..." />
      </div>
      <div>
        <FieldLabel>Description</FieldLabel>
        <textarea
          value={form.description}
          onChange={(e) => update('description', e.target.value)}
          placeholder="Tell pet owners about your creche, your home environment, experience..."
          rows={4}
          className="w-full border-2 border-bark bg-cream font-body text-sm text-bark px-3 py-2 focus:outline-none focus:border-amber placeholder:text-muted resize-none"
        />
      </div>
    </div>
  );
}

function Step2({
  form,
  update,
  togglePet,
}: {
  form: FormData;
  update: <K extends keyof FormData>(k: K, v: FormData[K]) => void;
  togglePet: (t: PetType) => void;
}) {
  return (
    <div className="space-y-5">
      <h2 className="font-display text-xl text-bark mb-6">Capacity & Pet Types</h2>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <FieldLabel>Max Capacity (pets)</FieldLabel>
          <TextInput
            type="number"
            value={form.capacity}
            onChange={(v) => update('capacity', v)}
            placeholder="5"
          />
        </div>
        <div>
          <FieldLabel>Price Per Night (₹)</FieldLabel>
          <TextInput
            type="number"
            value={form.pricePerNight}
            onChange={(v) => update('pricePerNight', v)}
            placeholder="800"
          />
        </div>
      </div>
      <div>
        <FieldLabel>Pet Types Accepted</FieldLabel>
        <div className="grid grid-cols-4 gap-2 mt-2">
          {PET_TYPES.map((type) => {
            const checked = form.petTypes.includes(type);
            return (
              <button
                key={type}
                type="button"
                onClick={() => togglePet(type)}
                className={`border-2 border-bark py-2 px-3 font-body text-xs capitalize transition-colors ${
                  checked ? 'bg-amber text-bark' : 'bg-white text-muted hover:bg-sand'
                }`}
              >
                {type}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function Step3({
  form,
  update,
}: {
  form: FormData;
  update: <K extends keyof FormData>(k: K, v: FormData[K]) => void;
}) {
  return (
    <div className="space-y-5">
      <h2 className="font-display text-xl text-bark mb-6">House Rules & References</h2>
      <div>
        <FieldLabel>House Rules (one per line)</FieldLabel>
        <textarea
          value={form.houseRules}
          onChange={(e) => update('houseRules', e.target.value)}
          placeholder={`No aggressive breeds without prior notice\nPets must be vaccinated\nDrop-off time: 8am–10am`}
          rows={5}
          className="w-full border-2 border-bark bg-cream font-body text-sm text-bark px-3 py-2 focus:outline-none focus:border-amber placeholder:text-muted resize-none"
        />
      </div>
      <div>
        <FieldLabel>Vet Reference Contact</FieldLabel>
        <TextInput
          value={form.vetReference}
          onChange={(v) => update('vetReference', v)}
          placeholder="Dr. Sharma — +91 98765 43210"
        />
      </div>
      <div className="flex items-start gap-3 pt-2">
        <button
          type="button"
          onClick={() => update('hasInsurance', !form.hasInsurance)}
          className={`mt-0.5 w-5 h-5 border-2 border-bark flex items-center justify-center flex-shrink-0 transition-colors ${
            form.hasInsurance ? 'bg-sage' : 'bg-white'
          }`}
        >
          {form.hasInsurance && (
            <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
              <path d="M1.5 5l2.5 2.5 4.5-4.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          )}
        </button>
        <div>
          <p className="font-body text-sm text-bark">I have pet care insurance</p>
          <p className="font-body text-xs text-muted mt-0.5">
            Verified insurance increases your chances of getting bookings.
          </p>
        </div>
      </div>
    </div>
  );
}

function Step4({ form, error }: { form: FormData; error: string }) {
  const rows: [string, string][] = [
    ['Creche Name', form.name || '—'],
    ['Location', [form.area, form.city].filter(Boolean).join(', ') || '—'],
    ['Address', form.address || '—'],
    ['Capacity', form.capacity ? `${form.capacity} pets` : '—'],
    ['Pet Types', form.petTypes.length ? form.petTypes.join(', ') : '—'],
    ['Price Per Night', form.pricePerNight ? `₹${form.pricePerNight}` : '—'],
    ['Vet Reference', form.vetReference || '—'],
    ['Insurance', form.hasInsurance ? 'Yes' : 'No'],
  ];

  return (
    <div>
      <h2 className="font-display text-xl text-bark mb-2">Review your application</h2>
      <p className="font-body text-xs text-muted mb-6">
        Your creche will be listed as pending while our team reviews your details. This usually takes 24–48 hours.
      </p>
      <div className="border-2 border-bark divide-y-2 divide-sand">
        {rows.map(([label, value]) => (
          <div key={label} className="flex px-4 py-3 gap-4">
            <span className="font-body text-xs text-muted uppercase tracking-wider w-36 flex-shrink-0 pt-0.5">
              {label}
            </span>
            <span className="font-body text-sm text-bark capitalize">{value}</span>
          </div>
        ))}
      </div>
      {form.houseRules && (
        <div className="mt-4 border-2 border-bark p-4">
          <p className="font-body text-xs text-muted uppercase tracking-wider mb-2">House Rules</p>
          <ul className="space-y-1">
            {form.houseRules.split('\n').filter(Boolean).map((rule, i) => (
              <li key={i} className="font-body text-sm text-bark flex gap-2">
                <span className="text-amber">—</span>
                {rule}
              </li>
            ))}
          </ul>
        </div>
      )}
      {form.description && (
        <div className="mt-4 border-2 border-bark p-4">
          <p className="font-body text-xs text-muted uppercase tracking-wider mb-2">Description</p>
          <p className="font-body text-sm text-bark">{form.description}</p>
        </div>
      )}
      {error && (
        <p className="mt-4 font-body text-xs text-terracotta border border-terracotta bg-cream px-3 py-2">
          {error}
        </p>
      )}
    </div>
  );
}
