// Cachin's frontal shell and the existing bend cutaway. The display renderer
// still owns every artwork, opening, plaque and avatar painted over this layer.
(() => {
  'use strict';

  const floorY = 415;
  const roomProfiles = {
    '38': {wall:['#858783','#b7b7b0','#8b928d'], wood:['#665950','#706357','#756559'], pools:[310,503,744], beam:'#e5eddb', mood:'day'},
    '39': {wall:['#8b8d8c','#bfbeb6','#91918a'], wood:['#685c53','#77685a','#6e6459'], pools:[273,501,718], beam:'#f1dfb8', mood:'day'},
    '40': {wall:['#818b8c','#b2b8b4','#808b88'], wood:['#625c54','#6e675d','#786d60'], pools:[278,496,731], beam:'#d6e9e2', mood:'day'},
    '41': {wall:['#676965','#a6a49b','#777972'], wood:['#665d53','#706252','#746858'], pools:[291,501,719], beam:'#f4dfaf', mood:'prints'},
    '42': {wall:['#6f7776','#a2a59e','#77847c'], wood:['#635d55','#6b6459','#786d61'], pools:[337,507,670], beam:'#dde6c4', mood:'archive'},
    '43': {wall:['#8d7f68','#b7aa92','#8d7e68'], wood:['#86725b','#977f65','#a08a70'], pools:[290,502,731], beam:'#ead0aa', mood:'warm'},
    '44': {wall:['#918980','#b8b1a5','#8a857e'], wood:['#6f5d50','#7d6c5c','#796657'], pools:[276,500,732], beam:'#efddba', mood:'warm'},
    '45': {wall:['#716354','#a9957e','#776957'], wood:['#705742','#89694f','#92745b'], pools:[278,503,720], beam:'#f1d2b1', mood:'frieze'},
    '46': {wall:['#323a3e','#61706c','#384641'], wood:['#483e36','#51463d','#5b4d42'], pools:[293,503,738], beam:'#f6d1a2', mood:'shadow'},
    '47': {wall:['#31393a','#5b6460','#333e3b'], wood:['#45504a','#505854','#3d4942'], pools:[251,498,729], beam:'#cbded5', mood:'projection'}
  };
  const cache = new Map();

  function box(paint, x, y, width, height, color) {
    paint.fillStyle = color;
    paint.fillRect(x, y, width, height);
  }

  function shape(paint, coordinates, color) {
    paint.fillStyle = color;
    paint.beginPath();
    paint.moveTo(...coordinates[0]);
    for (const vertex of coordinates.slice(1)) paint.lineTo(...vertex);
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

  function vertical(paint, x, y, width, height, stops) {
    const gradient = paint.createLinearGradient(0, y, 0, y + height);
    for (const [at, color] of stops) gradient.addColorStop(at, color);
    box(paint, x, y, width, height, gradient);
  }

  function wash(paint, x, y, radius, tint) {
    const gradient = paint.createRadialGradient(x, y, 5, x, y, radius);
    gradient.addColorStop(0, tint);
    gradient.addColorStop(1, '#0000');
    box(paint, x - radius, y - radius, radius * 2, radius * 2, gradient);
  }

  const hash = (x, y) => ((Math.imul(x + 717, 153031) ^ Math.imul(y + 287, 67373)) >>> 11) & 255;

  function boardFloor(paint, width, height, colors, pools, beam, muted = false) {
    box(paint, 0, floorY, width, height - floorY, colors[0]);
    clip(paint, 0, floorY, width, height - floorY, () => {
      for (let row = 0, y = floorY; y < height; row += 1) {
        const deep = 12 + row;
        const length = 119 + row * 5;
        for (let x = -((row * 49) % length); x < width; x += length) {
          const grain = hash(x, row);
          box(paint, x, y, length - 1, deep - 1, colors[grain % colors.length]);
          box(paint, x + 2, y + 1, length - 4, 1, '#dbc5a443');
          box(paint, x + length - 2, y, 1, deep, '#262d2a4f');
          for (let marking = 3; marking < deep - 2; marking += 3) {
            const seed = hash(x, y + marking);
            box(paint, x + 7 + seed % 33, y + marking, 17 + seed % 36, 1, seed % 2 === 0 ? '#bbab9732' : '#332d281b');
          }
        }
        y += deep;
      }
      vertical(paint, 0, floorY, width, 91, [[0,'#222827a8'],[.35,'#1c29263e'],[1,'#29251d00']]);
      vertical(paint, 0, height - 64, width, 64, [[0,'#27282000'],[1,'#26252083']]);
      for (const x of pools) wash(paint, x + 20, floorY + 70, muted ? 75 : 113, beam + (muted ? '2f' : '50'));
    });
  }

  function ceilingStrip(paint, width, dark) {
    const colors = dark ? ['#2c3536','#485454','#242e2f','#6c7469'] : ['#566161','#788382','#454f51','#a9b0a5'];
    vertical(paint, 0, 0, width, 102, [[0,colors[0]],[.45,colors[1]],[1,colors[2]]]);
    for (let x = -12; x < width; x += 176) {
      box(paint, x + 7, 12, 164, 52, colors[2]);
      vertical(paint, x + 13, 17, 151, 42, [[0,dark ? '#525d59' : '#a2b4b2'],[.71,dark ? '#69706a' : '#d0d8cd'],[1,colors[1]]]);
      box(paint, x + 82, 16, 4, 44, colors[0]);
      box(paint, x + 15, 17, 145, 2, '#edf1df50');
      box(paint, x + 12, 60, 153, 2, colors[0]);
      shape(paint, [[x + 42, 17], [x + 55, 17], [x + 31, 59], [x + 25, 59]], '#edf2e546');
      box(paint, x + 168, 4, 8, 73, colors[2]);
      box(paint, x + 170, 13, 1, 56, colors[3]);
      box(paint, x + 171, 14, 2, 3, '#b9b8a8');
      box(paint, x + 171, 62, 2, 3, '#aeb2a6');
    }
    box(paint, 0, 65, width, 3, colors[3]);
    box(paint, 0, 76, width, 9, colors[0]);
    box(paint, 0, 85, width, 5, colors[2]);
    box(paint, 0, 90, width, 1, dark ? '#ab9980' : '#c9c7b5');
    box(paint, 0, 98, width, 3, '#25312f65');
  }

  function plaster(paint, width, profile) {
    const [high, middle, low] = profile.wall;
    vertical(paint, 0, 101, width, floorY - 101, [[0,high],[.52,middle],[1,low]]);
    clip(paint, 0, 104, width, 277, () => {
      for (const x of profile.pools) {
        wash(paint, x, 174, profile.mood === 'prints' ? 85 : 130, profile.beam + '3a');
        shape(paint, [[x - 18, 116], [x + 19, 116], [x + 79, 345], [x - 74, 345]], profile.beam + '0d');
      }
      for (let y = 117; y < 380; y += 5) {
        for (let x = ((y * 19) % 17); x < width; x += 19) {
          const seed = hash(x, y);
          if (seed < 61) box(paint, x, y, 2 + seed % 9, 1, '#f0e8d421');
          else if (seed > 193) box(paint, x + 3, y, 1 + seed % 4, 1, '#31383114');
        }
      }
    });
    box(paint, 0, 101, width, 2, '#edf0d366');
    box(paint, 0, 105, width, 1, '#3a48415e');
    box(paint, 0, 385, width, 30, low);
    box(paint, 0, 385, width, 2, '#f0e8cd52');
    box(paint, 0, 387, width, 3, '#363e375d');
    box(paint, 0, 402, width, 2, '#e6e0ca36');
    box(paint, 0, 409, width, 6, '#303b35');
  }

  function displayAccents(paint, width, profile) {
    const mood = profile.mood;
    if (mood === 'projection' || mood === 'shadow') {
      // Felt and brass rails frame the actual digital archival material.
      // These blank wall fields contain no invented film or historical image.
      box(paint, 334, 121, width - 371, 251, mood === 'projection' ? '#344545b3' : '#403f383f');
      box(paint, 334, 121, width - 371, 2, '#adb6a66a');
      box(paint, 334, 369, width - 371, 3, '#222d2c75');
      for (const x of profile.pools) {
        box(paint, x - 18, 99, 36, 4, '#273032');
        box(paint, x - 14, 103, 28, 2, profile.beam + 'a5');
      }
      return;
    }

    if (mood === 'prints' || mood === 'archive') {
      box(paint, 329, 126, width - 377, 234, '#373c3544');
      box(paint, 330, 127, width - 379, 2, '#d0cdb56e');
      box(paint, 330, 357, width - 379, 2, '#333a355a');
      for (const x of profile.pools.slice(1)) {
        box(paint, x - 18, 110, 36, 5, '#596159');
        box(paint, x - 16, 114, 32, 2, profile.beam + '8d');
      }
      return;
    }

    if (mood === 'frieze') {
      box(paint, 37, 323, width - 74, 9, '#72634d75');
      box(paint, 38, 322, width - 76, 2, '#e2c7a09e');
      box(paint, 37, 332, width - 74, 1, '#50483c7f');
    }
    const spacing = mood === 'warm' ? 241 : 279;
    for (let x = 63; x < width - 32; x += spacing) {
      box(paint, x, 108, 7, 259, '#222c2932');
      box(paint, x + 5, 109, 2, 258, '#e9e4ce30');
      box(paint, x - 5, 108, 16, 3, '#e1ddca75');
      box(paint, x - 6, 367, 20, 2, '#303b3665');
    }
  }

  function cached(key, width, height, draw) {
    let surface = cache.get(key);
    if (!surface) {
      if (typeof document === 'undefined' || typeof document.createElement !== 'function') return false;
      surface = document.createElement('canvas');
      surface.width = width;
      surface.height = height;
      const paint = surface.getContext('2d');
      if (typeof paint?.createRadialGradient !== 'function') return false;
      draw(paint);
      cache.set(key, surface);
    }
    ctx.drawImage(surface, 0, 0);
    return true;
  }

  function drawWingRoomShell({number, width, height}) {
    const profile = roomProfiles[number];
    if (!profile) return false;
    return cached(`room:${number}:${width}:${height}`, width, height, paint => {
      const subdued = ['prints','archive','shadow','projection'].includes(profile.mood);
      ceilingStrip(paint, width, subdued);
      plaster(paint, width, profile);
      displayAccents(paint, width, profile);
      boardFloor(paint, width, height, profile.wood, profile.pools, profile.beam, subdued);
    });
  }

  function drawWingShell({width, height, bend, portals}) {
    return cached(`wing:${width}:${height}:${bend}`, width, height, paint => {
      const east = portals.filter(portal => portal.x > bend).map(portal => portal.x);
      const west = portals.filter(portal => portal.x < bend && portal.side === 'up').map(portal => portal.x);
      ceilingStrip(paint, width, false);
      plaster(paint, width, {wall:['#828783','#b3b5ab','#828c83'],pools:[82,...west,bend,...east],beam:'#e0e8c9'});
      for (const anchor of [122, 450, 678, 932, 1157, 1438, 1672, 1980, 2292, 2590, 2890]) {
        box(paint, anchor, 113, 24, 263, '#606e64');
        vertical(paint, anchor + 3, 118, 18, 250, [[0,'#b4bbae'],[.7,'#9daca0'],[1,'#77847c']]);
        box(paint, anchor + 5, 124, 2, 240, '#d7dac680');
        box(paint, anchor - 5, 111, 33, 5, '#dadccc');
        box(paint, anchor - 6, 372, 36, 5, '#636d60');
      }
      boardFloor(paint, width, height, ['#685c52','#76675b','#6f6457'], [226,527,823,1152,1549,1856,2174,2488,2798,3001], '#eae2c7');
      // One brass reveal at the existing turn distinguishes this edge from
      // the long gallery's continuing display bays without adding a doorway.
      box(paint, bend - 73, 99, 146, 4, '#a5a18a');
      box(paint, bend - 67, 103, 134, 5, '#4f5b54');
    });
  }

  function drawBendShell({width, height}) {
    return cached(`bend:${width}:${height}`, width, height, paint => {
      ceilingStrip(paint, width, true);
      box(paint, 0, 101, width, height - 101, '#667268');
      const start = 186;
      const end = width - start;
      vertical(paint, start, 101, end - start, height - 101, [[0,'#616158'],[.46,'#a49176'],[1,'#74604d']]);
      clip(paint, start, 103, end - start, height - 103, () => {
        for (let row = 0, y = 105; y < height; row += 1) {
          const depth = 13 + row;
          const length = 89 + row * 3;
          for (let x = start - (row * 17) % length; x < end; x += length) {
            box(paint, x, y, length - 1, depth - 1, ['#88765f','#8d7961','#908067','#826f5a'][hash(x, y) % 4]);
            box(paint, x + 2, y + 1, length - 4, 1, '#ebd5ae43');
            box(paint, x + 12, y + depth - 3, length - 31, 1, '#413a3250');
          }
          y += depth;
        }
        wash(paint, width / 2 + 43, 176, 110, '#d7dfca58');
        wash(paint, width / 2 - 75, 442, 186, '#ead4a66b');
      });
      shape(paint, [[0,102], [start - 12,137], [start - 12,height], [0,height]], '#a7a89a');
      shape(paint, [[end + 12,137], [width,102], [width,height], [end + 12,height]], '#859386');
      for (let y = 162; y < height; y += 60) {
        shape(paint, [[0,y], [start - 12,y + 9], [start - 12,y + 11], [0,y + 2]], '#ddd9bf51');
        shape(paint, [[end + 12,y + 9], [width,y], [width,y + 2], [end + 12,y + 11]], '#c5cdb44a');
      }
      box(paint, start - 13, 137, 11, height - 137, '#d4d2b9');
      box(paint, start, 138, 4, height - 138, '#454e437a');
      box(paint, end - 4, 138, 7, height - 138, '#4b5244a0');
      box(paint, end + 2, 137, 11, height - 137, '#69726a');
    });
  }

  window.ORSAY_UPPER_GALLERY_ART = Object.freeze({drawWingRoomShell, drawWingShell, drawBendShell});
})();
