// The Keeper's Last Light — hotspots: the clickable things in the cottage.
// Each hotspot knows where it sits in the scene, what the cursor calls it,
// where Mara walks to use it, and what happens when she gets there.

export const HOTSPOTS = [
  {
    id: 'bram',
    label: 'Talk to Bram',
    verb: 'Talk',
    x: 268, y: 330, w: 110, h: 290,
    walkToX: 420,
    glowX: 323, glowY: 430, glowR: 92,
    tagX: 323, tagY: 300,
  },
  {
    id: 'lantern',
    label: 'Desk Lantern',
    verb: 'Use',
    x: 520, y: 380, w: 110, h: 110,
    walkToX: 590,
    glowX: 575, glowY: 420, glowR: 62,
    tagX: 575, tagY: 358,
  },
  {
    id: 'drawer',
    label: 'Desk Drawer',
    verb: 'Open',
    x: 470, y: 500, w: 220, h: 90,
    walkToX: 580,
    glowX: 580, glowY: 545, glowR: 78,
    tagX: 580, tagY: 486,
  },
  {
    id: 'door',
    label: 'Lamp-Room Door',
    verb: 'Open',
    x: 1010, y: 210, w: 180, h: 410,
    walkToX: 1010,
    glowX: 1100, glowY: 400, glowR: 110,
    tagX: 1100, tagY: 186,
  },
  {
    id: 'window',
    label: 'Storm Window',
    verb: 'Look',
    x: 480, y: 60, w: 320, h: 240,
    walkToX: 640,
    glowX: 640, glowY: 180, glowR: 120,
    tagX: 640, tagY: 44,
  },
  {
    id: 'fireplace',
    label: 'Fireplace',
    verb: 'Look',
    x: 60, y: 300, w: 200, h: 260,
    walkToX: 300,
    glowX: 160, glowY: 430, glowR: 100,
    tagX: 160, tagY: 286,
  },
  {
    id: 'bookshelf',
    label: 'Keeper\u2019s Logbook',
    verb: 'Read',
    x: 820, y: 240, w: 150, h: 300,
    walkToX: 880,
    glowX: 895, glowY: 380, glowR: 90,
    tagX: 895, tagY: 224,
  },
];

export function hotspotAt(hotspots, x, y) {
  for (const hotspot of hotspots) {
    if (x >= hotspot.x && x <= hotspot.x + hotspot.w &&
        y >= hotspot.y && y <= hotspot.y + hotspot.h) {
      return hotspot;
    }
  }
  return null;
}

export function hotspotById(id) {
  return HOTSPOTS.find((hotspot) => hotspot.id === id) || null;
}
