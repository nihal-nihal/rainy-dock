function app(i, x, y, s) {
  c.save();
  c.translate(x, y);
  c.scale(s / 60, s / 60);
  const g = c.createLinearGradient(0, -30, 0, 30);
  g.addColorStop(0, ["#74f580", "#fff", "#6bd5ff", "#fa62a1"][i]);
  g.addColorStop(1, ["#12b532", "#fff", "#0567eb", "#e51140"][i]);
  box(-30, -30, 60, 60, 14, g);
  c.fillStyle = "white";
  if (i === 0)
    c.fill(
      new Path2D(
        "M-18 -18Q-23 -11 -12 4Q2 21 15 20Q22 18 20 12L12 6Q9 5 6 9Q4 12 -4 4Q-12 -4 -10 -7L-6 -11Q-6 -14 -12 -20Q-16 -22 -18 -18",
      ),
    );
  if (i === 1) {
    dot(0, 0, 26, "#219cfc");
    for (let j = 0; j < 36; j++) {
      c.rotate(TAU / 36);
      box(-0.45, -25, 0.9, j % 3 ? 2.4 : 5, 0.4, "white");
    }
    c.rotate(0.69);
    c.fill(new Path2D("M0 -26 L5 0 H-5Z"));
    c.fillStyle = "#ff392d";
    c.fill(new Path2D("M0 26 L5 0 H-5Z"));
  }
  if (i === 2) {
    c.beginPath();
    c.ellipse(0, -1, 21, 17, 0, 0, TAU);
    c.fill();
    c.fill(new Path2D("M-11 10 L-16 20 L-3 14Z"));
  }
  if (i === 3) {
    c.fill(new Path2D("M-10 10V-16L16 -21V12H12V-11L-6 -7V14H-10Z"));
    dot(-13, 14, 7, "white");
    dot(9, 10, 7, "white");
  }
  c.restore();
}
const drops = [],
  spray = [],
  tops = [0, 0, 0, 0];
let wind = 0,
  amount = 1;
function spawn() {
  return {
    x: Math.random() * 480 - 50,
    y: -254,
    speed: 340 + Math.random() * 390,
  };
}
for (let i = 0; i < 190; i++)
  drops.push({ ...spawn(), y: Math.random() * 530 });
function impact(x, y) {
  for (let i = 0; i < 4; i++)
    spray.push({
      x,
      y,
      vx: Math.random() * 142 - 71,
      vy: -Math.random() * 102 - 35,
      age: 0,
    });
}
const clouds = document.createElement("canvas");
clouds.width = 380;
clouds.height = 802;
const ctx = clouds.getContext("2d");
ctx.fillStyle = "#323336";
ctx.fillRect(0, 0, 380, 802);
for (let i = 0; i < 280; i++) {
  const x = Math.random() * 380,
    y = Math.random() * 802,
    r = 25 + Math.random() * 124;
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, i % 2 ? "#dadde720" : "#0003");
  g.addColorStop(1, "transparent");
  ctx.fillStyle = g;
  ctx.fillRect(x - r, y - r, 2 * r, 2 * r);
}
run(
  380,
  802,
  (dt, t) => {
    c.drawImage(clouds, 0, 0);
    c.translate(0, 234);
    wind = mix(
      wind,
      pointer.down ? (pointer.x - 190) * 1.45 : 28 * sin(t * 0.7),
      1 - exp(-6 * dt),
    );
    box(22, 445, 336, 94, 30, "#ffffff35");
    for (let i = 0; i < 4; i++) {
      const x = 70 + i * 80;
      tops[i] = mix(
        tops[i],
        pointer.down ? exp(-pow((x - pointer.x) / 48, 2)) * 44 : 0,
        1 - exp(-15 * dt),
      );
      app(i, x, 492 - tops[i], 60);
    }
    while (drops.length < 190 * amount) drops.push(spawn());
    drops.length = 190 * amount;
    c.strokeStyle = "rgba(234,246,255,.56)";
    c.lineCap = "round";
    c.lineWidth = 1;
    c.beginPath();
    for (const p of drops) {
      const before = p.y;
      p.y += p.speed * dt;
      p.x += wind * dt;
      const i = round((p.x - 70) / 80),
        top = 462 - tops[i];
      if (
        i >= 0 &&
        i < 4 &&
        abs(p.x - 70 - 80 * i) < 30 &&
        before < top &&
        p.y >= top
      ) {
        impact(p.x, top);
        Object.assign(p, spawn());
      } else if (p.y > 568 || p.x < -40 || p.x > 420) Object.assign(p, spawn());
      c.moveTo(p.x, p.y);
      c.lineTo(p.x - wind * 0.024, p.y - p.speed * 0.024);
    }
    c.stroke();
    for (let i = spray.length - 1; i >= 0; i--) {
      const p = spray[i];
      p.age += dt;
      p.vy += 650 * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      dot(p.x, p.y, 1.6 * (1 - p.age / 0.37), "#e3f4ff");
      if (p.age > 0.37) spray.splice(i, 1);
    }
  },
  () => {},
);
