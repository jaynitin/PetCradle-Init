"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Button from "./ui/Button";
import { Input, Textarea } from "./ui/Input";
import Badge from "./ui/Badge";
import { Pet } from "@/lib/types";

interface PetProfileProps {
  pet: Pet;
  onEdit?: (pet: Pet) => void;
  onDelete?: (petId: string) => void;
}

const speciesEmoji: Record<string, string> = {
  dog: "🐕",
  cat: "🐈",
  bird: "🦜",
  rabbit: "🐇",
  fish: "🐟",
  hamster: "🐹",
  reptile: "🦎",
  other: "🐾",
};

export function PetCard({ pet, onEdit, onDelete }: PetProfileProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="bg-white border-2 border-bark shadow-hard">
      <div
        className="flex items-center justify-between p-4 cursor-pointer hover:bg-cream transition-colors"
        onClick={() => setExpanded(!expanded)}
      >
        <div className="flex items-center gap-3">
          <span className="text-3xl">
            {speciesEmoji[pet.species?.toLowerCase()] || "🐾"}
          </span>
          <div>
            <h3 className="font-display font-semibold text-bark text-base">
              {pet.name}
            </h3>
            <p className="text-xs text-muted font-body">
              {pet.species} · {pet.breed} · {pet.age}y
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {pet.vaccinationRecords?.length > 0 && (
            <Badge variant="sage">💉 Vaccinated</Badge>
          )}
          <span className="text-muted text-sm">{expanded ? "▲" : "▼"}</span>
        </div>
      </div>

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="px-4 pb-4 border-t-2 border-sand space-y-3 pt-3">
              {pet.healthNotes && (
                <div>
                  <p className="text-xs font-body uppercase tracking-widest text-muted mb-1">
                    Health Notes
                  </p>
                  <p className="text-sm font-body text-bark">{pet.healthNotes}</p>
                </div>
              )}
              {pet.weight && (
                <p className="text-xs font-body text-muted">
                  Weight: {pet.weight} kg
                </p>
              )}
              <div className="flex gap-2 pt-2">
                {onEdit && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      onEdit(pet);
                    }}
                  >
                    Edit
                  </Button>
                )}
                {onDelete && (
                  <Button
                    variant="danger"
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      onDelete(pet.id);
                    }}
                  >
                    Remove
                  </Button>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

interface AddPetFormProps {
  onAdd: (pet: Omit<Pet, "id" | "ownerId" | "createdAt">) => void;
  onCancel: () => void;
}

export function AddPetForm({ onAdd, onCancel }: AddPetFormProps) {
  const [form, setForm] = useState({
    name: "",
    species: "dog",
    breed: "",
    age: 0,
    weight: 0,
    healthNotes: "",
    vaccinationRecords: [] as string[],
    photoURL: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAdd(form);
  };

  return (
    <motion.form
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      onSubmit={handleSubmit}
      className="bg-sand border-2 border-bark shadow-hard p-5 space-y-4"
    >
      <h3 className="font-display font-semibold text-bark text-base">
        Add a Pet
      </h3>
      <div className="grid grid-cols-2 gap-3">
        <Input
          label="Pet Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
        />
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-body font-medium text-bark uppercase tracking-widest">
            Species
          </label>
          <select
            value={form.species}
            onChange={(e) => setForm({ ...form, species: e.target.value })}
            className="w-full bg-white border-2 border-bark px-3 py-2.5 text-sm font-body text-bark focus:outline-none focus:border-amber"
          >
            {Object.keys(speciesEmoji).map((s) => (
              <option key={s} value={s}>
                {speciesEmoji[s]} {s.charAt(0).toUpperCase() + s.slice(1)}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-3">
        <Input
          label="Breed"
          value={form.breed}
          onChange={(e) => setForm({ ...form, breed: e.target.value })}
        />
        <Input
          label="Age (years)"
          type="number"
          min={0}
          max={30}
          value={form.age}
          onChange={(e) => setForm({ ...form, age: Number(e.target.value) })}
        />
        <Input
          label="Weight (kg)"
          type="number"
          min={0}
          step={0.1}
          value={form.weight}
          onChange={(e) => setForm({ ...form, weight: Number(e.target.value) })}
        />
      </div>
      <Textarea
        label="Health Notes"
        rows={3}
        placeholder="Allergies, medications, dietary restrictions..."
        value={form.healthNotes}
        onChange={(e) => setForm({ ...form, healthNotes: e.target.value })}
      />
      <div className="flex gap-3 pt-2">
        <Button type="submit" variant="primary" size="md">
          Add Pet
        </Button>
        <Button type="button" variant="ghost" size="md" onClick={onCancel}>
          Cancel
        </Button>
      </div>
    </motion.form>
  );
}
