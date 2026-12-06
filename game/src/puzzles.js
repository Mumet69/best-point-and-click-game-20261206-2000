// The Keeper's Last Light — puzzles: the story's three small puzzles.
// Each one is solved from the story, not by combining everything with everything:
//   1. find the flint in the desk drawer,
//   2. strike the flint on the desk lantern so Bram trusts you with the key,
//   3. unlock the lamp-room door with the brass key and light the great lamp.
import { addToInventory, hasItem, bramLine, maraLine } from './state.js';

export function describeUse(state, hotspotId, itemId) {
  if (itemId === 'key' && hotspotId === 'door') return 'unlock';
  if (itemId === 'flint' && hotspotId === 'lantern') return 'light';
  if (itemId === 'oil' && hotspotId === 'lantern') return 'oil';
  if (itemId === 'note' && hotspotId === 'bram') return 'note';
  return 'wrong';
}

// Run a hotspot's action once Mara has walked up to it. Returns the dialogue
// lines to speak, in order, as { speaker, text } pairs.
export function useHotspot(state, hotspotId, itemId) {
  state.moves += 1;
  const lines = [];
  const say = (speaker, text) => lines.push({ speaker, text });

  if (itemId) {
    const use = describeUse(state, hotspotId, itemId);
    state.selectedItem = null;
    if (use === 'unlock') return unlockDoor(state, say, lines);
    if (use === 'light') return lightLantern(state, say, lines);
    if (use === 'oil') {
      say('Mara', 'The lantern already has oil in it. What it needs is a spark.');
      return lines;
    }
    if (use === 'note') {
      say('Bram', 'My own note, back in my face! "Light the lamp. Mind the wind." — well, mind it then.');
      return lines;
    }
    say('Mara', 'That does not work here.');
    return lines;
  }

  switch (hotspotId) {
    case 'bram': {
      say('Bram', bramLine(state));
      if (state.lanternLit && !state.bramGaveKey) {
        state.bramGaveKey = true;
        state.hasKey = true;
        addToInventory(state, 'key');
        say('Mara', 'The brass key! Thank you, Bram — I will not waste it.');
      }
      return lines;
    }
    case 'drawer': {
      if (!state.drawerOpened) {
        state.drawerOpened = true;
        state.hasFlint = true;
        addToInventory(state, 'flint');
        say('Mara', 'The drawer sticks... there! A flint striker, wrapped in oilcloth. Bram always did hide things well.');
      } else {
        say('Mara', 'Only dust and an old wick now. The flint is already in my satchel.');
      }
      return lines;
    }
    case 'lantern': {
      if (state.lanternLit) {
        say('Mara', 'The lantern burns steady and warm. It is the only light in the room besides the fire.');
        return lines;
      }
      if (state.hasFlint) return lightLantern(state, say, lines);
      say('Mara', 'The desk lantern. Its wick is trimmed and the oil is full — but I have nothing to light it with.');
      return lines;
    }
    case 'door': {
      if (state.doorUnlocked) {
        say('Mara', 'The lamp-room door stands open. The stairs wind up into the dark — and the great lamp waits.');
        return lines;
      }
      if (state.hasKey) return unlockDoor(state, say, lines);
      say('Mara', 'Locked. The lamp-room door, and the great lamp beyond it. Bram keeps the brass key — he will not hand it to just anyone.');
      return lines;
    }
    case 'window': {
      if (state.won) {
        say('Mara', 'Through the glass: the beam sweeps the water, and the ship turns safe toward the harbour lights.');
      } else {
        say('Mara', 'Rain hammers the glass. Out past the rocks a ship\u2019s lantern bobs in the dark — she is coming in, lamp or no lamp.');
      }
      return lines;
    }
    case 'fireplace': {
      say('Mara', 'The fire pops and sighs. It warms the room, but it cannot light a lamp on the cliff.');
      return lines;
    }
    case 'bookshelf': {
      if (state.won) {
        say('Mara', 'The logbook, last line in Bram\u2019s hand: "The light is lit. The ship is safe." Tonight I add my own line beneath it.');
      } else {
        say('Mara', 'The keeper\u2019s logbook. Every storm for forty years, in Bram\u2019s careful hand. The last page is blank — tonight\u2019s entry is mine to write.');
      }
      return lines;
    }
    default:
      say('Mara', maraLine(state));
      return lines;
  }
}

function lightLantern(state, say, lines) {
  if (state.lanternLit) {
    say('Mara', 'The lantern is already burning.');
    return lines;
  }
  if (!state.hasFlint) {
    say('Mara', 'I need a spark first — something to strike with.');
    return lines;
  }
  state.lanternLit = true;
  say('Mara', 'Flint on steel — once, twice — and the wick catches! Warm light spills across the desk.');
  say('Bram', 'You lit it! Ha! There is still a keeper in you. Here — take the brass key. The lamp-room door is yours now.');
  state.bramGaveKey = true;
  state.hasKey = true;
  addToInventory(state, 'key');
  say('Mara', 'The brass key! Thank you, Bram — I will not waste it.');
  return lines;
}

function unlockDoor(state, say, lines) {
  if (state.doorUnlocked) {
    say('Mara', 'The door is already open.');
    return lines;
  }
  if (!state.hasKey) {
    say('Mara', 'Locked fast. I need the brass key — and only Bram can give it.');
    return lines;
  }
  state.doorUnlocked = true;
  state.won = true;
  say('Mara', 'The brass key turns... the lamp-room door swings open!');
  say('Bram', 'Up you go, Mara. Light the great lamp — the ship is counting on us.');
  say('Mara', 'The great lamp roars to life, and its beam cuts through the storm. The ship turns toward the harbour. We did it.');
  return lines;
}
