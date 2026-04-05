import type { Package } from "@/types";

export const packages: Package[] = [
  {
    slug: "penthouse-2-5",
    name: "Penthouse Package for 2-5 Guests",
    price: 8500,
    maxGuests: 5,
    highlight: "1 Bedroom Access",
    description:
      "Ideal for couples, small families, or a relaxed barkada stay with one bedroom access, shared living space, and scenic balcony time.",
    longDescription:
      "This penthouse package suits smaller groups who want the comfort of a fully furnished Tagaytay stay without taking on unused sleeping areas. It includes one air-conditioned bedroom, the air-conditioned living area, two scenic balconies, two clean bathrooms, kitchen access, board games, smart entertainment, and the easy Tagaytay breeze.",
    features: [
      "1 Bedroom Included",
      "Air-conditioned Living Area",
      "2 Scenic Balconies",
      "2 Bathrooms",
      "Kitchen Access",
      "65-inch Smart TV",
    ],
    images: ["/room_full_view.jpg", "/balcony_view.jpg", "/taal_view.jpg"],
  },
  {
    slug: "penthouse-6-7",
    name: "Penthouse Package for 6-7 Guests",
    price: 12000,
    maxGuests: 7,
    highlight: "2 Bedroom Access",
    description:
      "Built for larger families and barkadas who need more sleeping space while keeping the same shared penthouse comforts.",
    longDescription:
      "This mid-size package opens two bedrooms and gives guests room to spread out more comfortably. Along with the extra bedroom access, the stay includes the furnished living area, kitchen setup, board games, two scenic balconies, two clean bathrooms, streaming-ready smart TVs, and high-speed WiFi.",
    features: [
      "2 Bedrooms Included",
      "Living Area",
      "2 Scenic Balconies",
      "Board Games",
      "2 Bathrooms",
      "WiFi + Streaming",
    ],
    images: ["/sala_view.jpg", "/room_with_bed.jpg", "/dining.jpg"],
  },
  {
    slug: "penthouse-8-10",
    name: "Penthouse Package for 8-10 Guests",
    price: 15000,
    maxGuests: 10,
    highlight: "3 Bedroom Access",
    description:
      "The full penthouse setup for big family stays, celebrations, and friend-group weekends in Tagaytay.",
    longDescription:
      "For larger groups, this full package unlocks the three-bedroom penthouse experience. Guests enjoy the centralized penthouse unit, fully furnished common areas, smart entertainment with karaoke and streaming, kitchen essentials, two scenic balconies, two bathrooms, and broad views across Tagaytay.",
    features: [
      "3 Bedrooms Included",
      "Centralized Penthouse Unit",
      "360-degree View",
      "Karaoke + Smart TV",
      "24/7 Assistance",
      "Unlimited Coffee",
    ],
    images: ["/sala_view2.jpg", "/room.jpg", "/top_view2.jpg"],
  },
];

export const featuredPackages = packages.slice(0, 3);
