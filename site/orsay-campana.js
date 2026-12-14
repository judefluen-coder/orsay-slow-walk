(() => {
  'use strict';

  const backgroundSource = 'assets/scenes/campana.png';
  const wallEnd = 415;
  const paintedWallEnd = 804;
  const terraceX = 2580;
  const joinWidth = 188;
  let image;
  let scenery;
  let floorJoin;

  function prepareScenery() {
    if (scenery) return true;
    if (!image) {
      image = new Image();
      image.src = backgroundSource;
    }
    if (!image.complete || image.naturalHeight <= paintedWallEnd) return false;

    const floorHeight = H - wallEnd;
    scenery = document.createElement('canvas');
    scenery.width = W - ROOM37_END;
    scenery.height = H;
    const paint = scenery.getContext('2d');
    paint.imageSmoothingEnabled = false;
    paint.drawImage(
      image, 0, 0, image.naturalWidth, paintedWallEnd, 0, 0, scenery.width, wallEnd
    );
    paint.drawImage(
      image, 0, paintedWallEnd, image.naturalWidth, image.naturalHeight - paintedWallEnd,
      0, wallEnd, scenery.width, floorHeight
    );

    // At the open join the café floorboards catch light into the end of room 37.
    floorJoin = document.createElement('canvas');
    floorJoin.width = joinWidth;
    floorJoin.height = floorHeight;
    const bridge = floorJoin.getContext('2d');
    bridge.translate(joinWidth, 0);
    bridge.scale(-1, 1);
    bridge.drawImage(scenery, 0, wallEnd, joinWidth, floorHeight, 0, 0, joinWidth, floorHeight);
    bridge.resetTransform();
    const fade = bridge.createLinearGradient(0, 0, joinWidth, 0);
    fade.addColorStop(0, '#0000');
    fade.addColorStop(.48, '#0003');
    fade.addColorStop(1, '#000f');
    bridge.globalCompositeOperation = 'destination-in';
    bridge.fillStyle = fade;
    bridge.fillRect(0, 0, joinWidth, floorHeight);
    return true;
  }

  function drawGalleryFloor() {
    if (prepareScenery()) ctx.drawImage(floorJoin, ROOM37_END - joinWidth, wallEnd);
  }

  function drawPier() {
    if (!scenery) return false;
    const x = ROOM37_END;
    rect(x - 8, 78, 16, 337, '#202d2d');
    rect(x - 5, 82, 4, 325, '#626259');
    rect(x + 4, 82, 2, 325, '#8b7455');
    rect(x - 12, 77, 24, 8, '#51534a');
    rect(x - 12, 406, 24, 9, '#2d3732');
    for (const y of [89, 138, 187, 236, 285, 334, 383]) {
      rect(x + 1, y, 3, 3, '#a28660');
    }
    return true;
  }

  function drawTerraceDoor() {
    const top = 226;
    const left = terraceX - 43;
    const opening = ctx.createLinearGradient(left + 12, top, left + 70, wallEnd);
    opening.addColorStop(0, '#264047');
    opening.addColorStop(.35, '#829e97');
    opening.addColorStop(.81, '#b3beb0');
    opening.addColorStop(1, '#776449');
    rect(left - 8, top - 10, 102, wallEnd - top + 16, '#192521');
    rect(left - 4, top - 5, 94, wallEnd - top + 4, '#675944');
    rect(left + 1, top, 84, wallEnd - top, '#252e2b');
    rect(left + 11, top + 13, 64, wallEnd - top - 13, opening);
    const terrace=window.ORSAY_PUBLIC_AREAS_ART?.terraceView('terrace5',SIDE_W,H);
    if(terrace&&scenicImageNearby(terraceX-43,86)){
      const shift=Math.round(Math.max(-1,Math.min(1,(terraceX-player.x)/270))*62);
      ctx.drawImage(terrace,380+shift,0,185,415,left+11,239,64,129);
      rect(left+11,239,64,129,'#53615728');
      rect(left+11,239,4,129,'#20302f64');
      rect(left+72,239,3,129,'#20302f50');
    }
    rect(left + 11, 365, 64, 3, '#9dada1');
    rect(left + 11, 368, 64, 47, '#a79a7e');
    polygon([[left + 11, 368], [left + 26, 368], [left + 21, 415], [left + 11, 415]], '#776b56');
    rect(left + 13, 386, 62, 3, '#c1ad88');
    polygon([[left + 1, top], [left + 11, top + 13], [left + 11, 415], [left + 1, 415]], '#393c32');
    polygon([[left + 85, top], [left + 75, top + 13], [left + 75, 415], [left + 85, 415]], '#59523e');
    rect(left - 5, top - 7, 96, 3, '#a48a5f');
    rect(left + 1, top, 3, wallEnd - top, '#b39768');
    rect(left + 81, top, 3, wallEnd - top, '#474337');
    rect(left - 5, 414, 96, 7, '#b2956a');
    rect(left, 421, 87, 3, '#493923');
    polygon([[left + 11, 424], [left + 75, 424], [left + 91, 449], [left + 7, 449]], '#f2c28a38');
  }

  function drawCachinThreshold() {
    const x = CAFE_CACHIN_PORTAL_X;
    const shadow = ctx.createLinearGradient(0, 534, 0, H);
    shadow.addColorStop(0, '#253b4600');
    shadow.addColorStop(1, '#293a4aae');
    polygon([[x - 40, 534], [x + 40, 534], [x + 62, H], [x - 62, H]], shadow);
    rect(x - 54, H - 7, 108, 4, '#9ca4a0');
  }

  function drawRoom() {
    if (!scenery) return false;
    ctx.drawImage(scenery, ROOM37_END, 0);
    drawTerraceDoor();
    drawCachinThreshold();
    return true;
  }

  const chairColors = {
    blue: {edge: '#2c4c52', face: '#6b9a9e', light: '#9bb5ad', shade: '#48787b'},
    ochre: {edge: '#5b462f', face: '#a87b49', light: '#c69e66', shade: '#83603d'}
  };

  function chair(x, y, color, scale) {
    const p = (dx, dy, w, h, fill) => rect(x + dx * scale, y + dy * scale, w * scale, h * scale, fill);
    p(-14, 27, 28, 4, '#221a1750');
    p(-11, 8, 3, 22, '#725436');
    p(9, 8, 3, 22, '#a08154');
    p(-10, 16, 22, 2, '#594834');
    // Two lobes share a central stem, as on Campana's petal-back chairs.
    for (const left of [-13, 1]) {
      p(left + 3, -25, 8, 2, color.edge);
      p(left + 1, -23, 12, 4, color.edge);
      p(left, -19, 14, 9, color.edge);
      p(left + 2, -10, 11, 4, color.edge);
      p(left + 4, -6, 7, 3, color.edge);
      p(left + 3, -23, 7, 2, color.light);
      p(left + 2, -21, 10, 10, color.face);
      p(left + 4, -11, 7, 4, color.shade);
    }
    p(-2, -6, 5, 13, color.edge);
    p(-12, 2, 25, 4, color.face);
    p(-14, 6, 29, 3, color.shade);
    p(-12, 9, 26, 2, color.edge);
    p(-9, 3, 19, 1, color.light);
  }

  function cafeTable({x, y, scale, guest, left, right}, t) {
    const p = (dx, dy, w, h, fill) => rect(x + dx * scale, y + dy * scale, w * scale, h * scale, fill);
    const shape = (points, fill) => polygon(points.map(([dx, dy]) => [x + dx * scale, y + dy * scale]), fill);
    shape([[-33, 37], [38, 37], [65, 43], [-48, 43]], '#241a1650');
    chair(x - 31 * scale, y + 9 * scale, chairColors[left], scale);
    chair(x + 31 * scale, y + 10 * scale, chairColors[right], scale);

    if (guest) {
      const seatX = x - 27 * scale, seatY = y - 3 * scale;
      const seatLevel = y + 9 * scale;
      const paintTorso = (px, py, w, h, fill) => {
        if (py < seatLevel) rect(px, py, w, Math.min(h, seatLevel - py), fill);
      };
      const facing = t % 8700 < 5700 ? 'right' : 'down';
      pixelVisitor(seatX, seatY, facing, 0, '#79858f', 1.52 * scale, 'guest', 'cafeGuestOlder', paintTorso);
      p(-27, 9, 14, 6, '#4b5556');
      p(-16, 12, 6, 11, '#424b4d');
      p(-16, 21, 10, 4, '#293537');
      p(-17, -3, 10, 3, '#bc9676');
    }

    p(-3, 5, 7, 28, '#3a322b');
    p(-3, 6, 2, 27, '#6a5340');
    p(-13, 32, 27, 5, '#352c25');
    p(-10, 32, 20, 2, '#6a5540');
    shape([[-18, -5], [18, -5], [25, 1], [23, 8], [-23, 8], [-25, 1]], '#443024');
    shape([[-17, -5], [17, -5], [24, 1], [18, 4], [-18, 4], [-24, 1]], '#876045');
    p(-17, -5, 34, 1, '#b28153');
    p(-21, 3, 42, 1, '#9b6c47');
    p(-1, -1, 14, 2, '#5b4738');
    p(0, -2, 12, 2, '#bcb9a8');
    p(3, -8, 6, 6, '#e2ddc4');
    p(4, -8, 5, 2, '#f6ebcb');
    p(9, -7, 3, 1, '#c6c5b1');
    p(10, -6, 2, 2, '#aaa99b');
    if(!reduceAmbientMotion?.matches)for(let i=0;i<2;i++){
      const f=(t/2600+x*.03+i*.5)%1;
      for(let j=0;j<5;j++)p(5+Math.round(Math.sin(f*8+j*.6)*2),-10-Math.round(18*f)-j*2,2,2,f<.48?'#fff8dc8a':f<.78?'#fff8dc54':'#fff8dc1a');
    }
  }

  const tables = [
    {x: 2528, y: 508, scale: 0.92, left: 'blue', right: 'ochre'},
    {x: 2761, y: 514, scale: 0.91, left: 'ochre', right: 'blue', guest: true},
    {x: 2920, y: 527, scale: 0.96, left: 'blue', right: 'ochre'}
  ];

  function drawForeground(t, playerY, drawPlayer) {
    if (!scenery) return false;
    if(reduceAmbientMotion?.matches)t=0;
    const walk=t%15900;
    const pace=walk<3800?walk:walk<8500?3800:Math.max(0,12300-walk);
    const moving=walk<3800||(walk>=8500&&walk<12300);
    const face=moving?(walk<3800?'right':'left'):(walk<8500?'up':'down');
    const layers = [
      {
        feet: 447 + 16 * studyScale * .96,
        paint: () => pixelVisitor(
          2658+Math.round(pace/27), 447, face, moving?'walk':0, '#85594e', studyScale * .96, 'visitor', 'galleryWoman'
        )
      },
      ...tables.map(table => ({feet: table.y + 40 * table.scale, paint: () => cafeTable(table, t)})),
      {feet: playerY + 16 * studyScale, paint: drawPlayer}
    ];
    layers.sort((a, b) => a.feet - b.feet);
    for (const layer of layers) layer.paint();
    return true;
  }

  window.ORSAY_CAMPANA = Object.freeze({drawGalleryFloor, drawPier, drawRoom, drawForeground});
})();
