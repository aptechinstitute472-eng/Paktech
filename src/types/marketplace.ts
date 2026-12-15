export type DeviceCategory = 'mobile' | 'laptop' | 'tablet' | 'computer' | 'smartwatch';

export type ConditionType = 'used' | 'new';

export type MarketplaceMode = 'browse' | 'inspection' | 'verified';

export type PtaStatus =
  | 'PTA Approved'
  | 'Non-PTA (Factory Unlocked)'
  | 'JV / Carrier Locked'
  | 'N/A (Exempt Device)';

export type CityName =
  | 'Lahore'
  | 'Karachi'
  | 'Islamabad'
  | 'Rawalpindi'
  | 'Faisalabad'
  | 'Multan';

export interface InspectionCheckItem {
  label: string;
  status: 'Pass' | 'Minor Note' | 'Replaced Original';
  detail: string;
}

export interface InspectionCategory {
  name: string;
  score: number; // out of 10
  checks: InspectionCheckItem[];
}

export interface InspectionReport {
  reportId: string;
  inspectedBy: string;
  inspectionCenter: string;
  inspectedAt: string;
  overallScore: number; // e.g., 9.5 out of 10
  grade: 'A+' | 'A' | 'B+';
  originalPartsVerified: boolean;
  waterSealIntact: boolean;
  imeiSerialMatched: boolean;
  categories: InspectionCategory[];
}

export interface DeviceListing {
  id: string;
  category: DeviceCategory;
  conditionType: ConditionType;
  brand: string;
  title: string;
  pricePkr: number;
  city: CityName;
  area: string;
  postedAt: string;
  imageUrl: string;
  storage: string;
  ramOrChip: string;
  batteryHealth: string; // e.g., "94% (112 Cycles)" or "100% (0 Cycles - Brand New)"
  ptaStatus: PtaStatus;
  conditionGrade: string; // e.g., "9.5/10" or "Brand New Sealed"
  accessories: string; // e.g., "Complete Box & Original Cable"
  warranty: string; // e.g., "Official AppleCare+ till Aug 2027"
  verifiedSeller: boolean;
  pakTechInspected: boolean;
  sellItForMe: boolean;
  sellerName: string;
  sellerPhone: string;
  imeiOrSerialMasked: string;
  description: string;
  inspectionReport?: InspectionReport;
}

export interface VerificationLookupResult {
  identifier: string;
  deviceType: DeviceCategory;
  modelName: string;
  ptaStatus: string;
  estimatedDutyPkr: string;
  lockStatus: string;
  blacklistStatus: string;
  warrantyStatus: string;
  verifiedAt: string;
  isClean: boolean;
}

export interface InspectionBooking {
  bookingId: string;
  mode: 'inspection' | 'sell_for_me';
  deviceType: DeviceCategory;
  deviceModel: string;
  city: CityName;
  serviceLocation: 'Home / Office Visit' | 'PakTech Inspection Lab';
  preferredDate: string;
  customerName: string;
  customerPhone: string;
  feePkr: number;
  createdAt: string;
}

export interface DeviceReview {
  id: string;
  listingId: string;
  reviewerName: string;
  reviewerCity: CityName;
  overallRating: number;
  sellerRating: number;
  conditionAccuracyRating: number;
  comment: string;
  createdAt: string;
  verifiedPurchase: boolean;
}

export interface ListingReviewStats {
  averageRating: number;
  avgSellerRating: number;
  avgConditionRating: number;
  reviewCount: number;
}

