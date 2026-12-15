import { DeviceReview, ListingReviewStats } from '../types/marketplace';

export const INITIAL_REVIEWS: DeviceReview[] = [
  {
    id: 'REV-101',
    listingId: 'EPK-9041',
    reviewerName: 'Bilal Aslam',
    reviewerCity: 'Lahore',
    overallRating: 5,
    sellerRating: 5,
    conditionAccuracyRating: 5,
    comment:
      'Met at the Gulberg Elect.PK Lab. Battery health matched 96% on diagnostics, original water seal passed, and the seller had the FBR PTA receipt ready.',
    createdAt: '19 Nov 2026',
    verifiedPurchase: true,
  },
  {
    id: 'REV-102',
    listingId: 'EPK-9041',
    reviewerName: 'Saad Mahmood',
    reviewerCity: 'Lahore',
    overallRating: 4.5,
    sellerRating: 5,
    conditionAccuracyRating: 4,
    comment:
      'Seller was transparent about the tiny scuff near the charging port before I drove over. Smooth communication and genuine titanium frame.',
    createdAt: '15 Nov 2026',
    verifiedPurchase: false,
  },
  {
    id: 'REV-116',
    listingId: 'EPK-9054',
    reviewerName: 'Ayesha Siddiqui',
    reviewerCity: 'Islamabad',
    overallRating: 5,
    sellerRating: 5,
    conditionAccuracyRating: 5,
    comment:
      'iPad Pro M4 Tandem OLED is spotless and Apple Pencil Pro squeeze gestures worked right away. Cycle count was 29 exactly as listed.',
    createdAt: '21 Nov 2026',
    verifiedPurchase: true,
  },
  {
    id: 'REV-117',
    listingId: 'EPK-9055',
    reviewerName: 'Waqas Ahmad',
    reviewerCity: 'Lahore',
    overallRating: 5,
    sellerRating: 5,
    conditionAccuracyRating: 5,
    comment:
      'RigHouse built a super clean workstation—cable management is tidy, GPU stress temps stayed at 67C, and all sealed boxes were handed over.',
    createdAt: '22 Nov 2026',
    verifiedPurchase: true,
  },
  {
    id: 'REV-118',
    listingId: 'EPK-9056',
    reviewerName: 'Danish Qureshi',
    reviewerCity: 'Karachi',
    overallRating: 4.8,
    sellerRating: 5,
    conditionAccuracyRating: 4.5,
    comment:
      'Apple Watch Ultra 2 sapphire crystal is scratch-free and paired instantly after iCloud sign-out. Great meetup in DHA Phase 6.',
    createdAt: '20 Nov 2026',
    verifiedPurchase: true,
  },
  {
    id: 'REV-103',
    listingId: 'EPK-9050',
    reviewerName: 'Farhan Qazi',
    reviewerCity: 'Karachi',
    overallRating: 5,
    sellerRating: 5,
    conditionAccuracyRating: 5,
    comment:
      'Picked up a sealed S24 Ultra from Clifton Telecom earlier this month. Factory pull tabs were untouched and DIRBS PTA status verified instantly.',
    createdAt: '21 Nov 2026',
    verifiedPurchase: true,
  },
  {
    id: 'REV-104',
    listingId: 'EPK-9042',
    reviewerName: 'Hira Naeem',
    reviewerCity: 'Islamabad',
    overallRating: 5,
    sellerRating: 5,
    conditionAccuracyRating: 5,
    comment:
      'Zero keyboard shine and cycle count was exactly 42 as stated. Zainab shared Apple diagnostics ahead of meetup at F-7 Markaz.',
    createdAt: '20 Nov 2026',
    verifiedPurchase: true,
  },
  {
    id: 'REV-106',
    listingId: 'EPK-9051',
    reviewerName: 'Taha Javed',
    reviewerCity: 'Lahore',
    overallRating: 4.5,
    sellerRating: 4.5,
    conditionAccuracyRating: 5,
    comment:
      'Bought a sealed Non-PTA unit from this store last week. Unactivated serial checked out on Apple Coverage before opening.',
    createdAt: '18 Nov 2026',
    verifiedPurchase: true,
  },
  {
    id: 'REV-108',
    listingId: 'EPK-9044',
    reviewerName: 'Kashif Raza',
    reviewerCity: 'Lahore',
    overallRating: 4.5,
    sellerRating: 4.5,
    conditionAccuracyRating: 4.5,
    comment:
      'ThinkPad X1 Carbon chassis is clean with only minor palm-rest sheen as disclosed. BIOS is unlocked and SSD speed tested great.',
    createdAt: '18 Nov 2026',
    verifiedPurchase: true,
  },
  {
    id: 'REV-119',
    listingId: 'EPK-9059',
    reviewerName: 'Omer Jamil',
    reviewerCity: 'Islamabad',
    overallRating: 5,
    sellerRating: 5,
    conditionAccuracyRating: 5,
    comment:
      'Mac Studio M2 Max runs whisper-quiet under 4K ProRes export. StudioFrame staff let me test every Thunderbolt port before payment.',
    createdAt: '20 Nov 2026',
    verifiedPurchase: true,
  },
  {
    id: 'REV-110',
    listingId: 'EPK-9045',
    reviewerName: 'Rizwan Haider',
    reviewerCity: 'Rawalpindi',
    overallRating: 4.5,
    sellerRating: 5,
    conditionAccuracyRating: 4.5,
    comment:
      'Super clean Pixel 8 Pro, camera bar has zero scratches and OEM unlock toggle is active. Seller waited patiently during testing.',
    createdAt: '19 Nov 2026',
    verifiedPurchase: true,
  },
];

export function getListingReviewStats(
  listingId: string,
  allReviews: DeviceReview[]
): ListingReviewStats {
  const matching = allReviews.filter((r) => r.listingId === listingId);
  if (matching.length === 0) {
    return {
      averageRating: 0,
      avgSellerRating: 0,
      avgConditionRating: 0,
      reviewCount: 0,
    };
  }

  const totalOverall = matching.reduce((sum, r) => sum + r.overallRating, 0);
  const totalSeller = matching.reduce((sum, r) => sum + r.sellerRating, 0);
  const totalCondition = matching.reduce((sum, r) => sum + r.conditionAccuracyRating, 0);

  return {
    averageRating: Number((totalOverall / matching.length).toFixed(1)),
    avgSellerRating: Number((totalSeller / matching.length).toFixed(1)),
    avgConditionRating: Number((totalCondition / matching.length).toFixed(1)),
    reviewCount: matching.length,
  };
}
