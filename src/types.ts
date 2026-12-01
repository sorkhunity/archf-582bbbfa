export type UserPersonaType = 'sara' | 'arash' | 'kamran';

export interface FamilyPulseData {
  id?: string;
  modernVsTraditional: number; // 0 to 100
  minimalVsCozy: number; // 0 to 100
  colorVibe: 'warm' | 'neutral' | 'bold' | 'earthy';
  budgetToman: number; // in Tomans e.g. 500,000,000 (500 million Toman)
  familyMembersCount: number;
  priorities: string[];
}

export interface DesignStyle {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  image: string;
  matchScore: number;
  estimatedCostPerSqm: number; // Toman per sqm
  keyMaterials: string[];
  colorPalette: string[];
}

export interface MaterialOption {
  id: string;
  category: 'flooring' | 'wall' | 'cabinet' | 'fabric';
  name: string;
  priceDeltaPerSqm: number;
  colorHex: string;
  image?: string;
}

export interface ProjectData {
  id?: string;
  title: string;
  persona: UserPersonaType;
  clientName: string;
  propertyType: 'apartment' | 'villa' | 'commercial';
  areaSqm: number;
  budgetToman: number;
  selectedStyleId: string;
  floorPlanName?: string;
  spacePhotoUrl?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface PricingPlan {
  id: string;
  name: string;
  priceMonthly: string;
  priceValue: number;
  description: string;
  features: string[];
  popular?: boolean;
  ctaText: string;
}
