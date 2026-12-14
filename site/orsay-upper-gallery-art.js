// Cachin's frontal shell and the existing bend cutaway. The display renderer
// still owns every artwork, opening, plaque and avatar painted over this layer.
(() => {
  'use strict';

  const floorY = 415;
  const roomProfiles = {
    '38': {wall:['#858783','#b7b7b0','#8b928d'], wood:['#665950','#706357','#756559'], pools:[310,503,744], beam:'#e5eddb', mood:'day', bays:[56,365,612,801]},
    '39': {wall:['#8b8d8c','#bfbeb6','#91918a'], wood:['#685c53','#77685a','#6e6459'], pools:[273,501,718], beam:'#f1dfb8', mood:'day', bays:[62,400,639,813]},
    '40': {wall:['#818b8c','#b2b8b4','#808b88'], wood:['#625c54','#6e675d','#786d60'], pools:[278,496,731], beam:'#d6e9e2', mood:'day', bays:[83,352,622,830]},
    '41': {wall:['#676965','#a6a49b','#777972'], wood:['#665d53','#706252','#746858'], pools:[291,501,719], beam:'#f4dfaf', mood:'prints', bays:[64,317,573,833]},
    '42': {wall:['#6f7776','#a2a59e','#77847c'], wood:['#635d55','#6b6459','#786d61'], pools:[337,507,670], beam:'#dde6c4', mood:'archive', bays:[58,321,574,844]},
    '43': {wall:['#8d7f68','#b7aa92','#8d7e68'], wood:['#86725b','#977f65','#a08a70'], pools:[290,502,731], beam:'#ead0aa', mood:'warm', bays:[41,321,559,812]},
    '44': {wall:['#918980','#b8b1a5','#8a857e'], wood:['#6f5d50','#7d6c5c','#796657'], pools:[276,500,732], beam:'#efddba', mood:'warm', bays:[75,337,623,810]},
    '45': {wall:['#716354','#a9957e','#776957'], wood:['#705742','#89694f','#92745b'], pools:[278,503,720], beam:'#f1d2b1', mood:'frieze', bays:[67,348,584,798]},
    '46': {wall:['#323a3e','#61706c','#384641'], wood:['#483e36','#51463d','#5b4d42'], pools:[293,503,738], beam:'#f6d1a2', mood:'shadow', bays:[68,340,624,833]},
    '47': {wall:['#31393a','#5b6460','#333e3b'], wood:['#45504a','#505854','#3d4942'], pools:[251,498,729], beam:'#cbded5', mood:'projection', bays:[73,342,603,838]}
  };
  const cache = new Map();
  const masonry = {rim:'#c9c8b8', face:'#acafa3', dark:'#606962', hall:'#777f76', deep:'#364342', floor:'#746e62'};
  const oak = {rim:'#c1a887', face:'#92795e', dark:'#5a4d43', hall:'#817b6a', deep:'#3a4140', floor:'#756354'};
  const gunmetal = {rim:'#a4a49a', face:'#6b7471', dark:'#404a47', hall:'#66746c', deep:'#2a3638', floor:'#5b5b50'};
  const innerSides = {room39:['right'],room40:['left'],room43:['right'],room44:['left','right'],room45:['left','right'],room46:['left','right'],room47:['left']};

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
    const {mood,bays} = profile;
    const warm = mood === 'warm' || mood === 'frieze';
    const cloth = ['prints','archive','shadow','projection'].includes(mood);
    const finish = warm ? oak : cloth ? gunmetal : masonry;
    const rail = mood === 'frieze' ? 334 : warm ? 360 : cloth ? 369 : 379;
    const foot = 404;
    const frieze = cloth ? 119 : warm ? 128 : 123;
    vertical(paint, 0, 102, width, frieze - 102, [[0,finish.dark],[.58,finish.face],[1,finish.dark]]);
    box(paint,0,frieze-6,width,2,finish.rim);
    box(paint,0,frieze-2,width,3,finish.face);
    box(paint,0,frieze+1,width,3,'#20252354');
    vertical(paint,0,rail,width,foot-rail,[[0,finish.rim],[.07,finish.face],[.18,finish.dark],[.4,finish.hall],[1,finish.dark]]);
    box(paint,0,rail+6,width,2,finish.dark);
    box(paint,0,foot,width,3,finish.rim);
    box(paint,0,foot+4,width,7,finish.dark);

    for (const x of bays) {
      const size = cloth ? 6 : warm ? 19 : 14;
      const dx = x - Math.floor(size / 2);
      box(paint,dx-2,frieze+7,size+9,rail-frieze-5,'#2b2b2426');
      box(paint,dx,frieze+6,size,rail-frieze-9,finish.face);
      box(paint,dx+1,frieze+7,2,rail-frieze-11,finish.rim);
      box(paint,dx+size-3,frieze+7,2,rail-frieze-11,finish.dark);
      box(paint,dx-3,frieze+2,size+6,4,finish.rim);
      box(paint,dx-2,frieze+6,size+4,3,finish.dark);
      box(paint,dx-4,rail-4,size+8,4,finish.dark);
      box(paint,dx-3,rail-4,size+6,1,finish.rim);
      box(paint,dx+1,rail+8,2,foot-rail-10,finish.dark);
      box(paint,dx+3,rail+8,2,foot-rail-10,finish.rim+'63');
      if (warm) for(let y=frieze+22;y<rail-16;y+=37) {
        box(paint,dx+6,y,1,23,'#f1d0a548');
        box(paint,dx+12,y+5,1,23,'#5143376b');
      }
    }
    if (cloth) {
      // Recessed fabric is in the spaces between vertical mounting tracks.
      // Keep thematic artwork and archive reproductions in the normal layer.
      const background = mood === 'projection' ? '#29373787' : '#39403929';
      for (let i = 0; i < bays.length-1; i += 1) {
        const left = bays[i]+8, field = bays[i+1]-left-8;
        box(paint,left,frieze+14,field,rail-frieze-21,background);
        box(paint,left,frieze+14,field,1,'#d7d8ba2a');
        box(paint,left,rail-7,field,2,'#222d2c65');
        for(let y = frieze+21; y < rail-12; y += 4) {
          for(let x = left+(y%11); x < left+field-8; x += 12) {
            box(paint,x,y,8,1,hash(x,y)>122 ? '#ebd9b012' : '#28353436');
          }
        }
      }
    }
    if (mood === 'frieze') {
      for (let x = 34; x < width-36; x += 33) {
        box(paint,x,rail+13,24,2,'#dfb9914a');
        box(paint,x+3,rail+16,17,1,'#67544076');
        box(paint,x+3,foot-8,17,1,'#dfb99140');
      }
    }
  }

  function trimFor(zone, x) {
    if (zone === 'wing') return x > 1020 && x < 1170 ? gunmetal : masonry;
    switch (roomProfiles[zone.slice(4)]?.mood) {
      case 'day': return masonry;
      case 'warm':
      case 'frieze': return oak;
      case 'prints':
      case 'archive':
      case 'projection':
      case 'shadow': return gunmetal;
      default: return null;
    }
  }

  function reveal(paint, x, width, top, trim) {
    const left = Math.round(x - width / 2),right = left + width,base = floorY;
    const jamb = trim === masonry ? 13 : trim === oak ? 16 : 9;
    const inside = trim === gunmetal ? 12 : 17;
    const depth = base - top;
    // The opening below retains its original jamb width.
    box(paint,left-jamb-5,top-14,width+jamb*2+11,depth+18,'#2c34334a');
    vertical(paint,left,top,width,depth,[[0,trim.deep],[.35,trim.hall],[.8,trim.deep],[1,trim.floor]]);
    shape(paint,[[left,top],[right,top],[right-inside,top+19],[left+inside,top+19]],trim.dark);
    shape(paint,[[left,top],[left+inside,top+19],[left+inside,base-15],[left,base]],trim.hall);
    shape(paint,[[right,top],[right-inside,top+19],[right-inside,base-15],[right,base]],trim.deep);
    box(paint,left+inside,top+19,width-inside*2,2,trim.rim+'38');
    window.ORSAY_ARCHITECTURE_REFINEMENT?.passage(paint,x,top+21,width/2-inside,base-20,'#877963');
    shape(paint,[[left+inside,base-20],[right-inside,base-20],[right,base],[left,base]],trim.floor);
    for (const j of [left-jamb,right]) {
      box(paint,j,top,jamb,depth,trim.face);
      box(paint,j+1,top,3,depth,trim.rim);
      box(paint,j+jamb-3,top,3,depth,trim.dark);
      for (let y=top+29;y<base-7;y+=31) {
        if(trim===masonry) {
          box(paint,j+4,y,jamb-7,2,trim.dark+'70');
          box(paint,j+4,y+2,jamb-7,1,trim.rim+'87');
        } else if(trim===oak) {
          box(paint,j+7,y,1,23,trim.rim+'68');
          box(paint,j+10,y+6,1,18,trim.dark+'76');
        } else {
          box(paint,j+4,y,2,2,trim.rim);
          box(paint,j+4,y+2,2,1,trim.deep);
        }
      }
    }
    box(paint,left-jamb-3,top-9,width+jamb*2+6,4,trim.rim);
    box(paint,left-jamb,top-5,width+jamb*2,6,trim.face);
    box(paint,left-jamb,top+1,width+jamb*2,2,trim.dark);
    box(paint,left-jamb,base-3,width+jamb*2,5,trim.rim);
    box(paint,left-jamb,base+2,width+jamb*2,2,trim.dark);
    shape(paint,[[left,base+4],[right,base+4],[right+11,base+23],[left-11,base+23]],trim.floor+'7d');
  }

  function drawDoor(zone, x, kind, width, top) {
    const trim = trimFor(zone,x);
    if (!trim) return false;
    reveal(ctx,x,width ?? (kind === 'opening' ? 94 : 100),top ?? 130,trim);
    return true;
  }

  function drawSideJamb(zone, side, width, near) {
    if (!innerSides[zone]?.includes(side)) return false;
    const trim = trimFor(zone,side==='left' ? 0 : width);
    ctx.save();
    if (side==='right') {
      ctx.translate(width,0);
      ctx.scale(-1,1);
    }
    const jamb = 48,top = 187;
    vertical(ctx,0,top,jamb,floorY-top,[[0,trim.hall],[.67,trim.deep],[1,trim.floor]]);
    shape(ctx,[[jamb,top],[35,top+11],[35,395],[jamb,floorY]],trim.hall);
    box(ctx,jamb,top-4,13,floorY-top+5,trim.face);
    box(ctx,jamb,top-4,2,floorY-top+5,near ? '#f1e4c4' : trim.rim);
    box(ctx,jamb+10,top,3,floorY-top,trim.dark);
    box(ctx,jamb-3,top-6,19,5,trim.rim);
    box(ctx,0,floorY-2,jamb+12,3,trim.rim);
    shape(ctx,[[0,floorY+1],[jamb,floorY+1],[63,443],[0,443]],trim.floor+'59');
    ctx.restore();
    return true;
  }

  function drawFloorJamb(zone, x, width, top) {
    const trim = trimFor(zone,x);
    if (!trim) return false;
    const half = width/2,end = 620;
    shape(ctx,[[x-half,top],[x+half,top],[x+half+29,end],[x-half-29,end]],trim.floor+'40');
    for(const side of [-1,1]){
      const start = x+side*half, bottom = start+side*26;
      shape(ctx,[[start,top],[start+side*7,top],[bottom+side*8,end],[bottom,end]],trim.face);
      shape(ctx,[[start,top],[start+side*2,top],[bottom+side*3,end],[bottom,end]],trim.rim);
      shape(ctx,[[start+side*6,top+2],[start+side*8,top+2],[bottom+side*9,end],[bottom+side*7,end]],trim.dark);
    }
    box(ctx,x-half-20,end-9,width+40,2,trim.dark+'8a');
    return true;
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
      window.ORSAY_ARCHITECTURE_REFINEMENT?.gallerySurface(paint,width,'upper',0,false,subdued);
    });
  }

  function drawWingShell({width, height, bend, portals}) {
    return cached(`wing:${width}:${height}:${bend}`, width, height, paint => {
      const east = portals.filter(portal => portal.x > bend).map(portal => portal.x);
      const west = portals.filter(portal => portal.x < bend && portal.side === 'up').map(portal => portal.x);
      ceilingStrip(paint, width, false);
      plaster(paint, width, {wall:['#828783','#b3b5ab','#828c83'],pools:[82,...west,bend,...east],beam:'#e0e8c9'});
      const bays = [122, 450, 678, 932, 1157, 1438, 1672, 1980, 2292, 2590, 2890];
      displayAccents(paint,width,{mood:'day',bays});
      for (const anchor of bays) {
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

  window.ORSAY_UPPER_GALLERY_ART = Object.freeze({drawWingRoomShell, drawWingShell, drawBendShell, drawDoor, drawSideJamb, drawFloorJamb});
})();
