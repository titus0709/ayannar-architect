
// Single source of truth for gallery categories.
// Used by the schema dropdown AND the gallery input in the Studio.
// Add a new category here and it appears everywhere.

export const GALLERY_CATEGORIES = [
  // EXISTING CATEGORIES
  "General Photo",
  "Vigraham",
  "Vaganam",
  "Compound Wall",
  "Small Temples",
  "Mandapam",
  "Interior",
  "Exterior",
  "Sculpture",
  "Kodimaram",
  "Restoration",
  "Details",
  "Other",

  // NEW CATEGORIES
  "Bommai Work",
  "Horse Mandapam",
  "Elephant Mandapam",
  "Mani Mandapam",
  "Kurinji Mandapam",
  "Yagasalai Mandapam",
  "Dhoori",
  "Seven Store Rajagopuram Bommai Work",
  "Three Store Rajagopuram Bommai Work",
  "Simmavaganam",
  "Surul Padi",
  "Theepasthamapam",
  "Door Work",

] as const

export const GALLERY_CATEGORY_OPTIONS = GALLERY_CATEGORIES.map((c) => ({
  title: c,
  value: c,
}))
