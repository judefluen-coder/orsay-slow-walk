// Upper-gallery art study. Room geometry, artworks and viewing points are
// rendered by the normal walking scene, above these materials.
(() => {
  'use strict';

  const galleries = {
    west28: {lights: [251, 575], middle: '#4c504c', low: '#30342f', tone: '#454843', kind: 'clock'},
    west29: {lights: [124, 299, 461], middle: '#46545a', low: '#354148'},
    west30: {lights: [163, 335, 529], middle: '#48565d', low: '#35434b'},
    west31: {lights: [125, 304, 510], middle: '#515861', low: '#3a4349', kind: 'matte'},
    west32: {lights: [290, 539, 744], middle: '#4f5558', low: '#393e43', kind: 'daylight'},
    west33: {lights: [110, 369], middle: '#41474b', low: '#2c3032', tone: '#393c3e', kind: 'prints'},
    west: {lights: [186, 355, 522], middle: '#48595d', low: '#354349', kind: 'soft'},
    hall35: {lights: [151, 284, 424], middle: '#4c595e', low: '#384148', kind: 'matte'},
    hall36: {lights: [271, 520, 770, 1021, 1160], middle: '#2b5d83', low: '#214460', kind: 'blue'},
    hall37: {lights: [125, 284, 417], middle: '#2d5a7d', low: '#24465d', kind: 'blue'}
  };
  const oak = ['#65554b', '#6c5a4f', '#705d50', '#6a594e', '#745f51', '#6d5c51'];
  const shells = new Map();
  const frontPanels = new Map();
  const floorLine = 415;

  function pigmentShift(hex, amount) {
    return '#' + hex.slice(1).match(/../g).map(pair => {
      const channel = parseInt(pair, 16);
      const next = amount < 0 ? channel * (1 + amount) : channel + (255 - channel) * amount;
      return Math.round(next).toString(16).padStart(2, '0');
    }).join('');
  }

  function fill(paint, x, y, width, height, color) {
    paint.fillStyle = color;
    paint.fillRect(x, y, width, height);
  }

  function vertical(paint, x, y, width, height, stops) {
    const shade = paint.createLinearGradient(0, y, 0, y + height);
    for (const [step, color] of stops) shade.addColorStop(step, color);
    fill(paint, x, y, width, height, shade);
  }

  function shape(paint, points, color) {
    paint.fillStyle = color;
    paint.beginPath();
    paint.moveTo(...points[0]);
    for (const point of points.slice(1)) paint.lineTo(...point);
    paint.closePath();
    paint.fill();
  }

  function clip(paint, x, y, width, height, draw) {
    paint.save();
    paint.beginPath();
    paint.rect(x, y, width, height);
    paint.clip();
    draw();
    paint.restore();
  }

  function glow(paint, x, y, radius, color) {
    const tint = paint.createRadialGradient(x, y, 4, x, y, radius);
    tint.addColorStop(0, color);
    tint.addColorStop(1, '#0000');
    fill(paint, x - radius, y - radius, radius * 2, radius * 2, tint);
  }

  const grain = (x, y) => ((Math.imul(x + 371, 132049) ^ Math.imul(y + 73, 90127)) >>> 10) & 255;
  const firstTile = (period, offset) => Math.floor(offset / period) * period - offset;

  function glazing(paint, width, offset) {
    fill(paint, 0, 0, width, 103, '#263239');
    const bayWidth = 145;
    for (let x = firstTile(bayWidth, offset); x < width; x += bayWidth) {
      const paneX = x + 10;
      const paneY = 15;
      const paneWidth = bayWidth - 20;
      fill(paint, x + 6, 11, bayWidth - 12, 66, '#14232a');
      vertical(paint, paneX, paneY, paneWidth, 55, [
        [0, '#8ba9ad'], [.43, '#b8cecb'], [.8, '#d5ded1'], [1, '#aabfbb']
      ]);
      clip(paint, paneX, paneY, paneWidth, 55, () => {
        shape(paint, [[x + 40, 12], [x + 60, 12], [x + 27, 73], [x + 11, 73]], '#eef1d557');
        shape(paint, [[x + 67, 12], [x + 72, 12], [x + 43, 73], [x + 37, 73]], '#eef1d52d');
        for (let row = 19; row < 68; row += 5) {
          const slide = grain(x + offset, row) % 18;
          fill(paint, paneX + slide, row, 36 + slide, 1, '#f1f2da21');
        }
      });
      fill(paint, paneX, paneY, paneWidth, 2, '#d0dcd38c');
      fill(paint, paneX, 67, paneWidth, 2, '#819a99');
      fill(paint, x + 71, 15, 4, 55, '#516970');
      fill(paint, x + 71, 16, 1, 53, '#96aaaa');
      fill(paint, paneX, 41, paneWidth, 2, '#657d8299');
      shape(paint, [[x + 130, 3], [x + 145, 3], [x + 143, 84], [x + 127, 84]], '#27383e');
      shape(paint, [[x + 131, 5], [x + 135, 5], [x + 131, 79], [x + 128, 79]], '#60767b');
      fill(paint, x + 137, 12, 2, 62, '#182a32');
      fill(paint, x + 134, 15, 3, 3, '#b5beb3');
      fill(paint, x + 132, 71, 4, 3, '#7f9491');
    }
    fill(paint, 0, 0, width, 8, '#17262b');
    fill(paint, 0, 8, width, 2, '#7a918f');
    vertical(paint, 0, 78, width, 14, [[0, '#8b9f9d'], [.18, '#455861'], [1, '#24343b']]);
    fill(paint, 0, 92, width, 3, '#758982');
    fill(paint, 0, 95, width, 6, '#34454c');
    fill(paint, 0, 101, width, 3, '#191f26');
  }

  function slateWall(paint, width, pigment, palette, offset) {
    const trim = pigmentShift(palette.low, -.2);
    const rim = pigmentShift(palette.low, .19);
    vertical(paint, 0, 102, width, floorLine - 102, [
      [0, pigmentShift(palette.low, -.38)], [.16, pigmentShift(palette.middle, -.08)], [.48, palette.middle], [.71, pigment], [1, palette.low]
    ]);
    clip(paint, 0, 104, width, 288, () => {
      for (const x of palette.lights) {
        glow(paint, x, 196, palette.kind === 'prints' ? 90 : 119, palette.kind === 'blue' ? '#c1e4f431' : '#e8dcc028');
        glow(paint, x + 8, 269, 120, '#d7d8bd13');
      }
      // Flecks are fixed in room coordinates and sparse enough to sit behind
      // the display pictures and their original, high-contrast captions.
      for (let y = 112; y < 391; y += 4) {
        for (let x = firstTile(7, offset); x < width; x += 7) {
          const fleck = grain(x + offset, y);
          if (fleck < 37) fill(paint, x + fleck % 4, y, 1 + fleck % 4, 1, '#f1e7bc12');
          else if (fleck > 216) fill(paint, x + fleck % 4, y, 2 + fleck % 3, 2, '#1b242f17');
        }
      }
    });
    fill(paint, 0, 390, width, 25, trim);
    fill(paint, 0, 390, width, 2, rim);
    fill(paint, 0, 392, width, 3, palette.low);
    fill(paint, 0, 395, width, 2, pigmentShift(trim, -.14));
    fill(paint, 0, 407, width, 2, pigmentShift(rim, -.12));
    fill(paint, 0, 409, width, 6, pigmentShift(trim, -.25));

    if (palette.kind === 'daylight') {
      const farEdge = width - 88;
      shape(paint, [[farEdge - 165, 105], [farEdge - 81, 105], [farEdge + 19, 387], [farEdge - 45, 387]], '#d4e5e810');
      shape(paint, [[farEdge - 148, 105], [farEdge - 141, 105], [farEdge - 29, 387], [farEdge - 34, 387]], '#dbe6e822');
    }
    if (palette.kind === 'matte' || palette.kind === 'soft') {
      fill(paint, 0, 112, width, 1, '#b0b7aa29');
      fill(paint, 0, 115, width, 1, '#25343c62');
    }
    if (palette.kind === 'prints') {
      fill(paint, 0, 109, width, 3, '#252b2f');
      fill(paint, 0, 111, width, 1, '#79818270');
      for (const x of palette.lights) {
        fill(paint, x - 24, 108, 48, 4, '#333a3f');
        fill(paint, x - 20, 112, 40, 2, '#b4b19a');
      }
    }
  }

  function clockFoyer(paint, width) {
    // A masonry reveal provides scale behind the existing interactive clock.
    // It cannot be mistaken for a passage: the stone base is unbroken.
    const x = 252;
    shape(paint, [[x - 144, 370], [x - 144, 211], [x - 126, 154], [x - 84, 119], [x - 37, 103], [x + 38, 103], [x + 87, 121], [x + 128, 158], [x + 144, 209], [x + 144, 370]], '#676861');
    shape(paint, [[x - 132, 366], [x - 132, 210], [x - 115, 160], [x - 78, 129], [x - 33, 114], [x + 35, 114], [x + 80, 130], [x + 117, 161], [x + 132, 209], [x + 132, 366]], '#292f2d');
    fill(paint, x - 144, 369, 288, 8, '#7e8278');
    fill(paint, x - 144, 370, 288, 2, '#b7b9aa');
    fill(paint, x - 152, 377, 304, 6, '#222927');
    for (let i = -2; i <= 2; i += 1) {
      const rail = x + i * 55;
      fill(paint, rail, 385, 1, 23, '#1f2926');
      fill(paint, rail + 1, 385, 1, 23, '#888f7e35');
    }
    for (const edge of [47, width - 57]) {
      fill(paint, edge, 101, 12, 288, '#303734');
      fill(paint, edge + 2, 103, 2, 284, '#92959056');
      for (let y = 123; y < 381; y += 46) fill(paint, edge + 6, y, 2, 2, '#a8aa9b');
    }
  }

  function smokedOak(paint, width, height, offset) {
    fill(paint, 0, floorLine, width, height - floorLine, oak[0]);
    for (let row = 0, y = floorLine; y < height; row += 1) {
      const depth = 9 + row * 2;
      const pitch = 139 + row * 6;
      const stagger = (row * 59) % pitch;
      for (let x = firstTile(pitch, offset - stagger); x < width; x += pitch) {
        const tile = grain(x + offset, row);
        fill(paint, x, y, pitch - 1, depth - 1, oak[tile % oak.length]);
        fill(paint, x + 2, y + 1, pitch - 4, 1, '#b29a7866');
        fill(paint, x + pitch - 2, y + 2, 1, depth - 3, '#403b3664');
        fill(paint, x + 11, y + depth - 2, pitch - 24, 1, '#463f3a74');
        for (let stripe = 3; stripe < depth - 2; stripe += 2) {
          const knot = grain(x + offset, row * 23 + stripe);
          const start = x + 8 + knot % 43;
          fill(paint, start, y + stripe, 12 + knot % 57, 1, knot % 2 ? '#dac09a1c' : '#362d251a');
          if (knot < 42) fill(paint, start + 12, y + stripe + 1, 8 + knot % 8, 1, '#d4b49328');
        }
      }
      y += depth;
    }
    vertical(paint, 0, floorLine, width, 81, [[0, '#17212883'], [.24, '#18232832'], [1, '#26232200']]);
    vertical(paint, 0, height - 92, width, 92, [[0, '#211d1600'], [1, '#211d1679']]);
    clip(paint, 0, floorLine, width, height - floorLine, () => {
      const step = 270;
      for (let x = firstTile(step, offset) + 108; x < width + 160; x += step) {
        glow(paint, x + 24, floorLine + 83, 122, '#f9d69c57');
      }
    });
  }

  function makeSurface(width, height) {
    const surface = document.createElement('canvas');
    surface.width = width;
    surface.height = height;
    const paint = surface.getContext('2d');
    return typeof paint?.createRadialGradient === 'function' ? {surface, paint} : null;
  }

  function drawShell({zone, width, height, pigment, offset = 0}) {
    const palette = galleries[zone];
    if (!palette) return false;
    const key = `${zone}:${width}:${height}:${pigment}:${offset}`;
    let surface = shells.get(key);
    if (!surface) {
      const layer = makeSurface(width, height);
      if (!layer) return false;
      ({surface} = layer);
      const {paint} = layer;
      glazing(paint, width, offset);
      slateWall(paint, width, palette.tone || pigment, palette, offset);
      smokedOak(paint, width, height, offset);
      if (palette.kind === 'clock') clockFoyer(paint, width);
      shells.set(key, surface);
    }
    ctx.drawImage(surface, 0, 0);
    return true;
  }

  function drawMainShell({width, height, roomStart, roomEnd, campanaStart, pigment, blue, offset = 0}) {
    const span = Math.min(width, campanaStart);
    const key = `main:${span}:${height}:${roomStart}:${roomEnd}:${pigment}:${blue}:${offset}`;
    let surface = shells.get(key);
    if (!surface) {
      const layer = makeSurface(span, height);
      if (!layer) return false;
      ({surface} = layer);
      const {paint} = layer;
      glazing(paint, span, offset);
      for (const [start, end, tone, profile] of [
        [0, roomStart, pigment, galleries.hall35],
        [roomStart, roomEnd, blue, galleries.hall36],
        [roomEnd, span, blue, galleries.hall37]
      ]) {
        paint.save();
        paint.translate(start, 0);
        clip(paint, 0, 102, end - start, floorLine - 102, () => {
          slateWall(paint, end - start, tone, profile, offset + start);
        });
        paint.restore();
      }
      smokedOak(paint, span, height, offset);
      shells.set(key, surface);
    }
    ctx.drawImage(surface, 0, 0);
    return true;
  }

  function drawForeground({zone, left, right, height}) {
    if (!/^5-(?:2[9]|3[0-7])$/.test(zone)) return false;
    const top = 501;
    const width = right - left;
    const depth = height - top;
    if (width <= 0 || depth <= 15) return false;
    const isBlue = zone === '5-36' || zone === '5-37';
    const key = `${width}:${depth}:${isBlue}`;
    let surface = frontPanels.get(key);
    if (!surface) {
      const layer = makeSurface(width, depth);
      if (!layer) return false;
      ({surface} = layer);
      const {paint} = layer;
      const colors = isBlue
        ? ['#638295', '#385773', '#233c51', '#9daeb4', '#25405a', '#5d7589', '#24364c']
        : ['#697871', '#42525a', '#2b373d', '#929b8a', '#233238', '#62766f', '#202d35'];
      vertical(paint, 0, 0, width, depth, [[0, colors[0]], [.08, colors[1]], [1, colors[2]]]);
      fill(paint, 0, 0, width, 3, colors[3]);
      fill(paint, 0, 5, width, 5, colors[4]);
      fill(paint, 2, 10, 3, depth - 15, colors[5]);
      fill(paint, width - 5, 10, 3, depth - 15, colors[6]);
      fill(paint, 0, depth - 6, width, 6, colors[6]);
      frontPanels.set(key, surface);
    }
    ctx.drawImage(surface, left, top);
    return true;
  }

  window.ORSAY_IMPRESSIONIST_ART = Object.freeze({drawShell, drawMainShell, drawForeground});
})();
