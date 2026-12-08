// Fixed-view ornament study based on the museum's Salle des Fêtes venue photos.
// The source image of the tondo, digital guides, and both doors remain live layers.
(() => {
  'use strict';

  const wallEnd = 415;
  const paintedWallEnd = 781;
  let image;
  let plate;

  function prepare() {
    if (plate) return true;
    if (!image) {
      image = new Image();
      image.src = 'assets/scenes/salle-des-fetes.png';
    }
    if (!image.complete || image.naturalHeight <= paintedWallEnd) return false;

    plate = document.createElement('canvas');
    plate.width = SIDE_W;
    plate.height = H;
    const paint = plate.getContext('2d');
    paint.imageSmoothingEnabled = false;
    paint.drawImage(image, 0, 0, image.naturalWidth, paintedWallEnd, 0, 0, SIDE_W, wallEnd);
    paint.drawImage(
      image, 0, paintedWallEnd, image.naturalWidth, image.naturalHeight - paintedWallEnd,
      0, wallEnd, SIDE_W, H - wallEnd
    );
    return true;
  }

  function ceilingArtwork() {
    const x = 450, y = 43;
    const radiusX = 38, radiusY = 34;
    const art = scenicImage(room51CeilingNote, {x: x - radiusX, width: radiusX * 2});
    if (!art.complete || !art.naturalWidth || !art.naturalHeight) return;
    const scale = Math.max(2 * radiusX / art.naturalWidth, 2 * radiusY / art.naturalHeight);
    const width = art.naturalWidth * scale, height = art.naturalHeight * scale;
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(x, y, radiusX, radiusY, 0, 0, Math.PI * 2);
    ctx.clip();
    ctx.drawImage(art, x - width / 2, y - height / 2, width, height);
    ctx.restore();
  }

  function door(x) {
    const top = 255;
    const height = wallEnd - top;
    const reveal = ctx.createLinearGradient(x - 32, top, x + 19, wallEnd);
    reveal.addColorStop(0, '#34383a');
    reveal.addColorStop(.57, '#828f87');
    reveal.addColorStop(1, '#b5b8a2');
    rect(x - 46, top - 8, 92, height + 10, '#79563a');
    rect(x - 42, top - 5, 84, height + 6, '#ddbd88');
    rect(x - 38, top, 76, height, '#534a38');
    rect(x - 29, top + 10, 58, height - 10, reveal);
    polygon([[x - 38, top], [x - 29, top + 10], [x - 29, wallEnd], [x - 38, wallEnd]], '#77694c');
    polygon([[x + 38, top], [x + 29, top + 10], [x + 29, wallEnd], [x + 38, wallEnd]], '#5f523d');
    polygon([[x - 29, 378], [x + 29, 378], [x + 29, wallEnd], [x - 29, wallEnd]], '#9a8162');
    rect(x - 29, 378, 58, 2, '#b9a581');
    rect(x - 45, top - 7, 90, 3, '#f3d5a1');
    rect(x - 39, wallEnd - 2, 78, 5, '#b29163');
    rect(x - 39, wallEnd + 3, 78, 3, '#62472d');
    polygon([[x - 29, 422], [x + 29, 422], [x + 50, 452], [x - 50, 452]], '#ebc18534');
  }

  function drawHall() {
    if (!prepare()) return false;
    ctx.drawImage(plate, 0, 0);
    ceilingArtwork();
    door(550);
    door(FETE_BRIDGE_PORTAL_X);
    return true;
  }

  function drawForeground({left, right, height}) {
    if (!plate) return false;
    const base = 501;
    const width = right - left;
    rect(left, base, width, height - base, '#4b362c');
    rect(left, base, width, 4, '#d4b68a');
    rect(left, base + 4, width, 5, '#ac805a');
    rect(left, base + 9, width, 4, '#3e2e26');
    rect(left + 5, base + 13, width - 10, height - base - 20, '#5c4335');
    for(let x=left+21;x<right-16;x+=97){
      const span=Math.min(86,right-x-13);
      if(span<15)break;
      rect(x,base+24,span,height-base-47,'#71523d');
      rect(x+2,base+26,span-4,height-base-51,'#4f392e');
      rect(x+4,base+27,span-8,1,'#ad8660');
      rect(x+4,base+29,2,height-base-56,'#7f5d43');
    }
    rect(left + 5, height - 11, width - 10, 3, '#9e7959');
    rect(left, height - 6, width, 6, '#372a24');
    return true;
  }

  window.ORSAY_FETE_HALL_ART = Object.freeze({drawHall, drawForeground});
})();
