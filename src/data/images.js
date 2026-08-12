// Curated photography used across the site.
// Each entry points to a hosted image with sizing params applied at render time.

const build = (id, w = 1200, q = 80) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=${q}`;

export const IMAGES = {
  hero: build("photo-1523050854058-8df90110c9f1", 1800, 80),
  heroSecondary: build("photo-1522202176988-66273c2fd55f", 900, 75),
  about: build("photo-1509062522246-3755977927d7", 1200, 80),
  aboutSecondary: build("photo-1580582932707-520aed937b7b", 700, 75),
  mentor: build("photo-1541339907198-e08756dedf3f", 900, 75),
  library: build("photo-1503676260728-1c00da094a0b", 1200, 78),
  campus: build("photo-1519389950473-47ba0277781c", 1200, 78),
  celebration: build("photo-1523240795612-9a054b0db644", 1400, 80),

  programs: {
    civilServices: build("photo-1524178232363-1fb2b075b655", 900, 75),
    statePcs: build("photo-1588072432836-e10032774350", 900, 75),
    bankingSsc: build("photo-1571260899304-425eee4c7efc", 900, 75),
    judiciary: build("photo-1544531585-9847b68c8c86", 900, 75),
  },

  achievers: build("photo-1591115765373-5207764f72e7", 1400, 78),

  admissions: build("photo-1427504494785-3a9ca7044f45", 1400, 78),
};
