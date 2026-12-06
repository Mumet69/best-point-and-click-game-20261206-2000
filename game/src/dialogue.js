// The Keeper's Last Light — dialogue: the spoken lines at the bottom of the screen.
// Lines arrive in a queue; one shows at a time until the player clicks or presses Enter.

export function createDialogue() {
  return {
    box: document.getElementById('dialogue'),
    speakerEl: document.getElementById('speaker'),
    textEl: document.getElementById('dialogue-text'),
  };
}

export function queueDialogue(state, lines) {
  for (const line of lines) state.dialogueQueue.push(line);
  if (!state.dialogueOpen) advanceDialogue(state);
}

export function advanceDialogue(state) {
  const box = document.getElementById('dialogue');
  const speakerEl = document.getElementById('speaker');
  const textEl = document.getElementById('dialogue-text');
  const next = state.dialogueQueue.shift();
  if (!next) {
    state.dialogueOpen = false;
    box.hidden = true;
    return false;
  }
  state.dialogueOpen = true;
  state.dialogueSpeaker = next.speaker;
  state.dialogueText = next.text;
  speakerEl.textContent = next.speaker;
  textEl.textContent = next.text;
  box.hidden = false;
  return true;
}

export function closeDialogue(state) {
  state.dialogueQueue.length = 0;
  state.dialogueOpen = false;
  document.getElementById('dialogue').hidden = true;
}

export function showOpeningLine(state) {
  queueDialogue(state, [
    { speaker: 'Bram', text: 'Mara! The great lamp is dark and a ship is coming in with the tide. We need light — oil we have, but a spark we do not.' },
  ]);
}
