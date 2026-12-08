// Fixed-view art for the Lille terrace and its adjoining walkable strip.
// The nave view, rail and decorative finishes are graphic studies. Openings
// and artwork positions belong to the original navigation and display layers.
(() => {
  const horizon = 415;
  const bay = 266;
  let plate;

  function wash(paint, x, y, width, height, colors) {
    const fill = paint.createLinearGradient(0, y, 0, y + height);
    colors.forEach((color, index) => fill.addColorStop(index / (colors.length - 1), color));
    paint.fillStyle = fill;
    paint.fillRect(x, y, width, height);
  }

  function face(paint, points, color) {
    paint.beginPath();
    paint.moveTo(...points[0]);
    for (const point of points.slice(1)) paint.lineTo(...point);
    paint.closePath();
    if (!color) return;
    paint.fillStyle = color;
    paint.fill();
  }

  function mark(paint, x, y, width, height, color) {
    paint.fillStyle = color;
    paint.fillRect(x, y, width, height);
  }

  function texture(paint, x, y, width, height, pigment, ink, salt) {
    for (let row = 0; row < height; row += 5) {
      const offset = (salt + row * 43) % 29;
      for (let col = offset; col < width - 6; col += 29) {
        const step = (row * 67 + col * 23 + salt * 11) % 37;
        if (step > 18) continue;
        mark(paint, x + col, y + row + step % 4, 2 + step % 5, 1 + step % 2, step % 2 ? pigment : ink);
      }
    }
  }

  function roof(paint, width) {
    wash(paint, 0, 0, width, 110, ['#273435', '#354344', '#222b2a']);
    for (let x = -9; x < width; x += 88) {
      mark(paint, x, 9, 86, 55, '#202a2b');
      mark(paint, x + 5, 13, 76, 46, '#748383');
      wash(paint, x + 8, 16, 70, 39, ['#819c9c', '#a9bdba', '#dce1cb']);
      face(paint, [[x + 11, 18], [x + 22, 18], [x + 53, 54], [x + 45, 54]], '#e5f0d945');
      mark(paint, x + 8, 33, 70, 2, '#778d8d');
      mark(paint, x + 37, 13, 5, 47, '#344546');
      mark(paint, x + 42, 15, 2, 43, '#acb9ae');
      mark(paint, x, 62, 86, 2, '#8a8372');
    }
    wash(paint, 0, 65, width, 21, ['#5b5f53', '#373d36', '#222d2d']);
    mark(paint, 0, 65, width, 2, '#9b9478');
    mark(paint, 0, 77, width, 2, '#211f18');
    for (let x = 8; x < width; x += 20) {
      mark(paint, x, 70, 3, 4, '#222b2a');
      mark(paint, x, 70, 2, 1, '#a49a7d');
    }
    mark(paint, 0, 86, width, 5, '#a59478');
    mark(paint, 0, 91, width, 4, '#cdbb98');
    mark(paint, 0, 95, width, 3, '#695c48');
  }

  function aperture(left, inset) {
    return [
      [left + 21 + inset, 267], [left + 21 + inset, 168 + inset / 2],
      [left + 33 + inset, 147 + inset / 2], [left + 57 + inset, 130 + inset / 2],
      [left + 81 + inset, 122 + inset], [left + 185 - inset, 122 + inset],
      [left + 209 - inset, 130 + inset / 2], [left + 233 - inset, 147 + inset / 2],
      [left + 245 - inset, 168 + inset / 2], [left + 245 - inset, 267]
    ];
  }

  function naveWindow(paint, left) {
    face(paint, aperture(left, -4), '#ccbb98');
    face(paint, aperture(left, 0), '#766957');
    face(paint, aperture(left, 4), '#433f39');
    paint.save();
    face(paint, aperture(left, 9));
    paint.clip();
    wash(paint, left + 29, 128, 210, 139, ['#739799', '#a8c1bd', '#e3ddbc']);
    const windows = [
      [41, 158, 88, 5], [74, 147, 91, 6], [109, 189, 94, 8],
      [45, 213, 180, 13], [150, 164, 61, 5]
    ];
    windows.forEach(([x, y, w, h]) => mark(paint, left + x, y, w, h, '#e4ebcc49'));
    for (let x = left + 41; x < left + 239; x += 24) {
      mark(paint, x, 123, 3, 144, '#4d6667');
      mark(paint, x + 3, 123, 1, 144, '#b9c4a9');
    }
    for (let y = 152; y < 267; y += 23) {
      mark(paint, left + 27, y, 211, 3, '#57706e');
      mark(paint, left + 27, y + 3, 211, 1, '#d1d9b9');
    }
    mark(paint, left + 130, 128, 6, 139, '#395353');
    mark(paint, left + 136, 128, 2, 139, '#b8c6af');
    face(paint, [[left + 115, 129], [left + 133, 129], [left + 232, 262], [left + 210, 262]], '#f5f3cd25');
    texture(paint, left + 29, 131, 208, 132, '#d9ebcb2d', '#46676b16', left);
    paint.restore();
    mark(paint, left + 18, 263, 230, 4, '#694f37');
    mark(paint, left + 16, 267, 235, 3, '#dec8a2');
    wash(paint, left + 18, 270, 230, 10, ['#aca087', '#797366']);
  }

  function distantNave(paint, width) {
    wash(paint, 0, 98, width, 317, ['#887a62', '#b8a990', '#90867a', '#504d43']);
    for (let y = 111; y < 274; y += 24) {
      mark(paint, 0, y, width, 1, '#574e3d51');
      mark(paint, 0, y + 1, width, 1, '#e6cda642');
    }
    texture(paint, 0, 101, width, 227, '#f5dab132', '#594f3e28', 89);
    for (let left = -23; left < width; left += bay) {
      naveWindow(paint, left);
      wash(paint, left, 104, 15, 228, ['#877660', '#b8a78b', '#706657']);
      mark(paint, left + 1, 110, 3, 211, '#d5bd96');
      mark(paint, left + 12, 110, 3, 211, '#706051');
      mark(paint, left - 4, 108, 21, 4, '#decca9');
      mark(paint, left - 3, 271, 19, 4, '#937f60');
      mark(paint, left - 3, 316, 20, 9, '#8a7e6c');
    }
    mark(paint, 0, 281, width, 2, '#e1cfae');
    mark(paint, 0, 284, width, 5, '#817767');
    for (let left = 11; left < width; left += 56) {
      mark(paint, left, 292, 41, 28, '#706a5e');
      wash(paint, left + 3, 295, 35, 22, ['#5d5c53', '#898478']);
      mark(paint, left + 4, 295, 32, 1, '#9e947d');
    }
    wash(paint, 0, 323, width, 92, ['#746e63', '#544f47', '#825f45']);
    for (let x = -72; x < width; x += 122) {
      face(paint, [[x, 381], [x + 53, 381], [x + 110, 414], [x + 22, 414]], '#c7ae7a42');
      mark(paint, x, 384, 54, 1, '#d8b88436');
    }
    mark(paint, 0, 371, width, 1, '#ba9b6951');
  }

  function terraceFloor(paint, width, height) {
    const planks = ['#9a7960', '#a48266', '#96765d', '#ae8c6c', '#9f7e62'];
    let y = horizon;
    let row = 0;
    while (y < height) {
      const depth = 15 + row;
      const length = 106 + row * 7;
      let index = 0;
      for (let x = -length * (row % 3) / 3; x < width; x += length) {
        const color = planks[(index * 7 + row * 11) % planks.length];
        mark(paint, x, y, length, depth, color);
        mark(paint, x, y, length, 1, '#564537');
        mark(paint, x, y + 1, length, 1, '#d4ac805f');
        mark(paint, x, y, 1, depth, '#624b36b0');
        mark(paint, x + 8, y + 6, length - 30, 1, '#f7ca9b39');
        mark(paint, x + 24, y + depth - 5, length - 44, 1, '#493b3029');
        index++;
      }
      y += depth;
      row++;
    }
    texture(paint, 0, horizon, width, height - horizon, '#ffe0b340', '#543a2530', 39);
    for (let x = 33; x < width; x += bay) {
      face(paint, [[x, 415], [x + 87, 415], [x + 221, 542], [x + 128, 542]], '#ffe5ae29');
      face(paint, [[x + 12, 420], [x + 52, 420], [x + 198, 541], [x + 155, 541]], '#f5d08d20');
      face(paint, [[x + 1, 415], [x + 4, 415], [x + 143, 558], [x + 140, 558]], '#4c493b33');
    }
    wash(paint, 0, 590, width, height - 590, ['#2f292100', '#2f29213b']);
  }

  function railing(paint, width) {
    mark(paint, 0, 331, width, 4, '#ad9c7a');
    wash(paint, 0, 335, width, 9, ['#53635c', '#292f29', '#232d2a']);
    for (let x = 14; x < width; x += 22) {
      mark(paint, x, 344, 3, 57, '#344744');
      mark(paint, x + 3, 344, 1, 57, '#9a9d7f');
      if (x % 3 === 0) mark(paint, x - 1, 365, 5, 7, '#63766a');
    }
    mark(paint, 0, 398, width, 5, '#303e36');
    mark(paint, 0, 403, width, 2, '#aaa387');
    wash(paint, 0, 406, width, 9, ['#cbb99b', '#776a55']);
    for (let x = 0; x < width; x += bay) {
      wash(paint, x, 334, 16, 78, ['#ad9e85', '#8f8066', '#655d4d']);
      mark(paint, x + 1, 336, 3, 72, '#d1c0a0');
      mark(paint, x + 13, 337, 3, 69, '#5d5648');
      mark(paint, x - 3, 330, 22, 4, '#d1b998');
      mark(paint, x - 3, 333, 22, 2, '#8d7c61');
      mark(paint, x - 3, 409, 22, 4, '#95846a');
    }
  }

  function drawShell({width, height}) {
    if (!plate || plate.width !== width || plate.height !== height) {
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const paint = canvas.getContext?.('2d');
      if (!paint?.createLinearGradient) return false;
      roof(paint, width);
      distantNave(paint, width);
      terraceFloor(paint, width, height);
      railing(paint, width);
      plate = canvas;
    }
    ctx.drawImage(plate, 0, 0);
    return true;
  }

  function drawPlinth({x, w, base}) {
    polygon([[x - 8, base + 22], [x + w + 9, base + 22], [x + w + 27, base + 29], [x - 22, base + 30]], '#332d2663');
    rect(x - 3, base - 4, w + 6, 8, '#d5c4a3');
    rect(x - 3, base - 4, w + 6, 2, '#ede1c3');
    rect(x - 3, base + 2, w + 6, 2, '#ac9879');
    rect(x + 3, base + 4, w - 6, 23, '#9c8a73');
    rect(x + 4, base + 5, 6, 21, '#c1ae8e');
    rect(x + w - 11, base + 5, 7, 21, '#786957');
    rect(x + 9, base + 6, w - 20, 2, '#b8a385');
    rect(x + 5, base + 23, w - 10, 1, '#ab9577');
    rect(x + 1, base + 26, w - 2, 4, '#6d6254');
    rect(x + 3, base + 26, w - 6, 1, '#ac997e');
    rect(x + 12, base + 11, w - 24, 10, '#897965');
    rect(x + 13, base + 12, w - 26, 8, '#a69279');
    rect(x + 15, base + 12, w - 30, 1, '#c0a98b');
    return true;
  }

  window.ORSAY_SCULPTURE_TERRACE_ART = Object.freeze({drawShell, drawPlinth});
})();
