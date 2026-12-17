const { createCanvas, loadImage } = require("@napi-rs/canvas"),
  fs = require("fs");
async function build() {
  const src = {};
  for (let file of [
    "bcs-n-main",
    "bcs-n-mobile",
    "gpb-summary",
    "gpb-ownership",
    "ln-plan",
    "ln-s-viewer",
    "talan-s-graph",
    "talan-s-fin",
    "talan-s-card",
    "app-s-home",
    "app-s-apt",
    "mh-s-doctors",
    "mh-s-call",
    "mh-s-consult",
    "architecture",
  ]) {
    let img = await loadImage(
      "images/" + file + (file.includes(".") ? "" : ".webp"),
    );
    src[file] = img;
  }
  for (let [i, id] of [
    "bcs",
    "gazprombank",
    "linea",
    "talan",
    "mortgage",
    "mentalhealth",
  ].entries()) {
    for (let wide of [false, true]) {
      let W = wide ? 2000 : 1600,
        C = createCanvas(W, 1000),
        g = C.getContext("2d");
      g.fillStyle = [
        "#6876ed",
        "#132c61",
        "#c3dbf2",
        "#18231d",
        "#cce6ff",
        "#ecdcd8",
      ][i];
      g.fillRect(0, 0, W, 1000);
      function frame(key, x, y, w, a = 0, phone = false, crop) {
        let m = src[key],
          [u, v, b, h] = crop || [
            0,
            0,
            m.width,
            phone ? Math.min(m.height, (m.width * 812) / 375) : m.height,
          ],
          H = (w * h) / b;
        g.save();
        g.translate(x + w / 2, y + H / 2);
        g.rotate((a * Math.PI) / 180);
        g.beginPath();
        g.roundRect(-w / 2, -H / 2, w, H, phone === "existing" ? w * 0.114 : phone ? w * 0.095 : 18);
        g.shadowColor = "#08132d66";
        g.shadowBlur = 64;
        g.shadowOffsetY = 35;
        g.fillStyle = "#14161b";
        g.fill();
        g.shadowColor = "transparent";
        if (phone === true) {
          g.strokeStyle = "#15171b";
          g.lineWidth = 18;
          g.stroke();
        }
        g.clip();
        g.drawImage(m, u, v, b, h, -w / 2, -H / 2, w, H);
        g.restore();
      }
      if (i === 4) {
        let m = src["architecture"];
        let s = Math.max(W / m.width, 1000 / m.height);
        g.drawImage(m, 0, (1000 - m.height * s) / 2, m.width * s, m.height * s);
      }
      if (i === 2) {
        g.strokeStyle = "#6683ab66";
        for (let j = 0; j < W; j += 50) {
          g.strokeRect(j, 0, 50, 1000);
          g.strokeRect(0, j, W, 50);
        }
      }
      g.translate((W - 1600) / 2, 0);
      if (i === 0) {
        frame("bcs-n-main", wide ? -45 : 86, 88, 1170);
        frame(
          "bcs-n-mobile",
          wide ? 1210 : 1130,
          196,
          339,
          0,
          "existing",
          [43, 169, 268, 578],
        );
      }
      if (i === 1) {
        if (wide) {
          frame("gpb-summary", -120, 130, 1130);
          frame("gpb-ownership", 1060, 284, 660);
        } else {
          frame("gpb-summary", 150, 75, 1300);
        }
      }
      if (i === 2) {
        frame("ln-plan", wide ? -80 : 38, 133, 575, -9);
        frame("ln-s-viewer", wide ? 350 : 310, 87, 1160);
      }
      if (i === 3) {
        frame("talan-s-card", wide ? 85 : 150, 160, 346, 0, true);
        frame("talan-s-fin", wide ? 1169 : 1104, 160, 346, 0, true);
        frame("talan-s-graph", 594, 54, 412, 0, true);
      }
      if (i === 4) {
        if (wide) {
          frame("app-s-home", -12, 86, 380, -5, true);
          frame("app-s-apt", 476, 128, 370, 5, true);
        } else {
          frame("app-s-apt", 158, 70, 499, -6, true);
        }
      }
      if (i === 5) {
        // The list excerpt preserves the actual specialist cards at reading size.
        frame("mh-s-doctors", wide ? 6 : 68, 192, wide ? 872 : 790, 0, false, [10, 178, 355, 247]);
        frame("mh-s-call", wide ? 1072 : 1010, 54, 412, 0, true);
      }
      let base = "images/editorial-" + id + (wide ? "-wide" : "");
      fs.writeFileSync(base + ".webp", C.toBuffer("image/webp", 90));
      let small = createCanvas(W / 2, 500);
      small.getContext("2d").drawImage(C, 0, 0, W / 2, 500);
      fs.writeFileSync(base + "-sm.webp", small.toBuffer("image/webp", 87));
      if (wide) fs.writeFileSync(base + ".jpg", C.toBuffer("image/jpeg", 86));
    }
  }
}
build();
