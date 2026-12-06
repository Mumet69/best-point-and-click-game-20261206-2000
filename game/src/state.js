// The Keeper's Last Light — game state: flags, inventory and the story's memory.
// Bram the keeper remembers what Mara has done, so his lines change as the night goes on.

export const ITEMS = {
  oil: { id: 'oil', name: 'Oil Flask', blurb: 'Lamp oil, half full. Smells of whale and rain.' },
  note: { id: 'note', name: "Bram's Note", blurb: '"Light the lamp. Mind the wind. — B."' },
  flint: { id: 'flint', name: 'Flint Striker', blurb: 'A grey flint and a steel striker. One good spark.' },
  key: { id: 'key', name: 'Brass Key', blurb: 'Warm from Bram\u2019s pocket. Fits the lamp-room door.' },
};

export function createGameState() {
  return {
    // Where Mara stands and walks.
    maraX: 640,
    maraTargetX: 640,
    maraFacing: -1,
    maraWalking: false,
    walkBob: 0,
    // Story flags — the puzzles, in order.
    drawerOpened: false,
    hasFlint: false,
    lanternLit: false,
    bramGaveKey: false,
    hasKey: false,
    doorUnlocked: false,
    won: false,
    // Inventory: the satchel starts with two objects, as the story demands.
    inventory: ['oil', 'note'],
    selectedItem: null,
    // Dialogue queue and the line currently on screen.
    dialogueQueue: [],
    dialogueOpen: false,
    dialogueSpeaker: '',
    dialogueText: '',
    // Endings and counters, for the win screen and the objective line.
    moves: 0,
    startedAt: Date.now(),
  };
}

export function addToInventory(state, itemId) {
  if (!state.inventory.includes(itemId)) state.inventory.push(itemId);
}

export function hasItem(state, itemId) {
  return state.inventory.includes(itemId);
}

// What Bram says depends on what Mara has already done — he remembers.
export function bramLine(state) {
  if (state.won) return 'There she burns, Mara. The finest light on this coast — and you lit her.';
  if (state.doorUnlocked) return 'Up you go, then. Mind the last step, it creaks like my knees.';
  if (state.bramGaveKey) {
    return 'The brass key, Mara — the lamp-room door, top of the stairs. The ship will not wait for us.';
  }
  if (state.lanternLit) {
    return 'You lit it! Ha! There is still a keeper in you. Here — take the brass key. The lamp-room door is yours now.';
  }
  if (state.hasFlint) {
    return 'A flint! Good. Strike it on the desk lantern and we will have light to work by.';
  }
  if (state.drawerOpened) {
    return 'The drawer? I keep my flint in there, when my hands remember where they put it.';
  }
  return 'Mara! The great lamp is dark and a ship is coming in with the tide. We need light — oil we have, but a spark we do not.';
}

export function maraLine(state) {
  if (state.lanternLit && !state.bramGaveKey) return 'It burns! Bram, look — the lantern is lit.';
  if (state.hasFlint && !state.lanternLit) return 'Flint. Now the lantern on the desk — one spark and we have light.';
  if (state.drawerOpened && !state.hasFlint) return 'Something in the drawer... a flint striker!';
  return 'The lamp is dark, the sea is rising, and Bram is counting on me.';
}

export function objectiveLine(state) {
  if (state.won) return 'The light is lit — the ship is safe.';
  if (state.doorUnlocked) return 'Climb to the lamp room and light the great lamp.';
  if (state.bramGaveKey) return 'Unlock the lamp-room door with the brass key.';
  if (state.lanternLit) return 'Talk to Bram — he has something for you.';
  if (state.hasFlint) return 'Strike the flint on the desk lantern.';
  if (state.drawerOpened) return 'Take the flint from the drawer.';
  return 'Find a spark — search the desk drawer.';
}
