import { Timestamp } from "firebase/firestore";

export interface User {
  uid: string;
  email: string;
  displayName: string;
  role: "owner" | "creche" | "admin";
  createdAt: Timestamp;
  photoURL?: string;
}

export interface Creche {
  id: string;
  ownerId: string;
  name: string;
  description: string;
  city: string;
  area: string;
  address: string;
  petTypes: string[];
  capacity: number;
  pricePerNight: number;
  photos: string[];
  verified: boolean;
  verificationStatus: "pending_review" | "approved" | "rejected";
  vetReference?: string;
  hasInsurance: boolean;
  rating: number;
  reviewCount: number;
  subscriptionTier: "basic" | "featured" | "premium";
  houseRules: string[];
  createdAt: Timestamp;
}

export interface Booking {
  id: string;
  crecheId: string;
  crecheName?: string;
  ownerId: string;
  petIds: string[];
  checkIn: Timestamp;
  checkOut: Timestamp;
  nights: number;
  totalAmount: number;
  status: "pending" | "confirmed" | "completed" | "cancelled";
  paymentId?: string;
  createdAt: Timestamp;
}

export interface Pet {
  id: string;
  ownerId: string;
  name: string;
  species: string;
  breed: string;
  age: number;
  weight?: number;
  healthNotes: string;
  vaccinationRecords: string[];
  photoURL?: string;
  createdAt: Timestamp;
}

export interface Message {
  id: string;
  senderId: string;
  text: string;
  timestamp: Timestamp;
  read: boolean;
}

export interface Conversation {
  id: string;
  participantIds: string[];
  crecheId: string;
  crecheName: string;
  ownerName: string;
  lastMessage?: string;
  lastMessageAt?: Timestamp;
}

export interface Review {
  id: string;
  crecheId: string;
  bookingId: string;
  ownerId: string;
  ownerName: string;
  rating: number;
  text: string;
  createdAt: Timestamp;
}

export interface Application {
  id: string;
  crecheId: string;
  crecheName: string;
  ownerName: string;
  email: string;
  status: "pending_review" | "approved" | "rejected";
  submittedAt: Timestamp;
  reviewedAt?: Timestamp;
  reviewedBy?: string;
  notes?: string;
}

export type PetType =
  | "dog"
  | "cat"
  | "bird"
  | "rabbit"
  | "fish"
  | "hamster"
  | "reptile"
  | "other";

export const PET_TYPE_LABELS: Record<PetType, string> = {
  dog: "Dog",
  cat: "Cat",
  bird: "Bird",
  rabbit: "Rabbit",
  fish: "Fish",
  hamster: "Hamster",
  reptile: "Reptile",
  other: "Other",
};

export const PET_TYPE_ICONS: Record<PetType, string> = {
  dog: "🐕",
  cat: "🐈",
  bird: "🦜",
  rabbit: "🐇",
  fish: "🐟",
  hamster: "🐹",
  reptile: "🦎",
  other: "🐾",
};
