// The Keeper's Last Light — render: the animation loop and the walking.
// Mara walks to a hotspot at once when clicked, then the action runs;
// the cursor and tooltip always say what answers back.

import { drawScene } from './scene.js';

export const WALK_SPEED = 420; // pixels per second — brisk, never a wait.

export function createRenderer(canvas) {
  return {
    canvas,
    ctx: canvas.getContext('2d'),
    hovered: null,
    focused: null,
    lastTime: 0,
  };
}

// Move Mara toward her target; returns true while she is still walking.
export function stepWalking(state, dtSeconds) {
  const distance = state.maraTargetX - state.maraX;
  if (Math.abs(distance) < 4) {
    state.maraX = state.maraTargetX;
    state.maraWalking = false;
    return false;
  }
  state.maraFacing = distance > 0 ? 1 : -1;
  state.maraWalking = true;
  const step = Math.sign(distance) * WALK_SPEED * dtSeconds;
  state.maraX = Math.abs(step) >= Math.abs(distance) ? state.maraTargetX : state.maraX + step;
  return true;
}

export function startRenderLoop(renderer, state) {
  function frame(now) {
    const dt = renderer.lastTime ? Math.min((now - renderer.lastTime) / 1000, 0.05) : 0.016;
    renderer.lastTime = now;
    stepWalking(state, dt);
    drawScene(renderer.ctx, state, now, renderer.hovered, renderer.focused);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

export function updateCursor(renderer, hotspot) {
  renderer.hovered = hotspot;
  const canvas = renderer.canvas;
  if (hotspot) {
    canvas.classList.add('hotspot');
    canvas.classList.remove('walk');
  } else {
    canvas.classList.remove('hotspot');
    canvas.classList.add('walk');
  }
}

export function updateTooltip(renderer, hotspot, mouseX, mouseY) {
  const tooltip = document.getElementById('tooltip');
  if (!hotspot) {
    tooltip.hidden = true;
    return;
  }
  tooltip.hidden = false;
  tooltip.textContent = `${hotspot.verb} — ${hotspot.label}`;
  tooltip.style.left = `${mouseX}px`;
  tooltip.style.top = `${mouseY}px`;
}

export function updateObjective(state, objectiveLine) {
  document.getElementById('objective-text').textContent = objectiveLine(state);
}
