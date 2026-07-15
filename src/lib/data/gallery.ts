export type GalleryImage = {
  caption: string;
  category: string;
};

// Placeholder entries — replace with real photos (office, team, events)
// once uploaded. Rendered as labelled placeholder tiles until then so the
// page never implies a real photo exists where one doesn't.
export const galleryImages: GalleryImage[] = [
  { caption: "Office", category: "Office" },
  { caption: "Team", category: "Team" },
  { caption: "Office", category: "Office" },
  { caption: "Event", category: "Events" },
  { caption: "Team", category: "Team" },
  { caption: "Event", category: "Events" },
  { caption: "Office", category: "Office" },
  { caption: "Team", category: "Team" },
];

export const galleryCategories: string[] = ["Office", "Team", "Events"];
