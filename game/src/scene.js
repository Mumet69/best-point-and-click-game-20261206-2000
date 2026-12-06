// The Keeper's Last Light — scene: the cottage interior, painted with canvas 2D.
// One room, one stormy dusk outside the window, two people in it: Mara the
// apprentice and old Bram the keeper. Everything is drawn, nothing is loaded.

import { HOTSPOTS } from './hotspots.js';

export function drawScene(ctx, state, time, hovered, focused) {
  drawWallsAndFloor(ctx);
  drawWindow(ctx, state, time);
  drawBookshelf(ctx);
  drawFireplace(ctx, time);
  drawRug(ctx);
  drawDesk(ctx, state, time);
  drawDoor(ctx, state, time);
  drawBram(ctx, state, time);
  drawMara(ctx, state, time);
  drawHotspotGlows(ctx, state, time, hovered, focused);
}

function drawWallsAndFloor(ctx) {
  // Warm wooden wall, plank by plank.
  const wall = ctx.createLinearGradient(0, 0, 0, 640);
  wall.addColorStop(0, '#4a3421');
  wall.addColorStop(1, '#332312');
  ctx.fillStyle = wall;
  ctx.fillRect(0, 0, 1280, 640);
  ctx.strokeStyle = 'rgba(0,0,0,0.25)';
  ctx.lineWidth = 2;
  for (let y = 40; y < 640; y += 56) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(1280, y);
    ctx.stroke();
  }
  // Stone floor.
  const floor = ctx.createLinearGradient(0, 640, 0, 800);
  floor.addColorStop(0, '#5b5148');
  floor.addColorStop(1, '#3a332c');
  ctx.fillStyle = floor;
  ctx.fillRect(0, 640, 1280, 160);
  ctx.strokeStyle = 'rgba(0,0,0,0.3)';
  for (let x = 0; x < 1280; x += 106) {
    ctx.beginPath();
    ctx.moveTo(x, 640);
    ctx.lineTo(x - 20, 800);
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.moveTo(0, 700);
  ctx.lineTo(1280, 700);
  ctx.stroke();
  // Skirting board.
  ctx.fillStyle = '#241708';
  ctx.fillRect(0, 624, 1280, 16);
}

function drawWindow(ctx, state, time) {
  // Window frame.
  ctx.fillStyle = '#241708';
  ctx.fillRect(472, 52, 336, 256);
  // Dusk sky over a black sea.
  const sky = ctx.createLinearGradient(0, 60, 0, 300);
  sky.addColorStop(0, '#2c2350');
  sky.addColorStop(0.55, '#7a3b5e');
  sky.addColorStop(0.8, '#d97b4f');
  sky.addColorStop(1, '#1a2233');
  ctx.fillStyle = sky;
  ctx.fillRect(480, 60, 320, 240);
  // Low sun sinking into the sea.
  ctx.fillStyle = '#ffb347';
  ctx.beginPath();
  ctx.arc(700, 236, 26, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(255,179,71,0.35)';
  ctx.beginPath();
  ctx.arc(700, 236, 40, 0, Math.PI * 2);
  ctx.fill();
  // Sea.
  ctx.fillStyle = '#16233a';
  ctx.fillRect(480, 236, 320, 64);
  ctx.strokeStyle = 'rgba(255,179,71,0.5)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 4; i += 1) {
    const y = 246 + i * 13;
    ctx.beginPath();
    ctx.moveTo(492 + i * 8, y);
    ctx.lineTo(560 + i * 10, y);
    ctx.stroke();
  }
  // The lighthouse on its rock, out past the window.
  drawLighthouse(ctx, 560, 236, 0.55, state);
  // Rain on the glass.
  ctx.strokeStyle = 'rgba(200,220,255,0.35)';
  ctx.lineWidth = 1;
  for (let i = 0; i < 14; i += 1) {
    const rx = 492 + ((i * 53 + Math.floor(time / 90) * 7) % 296);
    const ry = 70 + ((i * 37 + Math.floor(time / 60)) % 210);
    ctx.beginPath();
    ctx.moveTo(rx, ry);
    ctx.lineTo(rx - 3, ry + 12);
    ctx.stroke();
  }
  // Mullions and sill.
  ctx.fillStyle = '#241708';
  ctx.fillRect(636, 60, 8, 240);
  ctx.fillRect(480, 176, 320, 8);
  ctx.fillRect(464, 300, 352, 14);
}

function drawLighthouse(ctx, baseX, baseY, scale, state) {
  const w = 26 * scale;
  const h = 120 * scale;
  // Rock.
  ctx.fillStyle = '#0e1520';
  ctx.beginPath();
  ctx.moveTo(baseX - 34 * scale, baseY);
  ctx.lineTo(baseX - 10 * scale, baseY - 26 * scale);
  ctx.lineTo(baseX + 12 * scale, baseY - 22 * scale);
  ctx.lineTo(baseX + 36 * scale, baseY);
  ctx.closePath();
  ctx.fill();
  // Tower: white bands and a red top.
  ctx.fillStyle = '#e8e2d2';
  ctx.fillRect(baseX - w / 2, baseY - h, w, h);
  ctx.fillStyle = '#b03a2e';
  ctx.fillRect(baseX - w / 2, baseY - h * 0.72, w, h * 0.16);
  ctx.fillRect(baseX - w / 2, baseY - h * 0.38, w, h * 0.16);
  // Lamp room.
  ctx.fillStyle = '#222';
  ctx.fillRect(baseX - w / 2 - 4 * scale, baseY - h - 16 * scale, w + 8 * scale, 16 * scale);
  // The beam, once the great lamp is lit.
  if (state.won) {
    const beam = ctx.createLinearGradient(baseX, baseY - h, baseX + 300 * scale, baseY - h - 40 * scale);
    beam.addColorStop(0, 'rgba(255,240,180,0.85)');
    beam.addColorStop(1, 'rgba(255,240,180,0)');
    ctx.fillStyle = beam;
    ctx.beginPath();
    ctx.moveTo(baseX, baseY - h - 6 * scale);
    ctx.lineTo(baseX + 300 * scale, baseY - h - 46 * scale);
    ctx.lineTo(baseX + 300 * scale, baseY - h + 18 * scale);
    ctx.lineTo(baseX, baseY - h + 6 * scale);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#fff3b0';
    ctx.beginPath();
    ctx.arc(baseX, baseY - h - 8 * scale, 7 * scale, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawBookshelf(ctx) {
  ctx.fillStyle = '#2e1d0e';
  ctx.fillRect(820, 240, 150, 300);
  ctx.fillStyle = '#3a2612';
  ctx.fillRect(828, 248, 134, 284);
  const colors = ['#7a2e2e', '#2e5a7a', '#5a7a2e', '#7a5a2e', '#4a3a7a', '#8a6a35'];
  for (let shelf = 0; shelf < 3; shelf += 1) {
    const y = 256 + shelf * 92;
    for (let i = 0; i < 9; i += 1) {
      ctx.fillStyle = colors[(i + shelf * 3) % colors.length];
      ctx.fillRect(834 + i * 14, y, 11, 62);
    }
    ctx.fillStyle = '#2e1d0e';
    ctx.fillRect(828, y + 62, 134, 8);
  }
  // The keeper's logbook, lying open on the middle shelf.
  ctx.fillStyle = '#f3e7c8';
  ctx.beginPath();
  ctx.moveTo(858, 436);
  ctx.lineTo(908, 436);
  ctx.lineTo(908, 452);
  ctx.lineTo(858, 452);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#5a4632';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(883, 436);
  ctx.lineTo(883, 452);
  ctx.stroke();
}

function drawFireplace(ctx, time) {
  // Stone surround.
  ctx.fillStyle = '#6d6a63';
  ctx.fillRect(56, 296, 208, 264);
  ctx.fillStyle = '#4a4640';
  ctx.fillRect(72, 312, 176, 248);
  // Mantel with candles.
  ctx.fillStyle = '#2e1d0e';
  ctx.fillRect(48, 284, 224, 16);
  drawCandle(ctx, 84, 284);
  drawCandle(ctx, 236, 284);
  // Fire: flickering tongues of flame.
  const flicker = Math.sin(time / 130) * 6 + Math.sin(time / 71) * 4;
  const glow = ctx.createRadialGradient(160, 470, 10, 160, 470, 130);
  glow.addColorStop(0, 'rgba(255,170,60,0.5)');
  glow.addColorStop(1, 'rgba(255,170,60,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(40, 350, 240, 200);
  ctx.fillStyle = '#ff7b2e';
  ctx.beginPath();
  ctx.moveTo(120, 540);
  ctx.quadraticCurveTo(128, 470 + flicker, 160, 440 + flicker);
  ctx.quadraticCurveTo(192, 470 - flicker, 200, 540);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#ffd97a';
  ctx.beginPath();
  ctx.moveTo(138, 540);
  ctx.quadraticCurveTo(146, 490 + flicker, 160, 472 + flicker);
  ctx.quadraticCurveTo(176, 490 - flicker, 182, 540);
  ctx.closePath();
  ctx.fill();
  // Logs.
  ctx.fillStyle = '#3a2612';
  ctx.fillRect(118, 528, 84, 12);
  ctx.fillRect(128, 540, 64, 10);
}

function drawCandle(ctx, x, topY) {
  ctx.fillStyle = '#f3e7c8';
  ctx.fillRect(x - 4, topY - 18, 8, 18);
  ctx.fillStyle = '#ffb347';
  ctx.beginPath();
  ctx.ellipse(x, topY - 24, 3, 6, 0, 0, Math.PI * 2);
  ctx.fill();
}

function drawRug(ctx) {
  ctx.fillStyle = '#7a2e2e';
  ctx.beginPath();
  ctx.ellipse(640, 690, 260, 46, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#e8c37a';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.ellipse(640, 690, 220, 34, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(640, 690, 130, 20, 0, 0, Math.PI * 2);
  ctx.stroke();
}

function drawDesk(ctx, state, time) {
  // Desk body and drawer front.
  ctx.fillStyle = '#4a2e14';
  ctx.fillRect(460, 470, 260, 150);
  ctx.fillStyle = '#5a3a1a';
  ctx.fillRect(470, 480, 240, 60);
  ctx.strokeStyle = '#2e1d0e';
  ctx.lineWidth = 2;
  ctx.strokeRect(470, 480, 240, 60);
  // Drawer handle; the drawer hangs open once Mara has searched it.
  ctx.fillStyle = '#c9962e';
  ctx.beginPath();
  ctx.arc(590, 510, 7, 0, Math.PI * 2);
  ctx.fill();
  if (state.drawerOpened) {
    ctx.fillStyle = '#2e1d0e';
    ctx.fillRect(480, 540, 220, 40);
    ctx.fillStyle = '#6d5426';
    ctx.fillRect(480, 540, 220, 6);
  }
  // Desk legs.
  ctx.fillStyle = '#3a2612';
  ctx.fillRect(466, 620, 14, 30);
  ctx.fillRect(700, 620, 14, 30);
  // Papers, an inkwell and a brass compass on the desk.
  ctx.fillStyle = '#f3e7c8';
  ctx.save();
  ctx.translate(660, 462);
  ctx.rotate(-0.12);
  ctx.fillRect(-28, -14, 56, 28);
  ctx.restore();
  ctx.fillStyle = '#1a1a2e';
  ctx.beginPath();
  ctx.arc(700, 458, 8, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#c9962e';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(492, 460, 12, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(492, 460);
  ctx.lineTo(500, 452);
  ctx.stroke();
  // The desk lantern.
  drawLantern(ctx, 575, 420, state, time);
}

function drawLantern(ctx, x, y, state, time) {
  // Brass frame and glass.
  ctx.fillStyle = '#8a6a35';
  ctx.fillRect(x - 26, y - 8, 52, 10);
  ctx.fillRect(x - 22, y - 64, 44, 56);
  ctx.strokeStyle = '#c9962e';
  ctx.lineWidth = 3;
  ctx.strokeRect(x - 22, y - 64, 44, 56);
  ctx.beginPath();
  ctx.arc(x, y - 70, 8, Math.PI, 0);
  ctx.stroke();
  if (state.lanternLit) {
    const flicker = Math.sin(time / 110) * 3;
    const glow = ctx.createRadialGradient(x, y - 36, 4, x, y - 36, 90);
    glow.addColorStop(0, 'rgba(255,210,110,0.65)');
    glow.addColorStop(1, 'rgba(255,210,110,0)');
    ctx.fillStyle = glow;
    ctx.fillRect(x - 90, y - 126, 180, 180);
    ctx.fillStyle = '#ffe9b0';
    ctx.beginPath();
    ctx.ellipse(x, y - 30, 9, 15 + flicker, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ff9a2e';
    ctx.beginPath();
    ctx.ellipse(x, y - 26, 5, 9 + flicker, 0, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.fillStyle = 'rgba(180,200,220,0.25)';
    ctx.fillRect(x - 18, y - 60, 36, 48);
    ctx.fillStyle = '#3a3a3a';
    ctx.fillRect(x - 3, y - 40, 6, 18);
  }
}

function drawDoor(ctx, state, time) {
  // Arched lamp-room door.
  ctx.fillStyle = '#2e1d0e';
  ctx.beginPath();
  ctx.moveTo(1010, 620);
  ctx.lineTo(1010, 300);
  ctx.quadraticCurveTo(1100, 190, 1190, 300);
  ctx.lineTo(1190, 620);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = state.doorUnlocked ? '#1a2a3a' : '#4a2e14';
  ctx.beginPath();
  ctx.moveTo(1022, 620);
  ctx.lineTo(1022, 306);
  ctx.quadraticCurveTo(1100, 208, 1178, 306);
  ctx.lineTo(1178, 620);
  ctx.closePath();
  ctx.fill();
  // Planks and iron bands.
  ctx.strokeStyle = 'rgba(0,0,0,0.4)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 4; i += 1) {
    const x = 1056 + i * 34;
    ctx.beginPath();
    ctx.moveTo(x, 260);
    ctx.lineTo(x, 620);
    ctx.stroke();
  }
  ctx.strokeStyle = '#222';
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(1022, 380);
  ctx.lineTo(1178, 380);
  ctx.moveTo(1022, 520);
  ctx.lineTo(1178, 520);
  ctx.stroke();
  if (state.doorUnlocked) {
    // Open doorway: stairs winding up, warm light from the lamp room.
    const glow = ctx.createLinearGradient(0, 240, 0, 620);
    glow.addColorStop(0, 'rgba(255,220,140,0.9)');
    glow.addColorStop(1, 'rgba(60,40,20,0.9)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.moveTo(1030, 620);
    ctx.lineTo(1030, 310);
    ctx.quadraticCurveTo(1100, 220, 1170, 310);
    ctx.lineTo(1170, 620);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = 'rgba(40,24,8,0.8)';
    ctx.lineWidth = 4;
    for (let i = 0; i < 6; i += 1) {
      const y = 560 - i * 52;
      ctx.beginPath();
      ctx.moveTo(1040, y);
      ctx.lineTo(1160, y);
      ctx.stroke();
    }
  } else {
    // Keyhole, glowing faintly gold when Mara carries the key.
    ctx.fillStyle = state.hasKey ? '#ffd97a' : '#c9962e';
    ctx.beginPath();
    ctx.arc(1100, 470, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(1096, 470, 8, 18);
    if (state.hasKey) {
      const pulse = 0.5 + Math.sin(time / 240) * 0.3;
      ctx.fillStyle = `rgba(255,217,122,${pulse})`;
      ctx.beginPath();
      ctx.arc(1100, 474, 18, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  // A small sign above the door.
  ctx.fillStyle = '#241708';
  ctx.fillRect(1042, 168, 116, 26);
  ctx.fillStyle = '#e8c37a';
  ctx.font = 'bold 13px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('LAMP ROOM', 1100, 186);
}

function drawBram(ctx, state, time) {
  const x = 323;
  const floorY = 622;
  const sway = Math.sin(time / 900) * 2;
  // Shadow.
  ctx.fillStyle = 'rgba(0,0,0,0.35)';
  ctx.beginPath();
  ctx.ellipse(x, floorY + 4, 42, 8, 0, 0, Math.PI * 2);
  ctx.fill();
  // Walking stick.
  ctx.strokeStyle = '#6d5426';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(x + 52, floorY - 150 + sway);
  ctx.lineTo(x + 58, floorY);
  ctx.stroke();
  // Long brown coat.
  ctx.fillStyle = '#5a4632';
  ctx.beginPath();
  ctx.moveTo(x - 30, floorY);
  ctx.lineTo(x - 24, floorY - 150);
  ctx.quadraticCurveTo(x, floorY - 168, x + 24, floorY - 150);
  ctx.lineTo(x + 30, floorY);
  ctx.closePath();
  ctx.fill();
  // Belt and buttons.
  ctx.fillStyle = '#2e1d0e';
  ctx.fillRect(x - 24, floorY - 92, 48, 8);
  ctx.fillStyle = '#c9962e';
  for (let i = 0; i < 3; i += 1) {
    ctx.beginPath();
    ctx.arc(x, floorY - 128 + i * 16, 3, 0, Math.PI * 2);
    ctx.fill();
  }
  // Arms: one resting, one on the stick.
  ctx.strokeStyle = '#5a4632';
  ctx.lineWidth = 13;
  ctx.beginPath();
  ctx.moveTo(x - 20, floorY - 140);
  ctx.lineTo(x - 38, floorY - 84);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x + 20, floorY - 140);
  ctx.lineTo(x + 50, floorY - 148 + sway);
  ctx.stroke();
  // Head: weathered face, white beard, flat cap.
  ctx.fillStyle = '#e8b98a';
  ctx.beginPath();
  ctx.arc(x, floorY - 188, 26, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#e8e2d2';
  ctx.beginPath();
  ctx.moveTo(x - 24, floorY - 178);
  ctx.quadraticCurveTo(x - 20, floorY - 138, x, floorY - 132);
  ctx.quadraticCurveTo(x + 20, floorY - 138, x + 24, floorY - 178);
  ctx.quadraticCurveTo(x, floorY - 164, x - 24, floorY - 178);
  ctx.closePath();
  ctx.fill();
  // Eyes and bushy brows.
  ctx.fillStyle = '#1a1a1a';
  ctx.beginPath();
  ctx.arc(x - 9, floorY - 192, 2.5, 0, Math.PI * 2);
  ctx.arc(x + 9, floorY - 192, 2.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#e8e2d2';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(x - 14, floorY - 200);
  ctx.lineTo(x - 4, floorY - 198);
  ctx.moveTo(x + 4, floorY - 198);
  ctx.lineTo(x + 14, floorY - 200);
  ctx.stroke();
  // Flat cap.
  ctx.fillStyle = '#3a3a22';
  ctx.beginPath();
  ctx.ellipse(x, floorY - 208, 30, 10, 0, Math.PI, 0);
  ctx.fill();
  ctx.fillRect(x - 30, floorY - 212, 60, 6);
}

function drawMara(ctx, state, time) {
  const floorY = 622;
  const bob = state.maraWalking ? Math.abs(Math.sin(time / 90)) * 5 : Math.sin(time / 900) * 1.5;
  const x = state.maraX;
  const y = floorY - bob;
  // Shadow.
  ctx.fillStyle = 'rgba(0,0,0,0.35)';
  ctx.beginPath();
  ctx.ellipse(x, floorY + 4, 36, 7, 0, 0, Math.PI * 2);
  ctx.fill();
  // Teal hooded cloak — her silhouette.
  ctx.fillStyle = '#2e6a6a';
  ctx.beginPath();
  ctx.moveTo(x - 26, y);
  ctx.lineTo(x - 20, y - 128);
  ctx.quadraticCurveTo(x, y - 142, x + 20, y - 128);
  ctx.lineTo(x + 26, y);
  ctx.closePath();
  ctx.fill();
  // Cloak fold shading.
  ctx.strokeStyle = 'rgba(0,0,0,0.3)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x - 8, y - 120);
  ctx.lineTo(x - 12, y - 10);
  ctx.moveTo(x + 8, y - 120);
  ctx.lineTo(x + 12, y - 10);
  ctx.stroke();
  // Satchel strap and pouch.
  ctx.strokeStyle = '#8a6a35';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(x - 18, y - 122);
  ctx.lineTo(x + 16, y - 66);
  ctx.stroke();
  ctx.fillStyle = '#6d5426';
  ctx.fillRect(x + 8, y - 74, 22, 18);
  // Boots, stepping when she walks.
  const step = state.maraWalking ? Math.sin(time / 90) * 8 : 0;
  ctx.fillStyle = '#241708';
  ctx.fillRect(x - 16 + step, y - 10, 12, 10);
  ctx.fillRect(x + 4 - step, y - 10, 12, 10);
  // Hooded head: shadowed face, two bright eyes, a copper hair curl.
  ctx.fillStyle = '#2e6a6a';
  ctx.beginPath();
  ctx.arc(x, y - 152, 24, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#3a2a1a';
  ctx.beginPath();
  ctx.arc(x, y - 150, 17, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#f3d9b0';
  ctx.beginPath();
  ctx.arc(x + state.maraFacing * 3, y - 148, 12, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#1a1a1a';
  ctx.beginPath();
  ctx.arc(x - 4 + state.maraFacing * 3, y - 150, 2, 0, Math.PI * 2);
  ctx.arc(x + 5 + state.maraFacing * 3, y - 150, 2, 0, Math.PI * 2);
  ctx.fill();
  // Her little brass lantern, carried at her side.
  ctx.strokeStyle = '#c9962e';
  ctx.lineWidth = 2;
  ctx.strokeRect(x + 22, y - 96, 12, 16);
  ctx.fillStyle = 'rgba(255,217,122,0.85)';
  ctx.fillRect(x + 24, y - 93, 8, 10);
}

function drawHotspotGlows(ctx, state, time, hovered, focused) {
  for (const hotspot of HOTSPOTS) {
    const isActive = (hovered && hovered.id === hotspot.id) || (focused && focused.id === hotspot.id);
    const pulse = 0.35 + Math.sin(time / 320 + hotspot.glowX) * 0.12;
    // Soft golden halo so the hotspot reads as usable at a glance.
    ctx.strokeStyle = `rgba(255,217,122,${isActive ? 0.95 : pulse})`;
    ctx.lineWidth = isActive ? 3 : 2;
    ctx.beginPath();
    ctx.arc(hotspot.glowX, hotspot.glowY, hotspot.glowR * (isActive ? 1.05 : 1), 0, Math.PI * 2);
    ctx.stroke();
    // A small sparkle marker above the hotspot.
    const sparkle = 0.6 + Math.sin(time / 200 + hotspot.tagX) * 0.4;
    ctx.fillStyle = `rgba(255,233,176,${sparkle})`;
    drawSparkle(ctx, hotspot.tagX, hotspot.tagY - 26, 7);
    // Label chip.
    ctx.font = 'bold 13px Georgia, serif';
    const label = `${hotspot.verb} — ${hotspot.label}`;
    const width = ctx.measureText(label).width + 16;
    ctx.fillStyle = isActive ? 'rgba(255,233,176,0.95)' : 'rgba(20,16,8,0.82)';
    ctx.strokeStyle = '#b98a3e';
    ctx.lineWidth = 1;
    roundRect(ctx, hotspot.tagX - width / 2, hotspot.tagY - 14, width, 22, 6);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = isActive ? '#1d1408' : '#ffe9b0';
    ctx.textAlign = 'center';
    ctx.fillText(label, hotspot.tagX, hotspot.tagY + 2);
  }
}

function drawSparkle(ctx, x, y, size) {
  ctx.beginPath();
  ctx.moveTo(x, y - size);
  ctx.quadraticCurveTo(x, y, x + size, y);
  ctx.quadraticCurveTo(x, y, x, y + size);
  ctx.quadraticCurveTo(x, y, x - size, y);
  ctx.quadraticCurveTo(x, y, x, y - size);
  ctx.fill();
}

function roundRect(ctx, x, y, width, height, radius) {
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + width - radius, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
  ctx.lineTo(x + width, y + height - radius);
  ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  ctx.lineTo(x + radius, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}
