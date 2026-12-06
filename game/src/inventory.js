// The Keeper's Last Light — inventory: the satchel strip along the bottom.
// Each object gets a small canvas icon drawn by hand, a name, and a click to select it.

import { ITEMS } from './state.js';

export const SLOT_COUNT = 4;

export function renderInventory(state, onSelect) {
  const slotsEl = document.getElementById('inventory-slots');
  slotsEl.innerHTML = '';
  for (let i = 0; i < SLOT_COUNT; i += 1) {
    const slot = document.createElement('div');
    slot.className = 'slot';
    const itemId = state.inventory[i];
    if (itemId) {
      const item = ITEMS[itemId];
      const icon = document.createElement('canvas');
      icon.width = 68;
      icon.height = 68;
      drawItemIcon(icon.getContext('2d'), itemId);
      const name = document.createElement('div');
      name.className = 'slot-name';
      name.textContent = item.name;
      slot.appendChild(icon);
      slot.appendChild(name);
      slot.title = item.blurb;
      if (state.selectedItem === itemId) slot.classList.add('selected');
      slot.addEventListener('click', () => onSelect(itemId));
    } else {
      slot.classList.add('empty');
    }
    slotsEl.appendChild(slot);
  }
}

// Every icon is drawn with plain canvas paths — no image files, no network.
export function drawItemIcon(ctx, itemId) {
  ctx.clearRect(0, 0, 68, 68);
  ctx.lineWidth = 3;
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  if (itemId === 'oil') {
    ctx.fillStyle = '#7a5a2e';
    ctx.strokeStyle = '#e8c37a';
    ctx.beginPath();
    ctx.moveTo(28, 14);
    ctx.lineTo(40, 14);
    ctx.lineTo(40, 22);
    ctx.lineTo(48, 30);
    ctx.lineTo(48, 54);
    ctx.lineTo(20, 54);
    ctx.lineTo(20, 30);
    ctx.lineTo(28, 22);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#e8a33d';
    ctx.beginPath();
    ctx.moveTo(24, 40);
    ctx.lineTo(44, 40);
    ctx.lineTo(44, 50);
    ctx.lineTo(24, 50);
    ctx.closePath();
    ctx.fill();
  } else if (itemId === 'note') {
    ctx.fillStyle = '#f3e7c8';
    ctx.strokeStyle = '#8a6a35';
    ctx.beginPath();
    ctx.rect(16, 10, 36, 48);
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = '#5a4632';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(22, 22); ctx.lineTo(46, 22);
    ctx.moveTo(22, 30); ctx.lineTo(46, 30);
    ctx.moveTo(22, 38); ctx.lineTo(40, 38);
    ctx.moveTo(22, 46); ctx.lineTo(46, 46);
    ctx.stroke();
  } else if (itemId === 'flint') {
    ctx.fillStyle = '#8d929e';
    ctx.strokeStyle = '#d7dae0';
    ctx.beginPath();
    ctx.moveTo(14, 44);
    ctx.lineTo(26, 18);
    ctx.lineTo(44, 14);
    ctx.lineTo(54, 34);
    ctx.lineTo(40, 52);
    ctx.lineTo(22, 52);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = '#ffd97a';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(50, 16); ctx.lineTo(58, 8);
    ctx.moveTo(56, 24); ctx.lineTo(62, 20);
    ctx.moveTo(44, 10); ctx.lineTo(46, 4);
    ctx.stroke();
  } else if (itemId === 'key') {
    ctx.strokeStyle = '#ffd97a';
    ctx.fillStyle = '#c9962e';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(24, 24, 11, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(33, 33);
    ctx.lineTo(54, 54);
    ctx.stroke();
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(46, 46); ctx.lineTo(52, 40);
    ctx.moveTo(52, 52); ctx.lineTo(58, 46);
    ctx.stroke();
  }
}
