// Ground-floor finishes remain visual studies. Door locations, artwork slots
// and display evidence belong to the existing scene and navigation layers.
(() => {
  'use strict';

  const wallFoot = 415;
  const foreEdge = 501;
  const wallMargin = 102;
  const surfaceLimit = 6;
  const layers = new Map();
  const palettes = {
    classical: {plaster:'#b9b4aa', highlight:'#ddd4c5', shade:'#99958e', dado:'#696257', floor:'#86745f', light:'#f9e3ad', fascia:'#3c4141'},
    realism: {plaster:'#b2aea3', highlight:'#d8cfc0', shade:'#929087', dado:'#655d50', floor:'#7f6b54', light:'#fff0c1', fascia:'#383e3c'},
    portrait: {plaster:'#afada7', highlight:'#d0cdc2', shade:'#8b8986', dado:'#585950', floor:'#7d6e60', light:'#f4e5be', fascia:'#353b3d'},
    study: {plaster:'#b7b7b0', highlight:'#d7d7ca', shade:'#95978e', dado:'#687166', floor:'#8b7a66', light:'#edf0d8', fascia:'#424b47'},
    colonnade: {plaster:'#b9b8b2', highlight:'#e4ded0', shade:'#96958a', dado:'#70675a', floor:'#8d7860', light:'#f6e6ba', fascia:'#3d4848'},
    research: {plaster:'#796776', highlight:'#a18b9b', shade:'#524955', dado:'#544752', floor:'#716453', light:'#f6d9a1', fascia:'#332a34'},
    archive: {plaster:'#958d94', highlight:'#b4a7ad', shade:'#706871', dado:'#595058', floor:'#726251', light:'#f2d7a7', fascia:'#392f38'},
    model: {plaster:'#a5a8a2', highlight:'#cdd2c5', shade:'#828982', dado:'#5a665c', floor:'#a9a69a', light:'#f4efd5', fascia:'#343e3c'}
  };

  // These are existing display centres, not newly asserted museum wall positions.
  const scenes = {
    room1:{style:'classical', lights:[408,688], trim:'moulded'},
    room2:{style:'classical', lights:[418,703], trim:'double'},
    room3:{style:'classical', lights:[422,720], trim:'broad'},
    room4:{style:'realism', lights:[219,390,687], trim:'compound'},
    room5:{style:'realism', lights:[206,414,687], trim:'plain', grain:1},
    room6:{style:'realism', lights:[402,704], trim:'double', grain:2},
    room7:{style:'realism', lights:[486,720], trim:'hewn', daybreak:176},
    room8a:{style:'study', lights:[503,724], trim:'broad'},
    room8b:{style:'study', lights:[389,538], trim:'moulded', grain:1},
    room8c:{style:'study', lights:[313,501,716], trim:'compound', grain:2},
    room9:{style:'portrait', lights:[286,399,522,753], trim:'moulded'},
    room9bis:{style:'portrait', lights:[508,764], trim:'hewn', grain:2},
    room10a:{style:'study', lights:[501,706], trim:'double', grain:3},
    room10b:{style:'research', lights:[82,330,494,727], trim:'plain', grain:1},
    room11:{style:'portrait', lights:[481,738], trim:'broad', grain:1},
    room12:{style:'portrait', lights:[537,735], trim:'double', grain:2},
    room13:{style:'portrait', lights:[490,737], trim:'compound', grain:3},
    room14:{style:'portrait', lights:[409,721], trim:'hewn', grain:4},
    room18:{style:'portrait', lights:[336,534,734], trim:'plain', grain:5},
    lille1:{style:'colonnade', lights:[385,850,1127,1800], trim:'broad', bays:530},
    lille2:{style:'colonnade', lights:[328,755,1278,1835,2380,2840], trim:'double', bays:530},
    seine1:{style:'colonnade', lights:[506,966,1260,1918,2390,2850], trim:'moulded', bays:390, grain:2},
    seine2:{style:'colonnade', lights:[506,912,1280,1650,2140,2670], trim:'compound', bays:390, grain:3},
    paris:{style:'model', lights:[210,445,710], trim:'double', paving:true},
    tempI:{style:'archive', lights:[], trim:'plain', paving:true},
    tempII:{style:'archive', lights:[506], trim:'broad'}
  };

  function box(paint, x, y, w, h, ink) {
    if (w <= 0 || h <= 0) return;
    paint.fillStyle = ink;
    paint.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  }

  function wash(paint, x, y, w, h, stops) {
    const shade = paint.createLinearGradient(0, y, 0, y + h);
    for (const [at, ink] of stops) shade.addColorStop(at, ink);
    box(paint, x, y, w, h, shade);
  }

  function shape(paint, points, ink) {
    paint.fillStyle = ink;
    paint.beginPath();
    paint.moveTo(...points[0]);
    for (const point of points.slice(1)) paint.lineTo(...point);
    paint.closePath();
    paint.fill();
  }

  function grain(x, y, seed) {
    return ((Math.imul(x + 371, 132049) ^ Math.imul(y + seed * 19 + 73, 90127)) >>> 11) & 127;
  }

  function grainMark(paint, x, y, width, height, seed) {
    for (let row = 5; row < height; row += 7) {
      for (let column = (row * 23) % 29; column < width - 8; column += 28) {
        const speck = grain(column + x, row + y, seed);
        if (speck % 5 > 2) continue;
        box(paint, x + column, y + row, 2 + speck % 7, 1, speck % 2 ? '#f7e7c910' : '#3f393214');
      }
    }
  }

  function ovalLight(paint, x, y, horizontal, vertical, light, alpha) {
    paint.save();
    paint.translate(x, y);
    paint.scale(horizontal, vertical);
    const shade = paint.createRadialGradient(0, 0, 0, 0, 0, 1);
    shade.addColorStop(0, light + alpha);
    shade.addColorStop(.55, light + '14');
    shade.addColorStop(1, light + '00');
    box(paint, -1, -1, 2, 2, shade);
    paint.restore();
  }

  function heading(paint, width, palette, design, offset) {
    const spaced = design.bays || 220;
    wash(paint, 0, 0, width, wallMargin, [[0,'#232828'],[.44,palette.fascia],[1,'#2f3534']]);
    for (let x = -((offset % spaced + spaced) % spaced) - spaced; x < width; x += spaced) {
      wash(paint, x + 10, 11, spaced - 20, 43, [[0,'#a7a59b'],[.57,'#b7b8ab'],[1,'#8f938a']]);
      box(paint, x + 8, 9, spaced - 16, 3, '#3c4240');
      box(paint, x + 12, 14, spaced - 24, 1, '#d2d3c43c');
      box(paint, x + 12, 48, spaced - 24, 3, '#747d76');
      box(paint, x + 12, 51, spaced - 24, 2, '#d1cbbb');
      box(paint, x + 8, 55, spaced - 16, 5, '#464a46');
      box(paint, x, 5, 10, 58, '#353d3b');
      box(paint, x + 5, 9, 2, 49, '#68706a');
    }
    box(paint, 0, 66, width, 6, '#1c2223');
    box(paint, 0, 73, width, 6, palette.dado);
    box(paint, 0, 79, width, 3, palette.highlight);
    wash(paint, 0, 82, width, 15, [[0,palette.plaster],[.26,palette.shade],[1,palette.dado]]);
    box(paint, 0, 97, width, 4, '#494844');
    box(paint, 0, 100, width, 4, palette.shade);
  }

  function plaster(paint, width, palette, design, offset) {
    wash(paint, 0, wallMargin, width, wallFoot - wallMargin, [[0,palette.shade],[.35,palette.plaster],[.69,palette.plaster],[1,palette.shade]]);
    grainMark(paint, 0, wallMargin, width, wallFoot - wallMargin, design.grain || 0);

    const bays = design.bays || width;
    const band = design.trim === 'broad' ? 331 : design.trim === 'hewn' ? 366 : 348;
    const step = design.trim === 'compound' ? 90 : design.trim === 'plain' ? 190 : 142;
    for (let x = -((offset % bays + bays) % bays); x < width; x += bays) {
      if (design.bays) {
        box(paint, x, 104, 16, 296, palette.shade);
        box(paint, x + 3, 107, 5, 279, palette.plaster);
        box(paint, x + 2, 108, 1, 276, palette.highlight);
        box(paint, x + 13, 108, 2, 282, '#524d4160');
        box(paint, x - 2, 388, 20, 5, palette.highlight);
      }
      for (let inset = 17; inset < bays - step / 2; inset += step) {
        const span = Math.min(step - 12, bays - inset - 9);
        if (span < 40) continue;
        box(paint, x + inset, band + 7, span, 397 - band - 8, palette.shade);
        box(paint, x + inset + 2, band + 8, span - 4, 397 - band - 11, palette.plaster);
        box(paint, x + inset + 2, band + 8, span - 4, 1, '#f5e8cc50');
      }
    }
    box(paint, 0, band, width, 2, palette.dado);
    box(paint, 0, band + 2, width, 2, palette.highlight);
    if (design.trim === 'double' || design.trim === 'moulded') box(paint, 0, band + 5, width, 1, '#76716999');
    for (const x of design.lights) ovalLight(paint, x, 195, 137, 111, palette.light, design.style === 'research' ? '50' : '57');
    box(paint, 0, 397, width, 4, palette.dado);
    box(paint, 0, 400, width, 1, palette.highlight);
    wash(paint, 0, 401, width, wallFoot - 401, [[0,palette.shade],[.24,palette.dado],[1,'#4f4c40']]);
  }

  function parquet(paint, width, height, palette, design, offset) {
    box(paint, 0, wallFoot, width, height - wallFoot, palette.floor);
    const rows = design.paving ? [28,34,42,49,53] : [12,14,17,20,23,27,30,34,38];
    for (let row = 0, y = wallFoot; y < height; row++) {
      const depth = Math.min(rows[Math.min(row, rows.length - 1)], height - y);
      const board = design.paving ? 158 : 166 + row * 9;
      const first = -((offset + board * (row % 3) / 3) % board) - board;
      for (let x = first; x < width; x += board) {
        const index = grain(x + offset, y, design.grain || 0);
        box(paint, x, y, board, depth, palette.floor);
        box(paint, x, y, board, depth, index % 2 ? '#efe1c514' : '#372e2515');
        box(paint, x, y, board, 1, '#302c2656');
        box(paint, x, y + 1, board, 1, '#e4d2af67');
        box(paint, x, y + 2, 1, depth - 2, '#4d473b59');
        box(paint, x + 3, y + 3, 1, depth - 4, '#e3d4ba27');
        for (let ix = 0; ix < 3; ix++) {
          const at = grain(x + ix * 19 + offset, y + 18, row);
          box(paint, x + 12 + at % 29, y + 5 + at % Math.max(1, depth - 8), board - 62 - at % 22, 1, '#e6c39825');
          if (!design.paving) box(paint, x + 50 + at % 13, y + 5 + (at + 4) % Math.max(1, depth - 8), board - 72 - at % 27, 1, '#3e2e2130');
        }
      }
      y += depth;
    }
    grainMark(paint, 0, wallFoot, width, height - wallFoot, design.grain || 0);
    paint.save();
    paint.beginPath();
    paint.rect(0, wallFoot, width, height - wallFoot);
    paint.clip();
    for (const x of design.lights) ovalLight(paint, x + 21, 486, 114, 107, palette.light, '55');
    if (design.daybreak) {
      const x = design.daybreak;
      shape(paint, [[x - 48,wallFoot],[x + 28,wallFoot],[x + 169,570],[x + 42,570]], '#e6eeda48');
      shape(paint, [[x - 28,wallFoot],[x - 24,wallFoot],[x + 67,570],[x + 61,570]], '#65746c59');
      shape(paint, [[x + 7,wallFoot],[x + 11,wallFoot],[x + 124,570],[x + 117,570]], '#65746c59');
    }
    wash(paint, 0, wallFoot, width, height - wallFoot, [[0,'#28272555'],[.16,'#2827250a'],[.64,'#28272500'],[1,'#29241d39']]);
    paint.restore();
  }

  function cassattPartitions(paint, width, sections, palette) {
    for (const [index, item] of sections.entries()) {
      const x = 35 + index * 385, panelWidth = Math.min(385, width - x);
      wash(paint, x, 60, panelWidth, wallFoot - 60, [[0,palette.shade],[.36,item.color],[.82,item.color],[1,palette.dado]]);
      grainMark(paint, x, 79, panelWidth, 309, index);
      box(paint, x + 1, 81, 4, 312, '#f0ddca47');
      box(paint, x + panelWidth - 5, 81, 3, 312, '#3c3a364a');
      box(paint, x, 393, panelWidth, 2, '#e6cfaa50');
      box(paint, x, 395, panelWidth, 10, palette.dado);
      ovalLight(paint, x + 192, 188, 177, 115, palette.light, '48');
    }
    heading(paint, width, palette, {bays:385}, 0);
    for (let x = 228; x < width; x += 385) {
      box(paint, x - 2, 88, 4, 26, '#5f544a');
      box(paint, x - 17, 112, 34, 9, '#353837');
      box(paint, x - 14, 114, 28, 2, '#6b6759');
      box(paint, x - 13, 119, 26, 2, '#d7bb85');
      box(paint, x - 10, 121, 20, 2, '#f7e6bb');
    }
  }

  function drawShell(zone, width, height, sections = []) {
    const design = scenes[zone];
    if (!design || (zone === 'tempI' && !sections.length)) return false;
    const palette = palettes[design.style];
    const offset = window.ORSAY_CONTINUOUS_ROOMS?.offset?.() || 0;
    const key = zone + ':' + width + ':' + height + ':' + offset;
    let layer = layers.get(key);
    if (!layer) {
      layer = document.createElement('canvas');
      layer.width = width;
      layer.height = height;
      const paint = layer.getContext('2d');
      if (!paint?.createRadialGradient) return false;
      heading(paint, width, palette, design, offset);
      plaster(paint, width, palette, design, offset);
      parquet(paint, width, height, palette, design, offset);
      if (zone === 'tempI') cassattPartitions(paint, width, sections, palette);
      if (layers.size >= surfaceLimit) layers.delete(layers.keys().next().value);
      layers.set(key, layer);
    }
    ctx.drawImage(layer, 0, 0);
    return true;
  }

  function drawArtworkLight(zone, x, top) {
    if (!scenes[zone]) return false;
    box(ctx, x - 2, top - 49, 4, 22, '#54564f');
    box(ctx, x - 1, top - 48, 2, 17, '#969286');
    box(ctx, x - 16, top - 29, 32, 5, '#373d39');
    box(ctx, x - 13, top - 30, 26, 2, '#69706a');
    box(ctx, x - 13, top - 25, 26, 2, '#e0c79a');
    box(ctx, x - 10, top - 23, 20, 1, '#f9ebc8');
    return true;
  }

  function drawDoor(zone, x, type) {
    const design = scenes[zone];
    if (!design) return false;
    const palette = palettes[design.style];
    const half = type === 'temporary' ? 55 : 57;
    const inside = type === 'temporary' ? 36 : 33;
    const top = 122;
    const threshold = type === 'temporary' ? 474 : type === 'opening' ? 463 : 452;
    const lip = type === 'temporary' ? 65 : type === 'opening' ? 68 : 64;
    const lintel = type === 'temporary' ? palette.dado : palette.shade;
    if (!ctx?.createLinearGradient || !ctx?.createRadialGradient) return false;
    ovalLight(ctx, x, 259, 125, 146, '#292b25', '4b');
    box(ctx, x - half, top, half * 2, wallFoot - top, lintel);
    box(ctx, x - half + 4, top + 5, half * 2 - 8, wallFoot - top - 5, palette.plaster);
    box(ctx, x - half + 8, top + 10, half * 2 - 16, wallFoot - top - 10, '#565952');
    box(ctx, x - inside - 8, top + 14, 2 * inside + 16, wallFoot - top - 14, '#353e3c');
    wash(ctx, x - inside, top + 25, inside * 2, 193, [[0,'#596563'],[.47,'#919f95'],[1,'#87958a']]);
    box(ctx, x - inside, 338, inside * 2, 5, '#596459');
    wash(ctx, x - inside, 343, inside * 2, wallFoot - 343, [[0,'#aaa18b'],[1,'#7f725b']]);
    shape(ctx, [[x - inside - 8,top + 14],[x - inside,top + 25],[x - inside,wallFoot],[x - inside - 8,wallFoot]], '#6f766d');
    shape(ctx, [[x + inside + 8,top + 14],[x + inside,top + 25],[x + inside,wallFoot],[x + inside + 8,wallFoot]], '#49554f');
    box(ctx, x - half, top, half * 2, 3, palette.highlight);
    box(ctx, x - half + 4, top + 5, 3, wallFoot - top - 5, palette.highlight);
    box(ctx, x + half - 8, top + 5, 3, wallFoot - top - 5, palette.shade);
    box(ctx, x - half, wallFoot - 3, half * 2, 6, palette.dado);
    box(ctx, x - inside, wallFoot + 1, inside * 2, 2, palette.highlight);
    shape(ctx, [[x - inside,wallFoot + 3],[x + inside,wallFoot + 3],[x + lip,threshold],[x - lip,threshold]], '#cfb89856');
    box(ctx, x - lip + 1, threshold - 1, lip * 2 - 2, 1, '#67574837');
    return true;
  }

  function drawForeground({zone, left, right, height}) {
    if (!zone.startsWith('0-')) return false;
    const id = zone.slice(2);
    const special = {'temp-i':'tempI', 'temp-ii':'tempII'};
    const key = /^\d/.test(id) ? 'room' + id : special[id] || id.replace('lille-', 'lille').replace('seine-', 'seine');
    const design = scenes[key];
    if (!design) return false;
    const palette = palettes[design.style], width = right - left;
    box(ctx, left, foreEdge, width, height - foreEdge, palette.dado);
    box(ctx, left, foreEdge, width, 4, palette.highlight);
    box(ctx, left, foreEdge + 4, width, 2, palette.shade);
    box(ctx, left + 4, foreEdge + 11, width - 8, height - foreEdge - 17, palette.shade);
    box(ctx, left + 6, foreEdge + 12, width - 12, height - foreEdge - 21, palette.plaster);
    box(ctx, left, height - 8, width, 8, palette.dado);
    return true;
  }

  window.ORSAY_GROUND_GALLERY_ART = Object.freeze({drawShell, drawDoor, drawArtworkLight, drawForeground});
})();
