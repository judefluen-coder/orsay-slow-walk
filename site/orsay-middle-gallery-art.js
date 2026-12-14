// Mid-level architectural treatments. Colors without room-level photographs
// are neutral visual studies. Existing work, guide, and passage layers remain
// responsible for all displayed images and interactive openings.
(() => {
  'use strict';

  const floorY = 415;
  const cachedSurfaces = new Map();
  const roomProfiles = {
    room55: {plaster: '#b8aea0', shadow: '#8c8278', trim: '#ad9e8a', lights: [315, 491, 686], divisions: [243, 601]},
    room56: {plaster: '#a6aca6', shadow: '#747b76', trim: '#9d9d8c', lights: [300, 514, 690], divisions: [226, 394, 617]},
    room57: {plaster: '#9da2a1', shadow: '#696f73', trim: '#898c89', lights: [248, 490, 707], divisions: [114, 783], vault: true},
    room58: {plaster: '#beb8a8', shadow: '#8b8679', trim: '#aca38e', lights: [285, 455, 690], divisions: [230, 755], vault: true},
    room59: {plaster: '#aaa29d', shadow: '#797370', trim: '#8f827f', lights: [278, 490, 737], divisions: [302, 641]},
    room60: {plaster: '#b1aaa1', shadow: '#7c766d', trim: '#a39281', lights: [339, 486, 682], divisions: [242, 550]},
    room61: {plaster: '#d2cdc1', shadow: '#aeaa9d', trim: '#b8ada0', lights: [318, 501, 663], divisions: [231, 415, 742], stone: true},
    room62: {plaster: '#c7c7bc', shadow: '#a0a196', trim: '#a8a99a', lights: [328, 503, 692], divisions: [271, 606], stone: true},
    room63: {plaster: '#c9c6bb', shadow: '#9ea098', trim: '#abac9e', lights: [253, 500, 678], divisions: [330, 604], stone: true},
    room64: {plaster: '#c5c9c3', shadow: '#9ca6a1', trim: '#a8b2a9', lights: [269, 491, 668], divisions: [348, 605, 757], stone: true},
    room65: {plaster: '#d3cabb', shadow: '#ad9e8f', trim: '#b8a38d', lights: [304, 505, 664], divisions: [242, 590, 740], stone: true},
    room66: {plaster: '#c1b7a8', shadow: '#937e6e', trim: '#a98e76', lights: [272, 506, 684], divisions: [143, 766], stone: true},
    room67: {plaster: '#b6bbb5', shadow: '#858e8a', trim: '#a5aaa0', lights: [176, 315, 458, 613, 738], divisions: [257, 544]},
    room68: {plaster: '#a8afa9', shadow: '#747e7b', trim: '#9a9e93', lights: [289, 487, 706], divisions: [224, 579]},
    room69a: {plaster: '#b4b2a5', shadow: '#7f827a', trim: '#a4a492', lights: [316, 509, 698], divisions: [230, 406, 579]},
    room69b: {plaster: '#b4b2a5', shadow: '#7f827a', trim: '#a4a492', lights: [313, 506, 693], divisions: [218, 398, 594]},
    room70: {plaster: '#aeb4aa', shadow: '#78837b', trim: '#a0a696', lights: [242, 467, 714], divisions: [337, 610]},
    room71: {plaster: '#b4b0a6', shadow: '#808078', trim: '#a09d8e', lights: [259, 489, 708], divisions: [307, 597, 788]},
    room72: {plaster: '#b0b4ae', shadow: '#7e8884', trim: '#99a79d', lights: [236, 470, 706], divisions: [359, 590]}
  };
  // These treatments distinguish the authored rooms within their documented
  // museum families. They do not establish measured partition or opening shapes.
  const roomStructures = {
    room55: {wall: 'pilasters', door: 'arch'},
    room56: {wall: 'ashlar', door: 'stone'},
    room57: {wall: 'ashlar', door: 'arch'},
    room58: {wall: 'pilasters', door: 'stone'},
    room59: {wall: 'panels', door: 'arch'},
    room60: {wall: 'alcove', door: 'flush'},
    room61: {wall: 'timber', door: 'timber'},
    room62: {wall: 'alcove', door: 'timber'},
    room63: {wall: 'rails', door: 'flush'},
    room64: {wall: 'rails', door: 'flush'},
    room65: {wall: 'pilasters', door: 'timber'},
    room66: {wall: 'timber', door: 'timber'},
    room67: {wall: 'pilasters', door: 'stone'},
    room68: {wall: 'rails', door: 'flush'},
    room69a: {wall: 'alcove', door: 'stone'},
    room69b: {wall: 'alcove', door: 'stone'},
    room70: {wall: 'panels', door: 'flush'},
    room71: {wall: 'rails', door: 'flush'},
    room72: {wall: 'panels', door: 'flush'}
  };
  const doorFinishes = {
    arch: {body: '#aca191', light: '#e4d8bf', shade: '#776d60', reveal: '#b4a48c', inside: '#655e59'},
    stone: {body: '#a7a598', light: '#dfd8c6', shade: '#73736b', reveal: '#a7a497', inside: '#5a615d'},
    timber: {body: '#855e48', light: '#c8a282', shade: '#513e33', reveal: '#a17b5e', inside: '#615c54'},
    flush: {body: '#747e7c', light: '#bac3b6', shade: '#4a5556', reveal: '#99a39b', inside: '#4b585d'}
  };

  function mark(paint, x, y, width, height, color) {
    if (width <= 0 || height <= 0) return;
    paint.fillStyle = color;
    paint.fillRect(Math.round(x), Math.round(y), Math.round(width), Math.round(height));
  }

  function vertical(paint, x, y, width, height, colors) {
    const shade = paint.createLinearGradient(0, y, 0, y + height);
    colors.forEach((color, i) => shade.addColorStop(i / (colors.length - 1), color));
    mark(paint, x, y, width, height, shade);
  }

  function shape(paint, points, color) {
    paint.beginPath();
    paint.moveTo(...points[0]);
    for (const point of points.slice(1)) paint.lineTo(...point);
    paint.closePath();
    if (color) {
      paint.fillStyle = color;
      paint.fill();
    }
  }

  function line(paint, points, width, color) {
    paint.beginPath();
    paint.moveTo(...points[0]);
    for (const point of points.slice(1)) paint.lineTo(...point);
    paint.strokeStyle = color;
    paint.lineWidth = width;
    paint.stroke();
  }

  function grain(x, y, seed) {
    return ((Math.imul(x + 23 + seed, 59357) ^ Math.imul(y + 271, 31019)) >>> 7) & 255;
  }

  function texture(paint, x, y, width, height, light, shadow, seed) {
    for (let row = 0; row < height; row += 6) {
      for (let col = grain(row, x, seed) % 23; col < width - 5; col += 23) {
        const fleck = grain(col, row, seed);
        if (fleck > 110) continue;
        mark(paint, x + col, y + row + fleck % 3, 1 + fleck % 5, 1, fleck % 2 ? light : shadow);
      }
    }
  }

  function glow(paint, x, y, width, height, color) {
    const wash = paint.createRadialGradient(x, y, 8, x, y, Math.max(width, height) / 2);
    wash.addColorStop(0, color);
    wash.addColorStop(1, '#0000');
    mark(paint, x - width / 2, y - height / 2, width, height, wash);
  }

  function stoneFloor(paint, width, height, cool = false) {
    const tiles = cool ? ['#969691', '#a1a19b', '#a8a79e', '#939591'] : ['#a6a193', '#aaa79a', '#9d9a90', '#b2ada0'];
    mark(paint, 0, floorY, width, height - floorY, tiles[0]);
    for (let row = 0, y = floorY; y < height; row++) {
      const depth = 27 + row * 4;
      for (let column = 0, x = -(row % 2) * 76; x < width; x += 152, column++) {
        const color = tiles[(row + column * 3) % tiles.length];
        mark(paint, x, y, 152, depth, color);
        mark(paint, x, y, 152, 2, '#6d6f6861');
        mark(paint, x + 1, y + 2, 149, 1, '#e0d8b95c');
        mark(paint, x, y + 2, 1, depth - 2, '#6e6d613f');
      }
      y += depth;
    }
    texture(paint, 0, floorY, width, height - floorY, '#f0dec43e', '#524c3f26', 91);
    vertical(paint, 0, floorY, width, 35, ['#2b282c5e', '#2b282c18', '#0000']);
    vertical(paint, 0, height - 52, width, 52, ['#0000', '#514b404a']);
  }

  function plankFloor(paint, width, height, kind = 'oak') {
    const colors = kind === 'plum' ? ['#695346', '#785e4d', '#735949', '#866a55'] :
      kind === 'balcony' ? ['#99806b', '#a0876e', '#a99075', '#9a866f'] :
        ['#897565', '#826f5e', '#917e6e', '#856e5e'];
    mark(paint, 0, floorY, width, height - floorY, colors[0]);
    for (let y = floorY, row = 0; y < height; row++) {
      const depth = 16 + row * 2;
      const pitch = 137 + row * 8;
      for (let x = -((row * 39 + 30) % pitch), i = 0; x < width; x += pitch, i++) {
        const shade = grain(i, row, 109) % colors.length;
        mark(paint, x, y, pitch, depth, colors[shade]);
        mark(paint, x, y, pitch, 1, '#4e3a31a1');
        mark(paint, x + 1, y + 1, pitch - 2, 1, '#d9bd9c55');
        mark(paint, x, y + 1, 1, depth - 1, '#45382f7a');
        for (let fiber = 4; fiber < depth - 1; fiber += 4) {
          const end = grain(x, y + fiber, 27);
          mark(paint, x + 11 + end % 27, y + fiber, 24 + end % 47, 1, end % 2 ? '#e4c6a052' : '#523f3526');
        }
      }
      y += depth;
    }
    vertical(paint, 0, floorY, width, 40, ['#241d205e', '#31252321', '#0000']);
    vertical(paint, 0, height - 48, width, 48, ['#0000', '#33251d4c']);
  }

  function roomRoof(paint, width, vault) {
    vertical(paint, 0, 0, width, 84, ['#383e41', '#5e6765', '#41494b']);
    for (let x = 20; x < width; x += 182) {
      const w = Math.min(150, width - x - 8);
      vertical(paint, x + 6, 5, w - 9, 36, ['#6d7a79', '#a0ada6', '#bfc8b9']);
      mark(paint, x, 4, w, 4, '#383f3f');
      mark(paint, x, 41, w, 5, '#3e4a49');
      mark(paint, x + 62, 8, 4, 33, '#4f5f5d');
      mark(paint, x + 66, 8, 1, 33, '#c8d2c140');
      mark(paint, x + 111, 8, 4, 33, '#5a6866');
      shape(paint, [[x + 25, 10], [x + 50, 10], [x + 72, 37], [x + 49, 37]], '#f4f3da29');
    }
    mark(paint, 0, 46, width, 6, '#353f3e');
    mark(paint, 0, 52, width, 2, '#d9d0b37a');
    if (vault) return;
    vertical(paint, 0, 55, width, 24, ['#c2bdab', '#aaab9e', '#747a72']);
    mark(paint, 0, 63, width, 1, '#e6ddc155');
    mark(paint, 0, 78, width, 4, '#636b65');
    mark(paint, 0, 82, width, 2, '#d3c9b170');
  }

  function galleryLighting(paint, heads, plaster, width) {
    paint.save();
    paint.beginPath();
    paint.rect(0, 84, width, 302);
    paint.clip();
    for (const x of heads) {
      glow(paint, x, 153, 205, 283, '#fff2d844');
      const cone = paint.createLinearGradient(0, 111, 0, 348);
      cone.addColorStop(0, '#ffefcc21');
      cone.addColorStop(1, '#0000');
      shape(paint, [[x - 10, 99], [x + 11, 99], [x + 76, 311], [x - 79, 311]], cone);
    }
    paint.restore();
    mark(paint, 0, 83, width, 3, plaster);
  }

  function pilaster(paint, x, head, base, profile) {
    const height = base - head;
    mark(paint, x + 19, head + 2, 10, height, '#44483c3b');
    vertical(paint, x, head, 21, height, [profile.trim, profile.plaster, profile.shadow]);
    mark(paint, x, head, 3, height, '#e4dbc1b0');
    mark(paint, x + 18, head, 3, height, '#58594e85');
    for (const off of [6, 10, 14]) {
      mark(paint, x + off, head + 16, 1, height - 27, '#5a5b5058');
      mark(paint, x + off + 1, head + 16, 1, height - 27, '#e8e0ca40');
    }
    mark(paint, x - 5, head - 9, 31, 5, profile.plaster);
    mark(paint, x - 3, head - 4, 27, 7, profile.trim);
    mark(paint, x - 3, head - 1, 27, 1, '#5d5b4f9c');
    mark(paint, x - 3, base - 9, 27, 7, profile.trim);
    mark(paint, x - 5, base - 2, 31, 5, profile.shadow);
    mark(paint, x - 5, base - 2, 31, 2, '#e4d2b5a8');
  }

  function insetWall(paint, width, profile, variant) {
    const upper = 129;
    const lower = variant === 'alcove' ? 352 : 327;
    const positions = [38, ...profile.divisions, width - 39];
    for (let index = 1; index < positions.length; index++) {
      const x = positions[index - 1] + 8, span = positions[index] - x - 9;
      if (span < 60) continue;
      mark(paint, x, upper, span, lower - upper, profile.shadow);
      vertical(paint, x + 3, upper + 3, span - 8, lower - upper - 6,
        [profile.trim, profile.plaster, profile.plaster, profile.trim]);
      mark(paint, x + 2, upper + 2, 4, lower - upper - 4, '#4d534d48');
      mark(paint, x + span - 3, upper + 2, 2, lower - upper - 4, '#f5ead0a6');
      mark(paint, x + 2, lower - 2, span - 4, 2, '#f7f0d361');
    }
  }

  function lowerAshlar(paint, width, profile, seed) {
    for (let row = 0, y = 300; y < 399; row++, y += 32) {
      const offset = row % 2 ? -60 : 0;
      for (let x = offset; x < width; x += 120) {
        const face = grain(x, y, seed) % 2 ? profile.trim : profile.shadow;
        vertical(paint, x, y, 119, 31, [profile.trim, face]);
        mark(paint, x, y, 119, 2, '#e2d5ba7a');
        mark(paint, x + 117, y + 2, 2, 29, '#51564e4f');
      }
    }
    mark(paint, 0, 296, width, 4, '#d5c8ae');
    mark(paint, 0, 300, width, 2, '#626157');
  }

  function timberWainscot(paint, width, profile) {
    const y = 335;
    vertical(paint, 0, y, width, 67, ['#b08c6a', '#967450', '#6d5546']);
    for (let x = 54; x < width - 84; x += 129) {
      const span = Math.min(108, width - x - 36);
      mark(paint, x, y + 10, span, 45, '#775c49');
      vertical(paint, x + 3, y + 13, span - 6, 38, ['#b68d69', '#a17e5f', '#8d6b53']);
      mark(paint, x + 3, y + 13, span - 6, 1, '#d7ad867f');
      texture(paint, x + 4, y + 16, span - 9, 29, '#ce9d763f', '#69473640', x % 83);
    }
    mark(paint, 0, y, width, 5, '#c4a180');
    mark(paint, 0, y + 5, width, 2, '#6d5445');
    mark(paint, 0, 398, width, 4, profile.trim);
  }

  function displayRails(paint, width, profile) {
    mark(paint, 0, 113, width, 3, profile.shadow);
    mark(paint, 0, 116, width, 2, '#e4e0cf');
    mark(paint, 0, 358, width, 7, profile.shadow);
    mark(paint, 0, 358, width, 2, '#ded4bb');
    mark(paint, 0, 364, width, 1, '#6b6d63');
    for (const x of profile.divisions) {
      mark(paint, x - 4, 116, 12, 243, profile.trim);
      mark(paint, x - 4, 116, 2, 243, '#eae5d07b');
      mark(paint, x + 6, 118, 2, 239, '#60696383');
    }
  }

  function wallStructure(paint, width, profile, family, seed) {
    if (family === 'pilasters') {
      mark(paint, 0, 101, width, 5, profile.trim);
      mark(paint, 0, 106, width, 1, '#e1d7bd96');
      for (const x of profile.divisions) pilaster(paint, x, 123, 401, profile);
    }
    if (family === 'ashlar') lowerAshlar(paint, width, profile, seed);
    if (family === 'alcove' || family === 'panels') insetWall(paint, width, profile, family);
    if (family === 'timber') timberWainscot(paint, width, profile);
    if (family === 'rails') displayRails(paint, width, profile);
  }

  function backWall(paint, width, profile, seed, family) {
    const {plaster, shadow, trim, divisions, lights, vault} = profile;
    const wallTop = vault ? 53 : 84;
    vertical(paint, 0, wallTop, width, floorY - wallTop, [shadow, plaster, plaster, shadow]);
    texture(paint, 0, wallTop, width, floorY - wallTop, '#e5dbc45e', '#61605233', seed);
    for (const x of divisions) {
      mark(paint, x, 94, 11, 275, '#55594c16');
      mark(paint, x, 94, 3, 267, '#c4bca143');
      mark(paint, x + 3, 94, 2, 267, '#55594c3e');
    }
    // The pale display partitions continue past the rail into the shallow
    // soffit. Warm mounting edges stay over the documented stone walkway.
    if (profile.stone) {
      mark(paint, 0, 97, width, 2, '#ddd7c0');
      mark(paint, 0, 100, width, 2, '#89867b');
      for (const x of divisions) {
        vertical(paint, x - 1, 102, 9, 248, ['#cfccbd', '#bab7aa', '#9e9e93']);
        mark(paint, x + 1, 107, 2, 233, '#eee3cc75');
        mark(paint, x + 8, 105, 1, 243, '#7776675e');
      }
    }
    mark(paint, 0, 352, width, 2, '#f1e7ca60');
    vertical(paint, 0, 354, width, 48, [trim, shadow]);
    texture(paint, 0, 356, width, 44, '#e1d4bc35', '#504c3d38', seed + 10);
    mark(paint, 0, 361, width, 3, '#655e504a');
    mark(paint, 0, 364, width, 2, '#e9dbba48');
    mark(paint, 0, 400, width, 5, '#656459');
    mark(paint, 0, 405, width, 4, '#c9bea5');
    mark(paint, 0, 409, width, 6, '#67635a');
    wallStructure(paint, width, profile, family, seed);
    if (!vault) galleryLighting(paint, lights, plaster, width);
  }

  function room(paint, width, height, id, profile) {
    roomRoof(paint, width, profile.vault);
    backWall(paint, width, profile, Number(id.slice(4, 6)) * 17, roomStructures[id].wall);
    if (profile.stone) stoneFloor(paint, width, height);
    else plankFloor(paint, width, height);
    window.ORSAY_ARCHITECTURE_REFINEMENT?.gallerySurface(paint,width,'middle',0,profile.stone);
    for (const x of profile.lights) glow(paint, x * 1.02, 457, 164, 82, '#f4dea126');
    if (profile.stone) {
      // Separate exhibit platform material from the verified stone circulation strip.
      for (const [x, end] of id === 'room66' ? [[145, 755]] : [[247, 743]]) {
        mark(paint, x, 398, end - x, 17, '#81634e');
        mark(paint, x, 399, end - x, 2, '#c8a17a');
        mark(paint, x + 3, 410, end - x - 6, 2, '#ad815d41');
      }
    }
  }

  function archPoints(x, y, width, height, spring) {
    return [[x, y + height], [x, y + spring], [x + Math.round(width * .12), y + 11],
      [x + Math.round(width * .26), y + 3], [x + Math.round(width * .43), y],
      [x + Math.round(width * .57), y], [x + Math.round(width * .74), y + 3],
      [x + Math.round(width * .88), y + 11], [x + width, y + spring], [x + width, y + height]];
  }

  function glassArch(paint, x, y, width, height, mode) {
    const shadows = mode === 'bridge';
    shape(paint, archPoints(x - 7, y - 7, width + 14, height + 12, 45), '#c7bbb0');
    shape(paint, archPoints(x - 4, y - 3, width + 8, height + 6, 43), '#736e64');
    paint.save();
    shape(paint, archPoints(x, y, width, height, 40));
    paint.clip();
    vertical(paint, x, y, width, height, shadows ? ['#74888d', '#a4b9b9', '#d6ded2'] :
      ['#809a9e', '#a7baba', '#d9d7c0']);
    for (let mullion = x + 18; mullion < x + width; mullion += 30) {
      mark(paint, mullion, y, 3, height, '#586d71');
      mark(paint, mullion + 3, y, 1, height, '#cbd7c5b0');
    }
    for (let bar = y + 36; bar < y + height; bar += 31) {
      mark(paint, x, bar, width, 3, '#637c7e');
      mark(paint, x, bar + 3, width, 1, '#c8d5c8');
    }
    mark(paint, x + width / 2, y, 5, height, '#53676b');
    shape(paint, [[x + 26, y], [x + 50, y], [x + 117, y + height], [x + 98, y + height]], '#fff9d644');
    shape(paint, [[x + 53, y], [x + 59, y], [x + 131, y + height], [x + 126, y + height]], '#fff9d625');
    texture(paint, x, y, width, height, '#fff5cc38', '#637c7030', x % 117);
    paint.restore();
    mark(paint, x - 9, y + height - 3, width + 18, 5, '#a1927e');
    mark(paint, x - 11, y + height + 2, width + 22, 4, '#d5c8ad');
    mark(paint, x - 8, y + height + 6, width + 16, 9, '#796f61');
  }

  function railing(paint, left, width, beamY, phase = 0) {
    mark(paint, left, beamY, width, 8, '#4b5653');
    mark(paint, left, beamY - 3, width, 3, '#d2c09f');
    mark(paint, left, beamY + 7, width, 2, '#8f9382');
    for (let x = left + 9 + phase; x < left + width - 4; x += 51) {
      mark(paint, x, beamY + 8, 4, floorY - beamY - 13, '#455451');
      mark(paint, x + 4, beamY + 11, 1, floorY - beamY - 18, '#bdc3ac');
      mark(paint, x + 5, beamY + 9, 44, floorY - beamY - 14, '#5b878428');
      shape(paint, [[x + 8, beamY + 10], [x + 16, beamY + 10],
        [x + 31, floorY - 5], [x + 22, floorY - 5]], '#e4e7cb28');
    }
    for (let x = left + 2; x < left + width - 15; x += 262) {
      vertical(paint, x, beamY - 4, 16, floorY - beamY + 4, ['#c2b399', '#9b8d78', '#776f61']);
      mark(paint, x + 3, beamY, 3, floorY - beamY - 2, '#d0bf9e99');
      mark(paint, x - 3, beamY - 8, 22, 6, '#d2c4a9');
      mark(paint, x - 1, floorY - 7, 18, 7, '#ada086');
    }
    mark(paint, left, floorY - 5, width, 5, '#797161');
    mark(paint, left, floorY, width, 3, '#d5c5a681');
  }

  function nave(paint, left, width, top, mode) {
    const dark = mode === 'rodin';
    paint.save();
    paint.beginPath();
    paint.rect(left, top, width, floorY - top);
    paint.clip();
    vertical(paint, left, top, width, floorY - top, dark ? ['#817d70', '#acaa93', '#6d6e62'] :
      ['#939184', '#b4ab96', '#7c7a6c']);
    texture(paint, left, top, width, floorY - top, '#f6dfb329', '#5a514331', 92);
    mark(paint, left, top, width, 4, '#ded5ba');
    mark(paint, left, top + 4, width, 4, '#848478');
    const pitch = mode === 'south' ? 237 : 266;
    for (let x = left - 14; x < left + width; x += pitch) {
      glassArch(paint, x + 20, top + 25, pitch - 47, 137, 'nave');
      vertical(paint, x + 4, top + 20, 10, 229, ['#c0ae93', '#aa9d87', '#746c60']);
      mark(paint, x + 5, top + 22, 2, 174, '#d6c4a4');
      mark(paint, x + 11, top + 24, 2, 171, '#73685a');
      for (let lower = x + 31; lower < x + pitch - 44; lower += 62) {
        mark(paint, lower, top + 184, 48, 44, '#706f64');
        vertical(paint, lower + 3, top + 187, 42, 36, ['#726e62', '#9e977d']);
        mark(paint, lower + 3, top + 187, 42, 2, '#b3a992');
      }
    }
    mark(paint, left, top + 174, width, 3, '#a99880');
    mark(paint, left, top + 231, width, 8, '#6f7168');
    for (let x = left + 11; x < left + width; x += 117) {
      shape(paint, [[x, top + 242], [x + 57, top + 242], [x + 106, 410], [x - 18, 410]], '#e2cda445');
    }
    railing(paint, left, width, mode === 'south' ? 338 : 331);
    paint.restore();
  }

  function balcony(paint, width, height, id) {
    roomRoof(paint, width, false);
    plankFloor(paint, width, height, 'balcony');
    if (id === 'rodin') {
      const profile = {plaster: '#a8a08e', shadow: '#696c61', trim: '#938976',
        divisions: [82, 235, 526, 582, 1516], lights: [470, 1165], vault: false};
      backWall(paint, width, profile, 81);
      nave(paint, 590, width - 630, 108, 'rodin');
      for (const x of [580, width - 84]) {
        vertical(paint, x, 103, 17, 312, ['#cabd9f', '#b4aa96', '#968d76']);
        mark(paint, x + 1, 107, 4, 295, '#dcccac');
        mark(paint, x + 14, 111, 2, 294, '#786f60');
      }
    } else {
      nave(paint, 0, width, 94, id === 'middleSouthWing' ? 'south' : 'seine');
    }
    for (let x = id === 'rodin' ? 670 : 118; x < width; x += 270) {
      shape(paint, [[x, floorY], [x + 61, floorY], [x + 128, 577], [x + 50, 577]], '#f3ce9a33');
      line(paint, [[x + 51, floorY], [x + 103, 568]], 2, '#f3d6b240');
    }
  }

  function westConnector(paint, width, height) {
    roomRoof(paint, width, false);
    vertical(paint, 0, 84, width, 331, ['#8d8b83', '#c2bcae', '#beb6a4', '#8b8172']);
    texture(paint, 0, 87, width, 324, '#eadbb742', '#665c4933', 44);
    for (let x = 6; x < width; x += 370) {
      mark(paint, x + 22, 110, 3, 272, '#d8c9af96');
      mark(paint, x + 25, 110, 2, 272, '#7d735d7a');
      mark(paint, x + 5, 111, 36, 5, '#838071');
      mark(paint, x + 11, 116, 24, 2, '#c9b592');
      glow(paint, x + 23, 173, 144, 175, '#fff4cf3d');
    }
    mark(paint, 0, 369, width, 3, '#d8c6a4');
    vertical(paint, 0, 373, width, 42, ['#9f9887', '#7f7b6b', '#656759']);
    mark(paint, 0, 409, width, 3, '#c7b99f');
    stoneFloor(paint, width, height);
  }

  function medalCase(paint, x) {
    const base = 472, w = 178, height = 75, top = 343;
    shape(paint, [[x - 3, base - 2], [x + w + 12, base - 2], [x + w + 28, base + 8], [x - 19, base + 8]], '#493d3055');
    for (const leg of [x + 11, x + w - 18]) {
      vertical(paint, leg, 419, 9, 51, ['#665d4b', '#948375', '#4d463a']);
      mark(paint, leg + 2, 422, 2, 43, '#c9b19a75');
      mark(paint, leg - 3, 468, 15, 3, '#3e392d');
    }
    vertical(paint, x, top, w, height, ['#565446', '#b6aa8e', '#716955']);
    mark(paint, x + 5, top + 5, w - 10, 61, '#98aaa298');
    vertical(paint, x + 8, top + 11, w - 16, 47, ['#625f52', '#8c866d', '#999179']);
    for (let i = 0; i < 3; i++) {
      const trayX = x + 19 + 52 * i;
      mark(paint, trayX, top + 20, 38, 25, '#565e57');
      mark(paint, trayX + 2, top + 22, 34, 19, '#736f61');
      shape(paint, [[trayX + 15, top + 24], [trayX + 23, top + 24], [trayX + 26, top + 27], [trayX + 26, top + 34],
        [trayX + 22, top + 37], [trayX + 14, top + 37], [trayX + 11, top + 34], [trayX + 11, top + 28]], '#a98e58');
      mark(paint, trayX + 15, top + 26, 5, 7, '#d0b474');
    }
    shape(paint, [[x + 13, top + 6], [x + 45, top + 6], [x + 102, top + 58], [x + 75, top + 58]], '#f0f1dc35');
    mark(paint, x, top, w, 3, '#ded4b6');
    mark(paint, x, top + 67, w, 3, '#d3bf97');
    mark(paint, x, top + 70, w, 6, '#675d4c');
  }

  function medalBridge(paint, width, height) {
    roomRoof(paint, width, false);
    vertical(paint, 0, 84, width, 331, ['#8e968f', '#a2aaa4', '#687471']);
    for (let x = 24; x < width - 38; x += 174) {
      glassArch(paint, x + 11, 108, 126, 204, 'bridge');
    }
    railing(paint, 0, width, 344, 11);
    stoneFloor(paint, width, height, true);
    for (const x of [106, 274, 448, 623, 800]) {
      shape(paint, [[x - 31, floorY], [x + 27, floorY], [x + 73, 599], [x + 8, 599]], '#ead6a83a');
    }
    medalCase(paint, 294);
    medalCase(paint, 586);
  }

  function pavilion(paint, width, height, id) {
    const upper = id !== 'pav2';
    const high = id === 'pav4';
    const plum = high ? ['#312936', '#684e5d', '#533b49'] : ['#352b36', '#68515f', '#4c3947'];
    vertical(paint, 0, 0, width, floorY, plum);
    texture(paint, 288, 54, width - 288, 342, '#edccb644', '#2d26333a', high ? 89 : 41);
    mark(paint, 0, 0, width, 34, '#342c35');
    mark(paint, 0, 34, width, 5, '#a8907f');
    mark(paint, 0, 39, width, 9, '#43323b');
    const rail = upper ? 246 : 197;
    if (upper) {
      vertical(paint, 26, 0, 223, floorY, high ? ['#d1cfc0', '#8b7e80', '#504856'] :
        ['#c6c7bb', '#756d73', '#453d49']);
      shape(paint, [[25, 0], [249, 0], [214, 66], [66, 79]], '#d8dfce');
      for (let x = 54; x < 243; x += 39) {
        line(paint, [[x, 0], [x - 8, 74]], 4, '#738786');
        line(paint, [[x + 3, 0], [x - 5, 73]], 1, '#b6c4b9');
      }
      mark(paint, 27, 75, 219, 6, '#bbaea3');
      const levels = high ? [107, rail, 368] : [93, rail, 357];
      for (const y of levels) {
        vertical(paint, 43, y - 5, 180, 81, ['#413842', '#6d5a61', '#3a2d35']);
        mark(paint, 43, y + 19, 178, 21, '#b69083');
        mark(paint, 43, y + 19, 178, 2, '#e2b8a5');
        mark(paint, 45, y - 10, 177, 3, '#dac5ab');
        for (let x = 48; x < 217; x += 38) {
          mark(paint, x, y - 7, 33, 26, '#92a49936');
          mark(paint, x, y - 7, 2, 27, '#cbbfb0a0');
          shape(paint, [[x + 7, y - 6], [x + 11, y - 6], [x + 20, y + 19], [x + 15, y + 19]], '#f5e6cc53');
        }
        glow(paint, 113, y + 55, 128, 45, '#ffdf9f29');
      }
      vertical(paint, 248, 0, 40, floorY, ['#a25149', '#bc6858', '#8c4540']);
      mark(paint, 248, 0, 5, floorY, '#d28164');
      mark(paint, 282, 0, 6, floorY, '#583039');
    } else {
      vertical(paint, 35, 52, 195, 345, ['#b77360', '#9a5f50', '#7d463e']);
      mark(paint, 35, 53, 6, 345, '#db9a7e');
      mark(paint, 226, 54, 4, 342, '#5a343b');
      mark(paint, 234, 66, 632, 2, '#d0aa9060');
    }
    const heads = id === 'pav2' ? [340, 620, 786] : high ? [384, 514, 676, 793] : [344, 474, 654];
    galleryLighting(paint, heads, '#a4857631', width);
    const baseX = upper ? 288 : 35;
    mark(paint, baseX, 392, width - baseX, 10, '#745654');
    mark(paint, baseX, 402, width - baseX, 4, '#a17c68');
    mark(paint, 0, 409, width, 6, '#6c534c');
    plankFloor(paint, width, height, 'plum');
    shape(paint, [[48, floorY], [upper ? 241 : 210, floorY], [357, 558], [130, 558]], '#edc98c2d');
    for (const [i, x] of heads.entries()) {
      glow(paint, x + 4 * i, 479, 168, 94, '#eab78c28');
    }
  }

  function dome(paint, large) {
    const outer = large ? [[153, 116], [188, 73], [253, 31], [327, 7], [573, 7], [647, 31], [712, 73], [747, 116]] :
      [[77, 160], [125, 104], [215, 78], [685, 78], [775, 104], [823, 160]];
    const inner = large ? [[166, 111], [202, 75], [263, 38], [336, 17], [564, 17], [637, 38], [698, 75], [734, 111]] :
      [[97, 154], [138, 111], [221, 91], [679, 91], [762, 111], [803, 154]];
    shape(paint, outer, '#8d8370');
    paint.save();
    shape(paint, inner);
    paint.clip();
    vertical(paint, 77, 7, 746, 160, large ? ['#eee6ca', '#d2cbb7', '#bab6a2'] :
      ['#ded5bf', '#c5c6b6', '#9da99d']);
    for (const x of [263, 331, 386, 450, 514, 569, 637]) {
      const bottom = 450 + (x - 450) * 1.42;
      line(paint, [[x, large ? 10 : 83], [Math.round((x + bottom) / 2), large ? 55 : 115], [bottom, large ? 112 : 157]],
        x === 450 ? 5 : 3, '#8a897956');
      line(paint, [[x + 3, large ? 12 : 85], [bottom + 4, large ? 113 : 158]], 1, '#fcf0cf7b');
    }
    texture(paint, 77, 7, 746, 160, '#fff4dc59', '#6c655833', 97);
    paint.restore();
    line(paint, outer, 3, '#7c7365');
    line(paint, inner, 4, '#e3d4b5');
    if (large) {
      mark(paint, 163, 113, 574, 4, '#e8d9b8');
      mark(paint, 153, 117, 594, 6, '#917e67');
    } else {
      mark(paint, 82, 157, 736, 5, '#e6d8bd');
      mark(paint, 78, 162, 744, 6, '#8e8374');
      for (const x of [78, 806]) {
        vertical(paint, x, 166, 16, 243, ['#c2b59d', '#ad9e86', '#8b7f6c']);
        mark(paint, x + 3, 174, 2, 220, '#e1d4b9');
        mark(paint, x + 11, 174, 3, 220, '#91816d');
        mark(paint, x - 3, 402, 22, 8, '#b29d83');
      }
    }
  }

  function woodwork(paint, x, w, continuous) {
    const top = continuous ? 100 : 119;
    vertical(paint, x, top, w, floorY - top, ['#8b624a', '#976c51', '#644634']);
    mark(paint, x - 2, top, w + 4, 8, '#b48966');
    mark(paint, x - 3, top - 2, w + 6, 3, '#deb890');
    mark(paint, x, top + 10, w, 5, '#553b2e');
    const frames = continuous ? 3 : 2;
    const span = Math.floor((w - 20) / frames);
    for (let i = 0; i < frames; i++) {
      const left = x + 10 + i * span;
      vertical(paint, left, top + 23, span - 5, floorY - top - 46, ['#b18862', '#bda07a', '#997354']);
      mark(paint, left, top + 23, span - 5, 3, '#cfaa82');
      mark(paint, left, top + 27, 3, floorY - top - 58, '#76523b');
      mark(paint, left + span - 7, top + 27, 2, floorY - top - 58, '#d3ae84');
      mark(paint, left, floorY - 24, span - 5, 3, '#6b4836');
      texture(paint, left + 4, top + 27, span - 11, floorY - top - 51, '#e2bb8b47', '#54392830', i * 17);
      const b = left + Math.round(span / 2);
      const y = top + 51;
      line(paint, [[b, y + 41], [b - 6, y + 23], [b - 4, y + 10], [b, y + 3], [b + 4, y + 10], [b + 6, y + 23], [b, y + 41]],
        2, '#8e6048');
      line(paint, [[b - 1, y + 42], [b + 4, y + 52], [b + 2, y + 65]], 1, '#e5bc88');
    }
    mark(paint, x - 3, floorY - 13, w + 6, 5, '#a98160');
    mark(paint, x - 5, floorY - 8, w + 10, 8, '#614636');
  }

  function hearth(paint) {
    vertical(paint, 631, 201, 88, 205, ['#b6a794', '#cdb99e', '#a08a76']);
    mark(paint, 635, 204, 80, 4, '#ead6bc');
    mark(paint, 638, 214, 74, 77, '#927f6c');
    vertical(paint, 643, 219, 64, 67, ['#dbc8ab', '#c7ad91', '#a88e75']);
    line(paint, [[649, 225], [699, 225], [699, 279]], 2, '#ead6b9');
    mark(paint, 628, 295, 95, 9, '#d8c0a1');
    mark(paint, 625, 294, 101, 3, '#f0ddbf');
    mark(paint, 631, 304, 89, 7, '#8d7968');
    vertical(paint, 641, 315, 68, 85, ['#66594c', '#524844', '#918471']);
    shape(paint, archPoints(648, 325, 54, 64, 18), '#383a39');
    for (const x of [654, 667, 681, 694]) mark(paint, x, 363, 3, 25, '#a49273');
    mark(paint, 649, 368, 50, 3, '#c2ab82');
    mark(paint, 644, 395, 63, 4, '#765e49');
    mark(paint, 625, 400, 101, 6, '#e3ccaa');
    mark(paint, 622, 406, 107, 9, '#a28b74');
    mark(paint, 620, 415, 111, 4, '#c7ad8b');
  }

  const shells = {
    medalBridge,
    middleSouthWing: balcony,
    westMiddleWing: westConnector,
    rodin: balcony,
    terrace1870: balcony,
    pav2: pavilion,
    pav3: pavilion,
    pav4: pavilion
  };
  const details = {
    room57: paint => dome(paint, false),
    room58: paint => dome(paint, true),
    room61: paint => woodwork(paint, 613, 113, false),
    room65: hearth,
    room66: paint => woodwork(paint, 145, 610, true)
  };

  function layer(key, width, height, paint) {
    let canvas = cachedSurfaces.get(key);
    if (!canvas) {
      canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const brush = canvas.getContext('2d');
      if (!brush?.createLinearGradient || !brush.createRadialGradient) return null;
      brush.imageSmoothingEnabled = false;
      paint(brush);
      cachedSurfaces.set(key, canvas);
    }
    return canvas;
  }

  function drawShell({id, width, height}) {
    const profile = roomProfiles[id];
    const draw = shells[id];
    if (!profile && !draw) return false;
    const canvas = layer(`shell:${id}:${width}:${height}`, width, height,
      paint => profile ? room(paint, width, height, id, profile) : draw(paint, width, height, id));
    if (!canvas) return false;
    ctx.drawImage(canvas, 0, 0);
    return true;
  }

  function drawDetail({id}) {
    const draw = details[id];
    if (!draw) return false;
    const canvas = layer(`detail:${id}`, SIDE_W, H, draw);
    if (!canvas) return false;
    ctx.drawImage(canvas, 0, 0);
    return true;
  }

  function portalProfile(half, top, curve) {
    if (!curve) return [[-half, floorY], [-half, top], [half, top], [half, floorY]];
    const crown = (n, h) => [Math.round(half * n), top + Math.round(curve * h)];
    return [[-half, floorY], [-half, top + curve], crown(-.88, .55), crown(-.64, .24),
      crown(-.32, .06), [0, top], crown(.32, .06), crown(.64, .24), crown(.88, .55),
      [half, top + curve], [half, floorY]];
  }

  function portalInner(paint, half, top, curve, finish) {
    paint.save();
    shape(paint, portalProfile(half, top, curve));
    paint.clip();
    vertical(paint, -half, top, half * 2, floorY - top, ['#333d41', finish.inside, '#89928a']);
    shape(paint, [[-half, top], [-half + 13, top + 19], [-half + 13, floorY - 41], [-half, floorY]],
      finish.reveal);
    shape(paint, [[half, top], [half - 12, top + 20], [half - 12, floorY - 41], [half, floorY]],
      finish.shade);
    mark(paint, -half + 13, top + 20, 2, floorY - top - 61, '#c7c4b07d');
    mark(paint, half - 14, top + 20, 2, floorY - top - 61, '#363c3c8a');
    shape(paint, [[-half + 13, 374], [half - 12, 374], [half, floorY], [-half, floorY]],
      '#a59177');
    line(paint, [[-15, 375], [-23, floorY]], 1, '#d4bda067');
    line(paint, [[12, 375], [21, floorY]], 1, '#5d514546');
    window.ORSAY_ARCHITECTURE_REFINEMENT?.passage(paint,0,top+20,half-13,374,'#839493');
    paint.restore();
  }

  function wallPortal(paint, style, type) {
    const finish = doorFinishes[style];
    const half = type === 'opening' ? 47 : 44;
    const top = type === 'opening' ? 133 : 135;
    const arch = style === 'arch' ? 31 : 0;
    shape(paint, portalProfile(half + 13, top - 13, arch + (arch ? 4 : 0)), '#4b474294');
    shape(paint, portalProfile(half + 12, top - 12, arch + (arch ? 3 : 0)), finish.body);
    shape(paint, portalProfile(half + 7, top - 7, arch), finish.shade);
    shape(paint, portalProfile(half + 4, top - 4, arch), finish.light);
    portalInner(paint, half, top, arch, finish);

    if (arch) {
      const crown = polygonIndex => portalProfile(half + 12, top - 12, 34)[polygonIndex];
      for (const item of [2, 4, 6, 8]) {
        const [x, y] = crown(item);
        line(paint, [[x, y], [Math.round(x * .83), y + 9]], 1, '#6f655a');
      }
      shape(paint, [[-5, top - 14], [5, top - 14], [4, top - 5], [-4, top - 5]], '#e7d6b9');
      for (const y of [top + 35, top + 100, top + 166, top + 232]) {
        mark(paint, -half - 11, y, 7, 1, '#727166');
        mark(paint, half + 4, y, 7, 1, '#6d685d');
      }
    } else if (style === 'stone') {
      mark(paint, -half - 13, top - 13, half * 2 + 26, 4, finish.light);
      mark(paint, -half - 10, top - 9, half * 2 + 20, 3, finish.body);
      mark(paint, -half - 10, top + 8, 4, floorY - top - 10, '#e7dcca91');
      mark(paint, half + 7, top + 8, 4, floorY - top - 10, '#64635f91');
    } else if (style === 'timber') {
      mark(paint, -half - 11, top - 11, half * 2 + 22, 5, '#b88c67');
      for (const x of [-half - 10, half + 7]) {
        mark(paint, x, top + 2, 2, floorY - top - 6, '#dfb08592');
        for (let y = top + 13; y < floorY - 7; y += 36) {
          mark(paint, x + 3, y, 1, 18, '#5f473c66');
        }
      }
    } else {
      mark(paint, -half - 6, top - 6, half * 2 + 12, 3, '#bac6bd');
      mark(paint, -half - 5, top + 4, 2, floorY - top - 8, '#c3cec3');
      mark(paint, half + 5, top + 4, 2, floorY - top - 8, '#465250');
    }

    mark(paint, -half - 7, floorY - 2, half * 2 + 14, 3, finish.light);
    mark(paint, -half - 5, floorY + 1, half * 2 + 10, 3, finish.shade);
    const end = type === 'opening' ? 463 : 452;
    const wash = paint.createLinearGradient(0, floorY + 4, 0, end);
    wash.addColorStop(0, '#cba87962');
    wash.addColorStop(1, '#0000');
    shape(paint, [[-half + 2, floorY + 4], [half - 2, floorY + 4], [half + 21, end], [-half - 21, end]], wash);
  }

  function sideOpening(paint, style) {
    const finish = doorFinishes[style];
    vertical(paint, 0, 190, 49, 224, ['#303c3f', finish.inside, '#9d998b']);
    shape(paint, [[0, 382], [37, 382], [49, floorY], [0, floorY]], '#91816d');
    shape(paint, [[34, 201], [48, 190], [48, floorY], [34, floorY]], finish.reveal);
    vertical(paint, 48, 185, 14, 230, [finish.light, finish.body, finish.shade]);
    mark(paint, 48, 187, 2, 227, finish.light);
    mark(paint, 59, 187, 3, 227, finish.shade);
    mark(paint, 45, 183, 20, 6, finish.light);
    if (style === 'arch' || style === 'stone') {
      for (const y of [218, 278, 338, 398]) mark(paint, 51, y, 9, 2, '#e3d7c094');
    } else {
      mark(paint, 52, 194, 2, 207, finish.light);
      mark(paint, 56, 194, 1, 207, finish.shade);
    }
    mark(paint, 0, floorY, 48, 3, finish.light);
    shape(paint, [[0, 419], [45, 419], [70, 454], [0, 454]], '#c4a77d32');
  }

  function floorOpening(paint, style) {
    const finish = doorFinishes[style];
    const depth = paint.createLinearGradient(0, 517, 0, 620);
    depth.addColorStop(0, '#fff0cb18');
    depth.addColorStop(1, '#4e4e392c');
    shape(paint, [[-43, 514], [43, 514], [72, 620], [-72, 620]], depth);
    for (const sign of [-1, 1]) {
      shape(paint, [[sign * 51, 514], [sign * 43, 514], [sign * 67, 620], [sign * 74, 620]], finish.body);
      line(paint, [[sign * 44, 515], [sign * 68, 620]], 2, finish.light);
    }
    mark(paint, -70, 608, 140, 3, finish.shade);
    mark(paint, -70, 611, 140, 1, '#d7c0a082');
  }

  function drawDoor(id, x, type = 'door', span) {
    const style = roomStructures[id]?.door;
    if (!style) return false;
    if (type === 'side-left' || type === 'side-right') {
      const canvas = layer(`side:${style}`, 72, 276, paint => {
        paint.translate(0, -180);
        sideOpening(paint, style);
      });
      if (!canvas) return false;
      if (type === 'side-left') {
        ctx.drawImage(canvas, 0, 180);
      } else {
        ctx.save();
        ctx.translate(span, 0);
        ctx.scale(-1, 1);
        ctx.drawImage(canvas, 0, 180);
        ctx.restore();
      }
      return true;
    }
    const floor = type === 'floor';
    if (!floor && type !== 'door' && type !== 'opening') return false;
    const y = floor ? 512 : 115;
    const canvas = layer(`portal:${style}:${type}`, 152, floor ? 108 : 350, paint => {
      paint.translate(76, -y);
      if (floor) floorOpening(paint, style);
      else wallPortal(paint, style, type);
    });
    if (!canvas) return false;
    ctx.drawImage(canvas, x - 76, y);
    return true;
  }

  window.ORSAY_MIDDLE_GALLERY_ART = Object.freeze({drawShell, drawDetail, drawDoor});
})();
