// The Keeper's Last Light — main: wiring the whole game together.
// Mouse and keyboard play: click a hotspot and Mara walks there at once;
// Tab cycles the hotspots, Enter uses the focused one, 1-4 pick a satchel
// object, Esc closes the dialogue. A ?shot= value opens a fixed story state
// so the maker can photograph each moment of the night.

import { createGameState, addToInventory, objectiveLine } from './state.js';
import { HOTSPOTS, hotspotAt } from './hotspots.js';
import { useHotspot } from './puzzles.js';
import { queueDialogue, advanceDialogue, closeDialogue, showOpeningLine } from './dialogue.js';
import { renderInventory } from './inventory.js';
import { createRenderer, startRenderLoop, updateCursor, updateTooltip, updateObjective } from './render.js';
import { ensureAudio, playClick, playPickup, playSpark, playUnlock, playWinSwell } from './audio.js';

const canvas = document.getElementById('scene');
const state = createGameState();
const renderer = createRenderer(canvas);

let pendingAction = null;
let toastTimer = 0;

function showToast(text) {
  const toast = document.getElementById('toast');
  toast.textContent = text;
  toast.hidden = false;
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => { toast.hidden = true; }, 2600);
}

function refreshHud() {
  renderInventory(state, selectItem);
  updateObjective(state, objectiveLine);
}

function selectItem(itemId) {
  ensureAudio();
  playClick();
  state.selectedItem = state.selectedItem === itemId ? null : itemId;
  refreshHud();
  if (state.selectedItem) showToast(`Holding the ${itemId === 'key' ? 'Brass Key' : itemId}. Click where to use it.`);
}

function speakLines(lines) {
  queueDialogue(state, lines);
  refreshHud();
  if (state.lanternLit) playSpark();
  if (state.doorUnlocked) {
    playUnlock();
    playWinSwell();
    window.setTimeout(showEnding, 1400);
  }
}

function actOnHotspot(hotspot) {
  const itemId = state.selectedItem;
  const lines = useHotspot(state, hotspot.id, itemId);
  if (itemId === 'flint' || itemId === 'key') playPickup();
  speakLines(lines);
}

function clickHotspot(hotspot) {
  ensureAudio();
  playClick();
  if (state.dialogueOpen) advanceDialogue(state);
  state.maraTargetX = hotspot.walkToX;
  pendingAction = hotspot;
}

function canvasPoint(event) {
  const rect = canvas.getBoundingClientRect();
  const scaleX = canvas.width / rect.width;
  const scaleY = canvas.height / rect.height;
  return {
    x: (event.clientX - rect.left) * scaleX,
    y: (event.clientY - rect.top) * scaleY,
    cssX: event.clientX - rect.left,
    cssY: event.clientY - rect.top,
  };
}

canvas.addEventListener('mousemove', (event) => {
  const point = canvasPoint(event);
  const hotspot = hotspotAt(HOTSPOTS, point.x, point.y);
  updateCursor(renderer, hotspot);
  updateTooltip(renderer, hotspot, point.cssX, point.cssY);
});

canvas.addEventListener('mouseleave', () => {
  updateCursor(renderer, null);
  updateTooltip(renderer, null, 0, 0);
});

canvas.addEventListener('click', (event) => {
  const point = canvasPoint(event);
  const hotspot = hotspotAt(HOTSPOTS, point.x, point.y);
  if (hotspot) {
    clickHotspot(hotspot);
  } else if (state.dialogueOpen) {
    advanceDialogue(state);
  } else {
    // Clicking the floor just walks Mara there.
    state.maraTargetX = Math.max(60, Math.min(1220, point.x));
    pendingAction = null;
  }
});

document.getElementById('dialogue').addEventListener('click', () => advanceDialogue(state));

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    closeDialogue(state);
    state.selectedItem = null;
    refreshHud();
    return;
  }
  if (event.key === 'Enter' || event.key === ' ') {
    if (state.dialogueOpen) {
      advanceDialogue(state);
      event.preventDefault();
    } else if (renderer.focused) {
      clickHotspot(renderer.focused);
      event.preventDefault();
    }
    return;
  }
  if (event.key === 'Tab') {
    event.preventDefault();
    const index = renderer.focused ? HOTSPOTS.indexOf(renderer.focused) : -1;
    renderer.focused = HOTSPOTS[(index + 1) % HOTSPOTS.length];
    const hotspot = renderer.focused;
    state.maraTargetX = hotspot.walkToX;
    return;
  }
  const slot = Number.parseInt(event.key, 10);
  if (slot >= 1 && slot <= state.inventory.length) {
    selectItem(state.inventory[slot - 1]);
  }
});

document.getElementById('play-again').addEventListener('click', () => {
  window.location.href = window.location.pathname;
});

// Mara acts the moment she arrives at a hotspot.
function watchArrival() {
  if (pendingAction && !state.maraWalking && Math.abs(state.maraX - state.maraTargetX) < 4) {
    const hotspot = pendingAction;
    pendingAction = null;
    actOnHotspot(hotspot);
  }
  requestAnimationFrame(watchArrival);
}

function showEnding() {
  if (!state.won) return;
  const minutes = Math.max(1, Math.round((Date.now() - state.startedAt) / 60000));
  document.getElementById('ending-text').textContent =
    'The great lamp roars to life above the cottage, and its beam cuts through the storm. ' +
    'Out on the black water the ship turns toward the harbour lights — safe, because one apprentice ' +
    'found a spark, earned a key, and refused to let the night win.';
  document.getElementById('ending-stats').textContent =
    `Mara lit the lamp in ${state.moves} moves and about ${minutes} minute${minutes === 1 ? '' : 's'}. Bram is already writing tonight into the logbook.`;
  document.getElementById('ending').hidden = false;
}

// Fixed story states for the maker's screenshots (?shot=talk, ?shot=lit, ?shot=win).
// The game itself renders every one of these states; the parameter only chooses
// where in the story the photograph is taken.
function applyShotState(shot) {
  if (shot === 'talk') {
    queueDialogue(state, [
      { speaker: 'Bram', text: 'A flint! Good. Strike it on the desk lantern and we will have light to work by.' },
      { speaker: 'Mara', text: 'Flint. Now the lantern on the desk — one spark and we have light.' },
    ]);
    state.drawerOpened = true;
    state.hasFlint = true;
    addToInventory(state, 'flint');
    state.maraX = 580;
    state.maraTargetX = 580;
  } else if (shot === 'lit') {
    state.drawerOpened = true;
    state.hasFlint = true;
    state.lanternLit = true;
    state.bramGaveKey = true;
    state.hasKey = true;
    addToInventory(state, 'flint');
    addToInventory(state, 'key');
    state.maraX = 420;
    state.maraTargetX = 420;
    queueDialogue(state, [
      { speaker: 'Bram', text: 'You lit it! Ha! There is still a keeper in you. Here — take the brass key. The lamp-room door is yours now.' },
    ]);
  } else if (shot === 'win') {
    state.drawerOpened = true;
    state.hasFlint = true;
    state.lanternLit = true;
    state.bramGaveKey = true;
    state.hasKey = true;
    state.doorUnlocked = true;
    state.won = true;
    state.moves = 7;
    addToInventory(state, 'flint');
    addToInventory(state, 'key');
    state.maraX = 1010;
    state.maraTargetX = 1010;
    showEnding();
  }
}

// Report page errors into the document title so a headless play-test can see them.
window.addEventListener('error', (event) => {
  document.title = `ERROR: ${event.message}`;
});

// Boot.
refreshHud();
startRenderLoop(renderer, state);
watchArrival();
const shot = new URLSearchParams(window.location.search).get('shot');
if (shot) {
  applyShotState(shot);
} else {
  showOpeningLine(state);
}
refreshHud();
