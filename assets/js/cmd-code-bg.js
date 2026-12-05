/* CMD: header arkasinda yukari akan soluk kod satirlari (canvas) */
(function () {
  var canvas = document.querySelector('.cmd-code-bg');
  if (!canvas || !canvas.getContext) { return; }
  var ctx = canvas.getContext('2d');
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var lines = [
    '<div class="course" data-id="01">', 'const cmd = new Academy("CodeMasterDers");',
    'def learn(topic): return topic.practice()', 'for (let i = 0; i < skills.length; i++) {',
    'SELECT name FROM students WHERE level > 5;', '<button onclick="start()">Basla</button>',
    'import { useState } from "react";', 'while True: keep_coding()',
    'git commit -m "yeni ders eklendi"', 'function build() { return <Future />; }',
    '.hero { display: grid; place-items: center; }', 'print("Merhaba Dunya")',
    'npm run dev', 'class Student extends Person {', 'if (passion) { code(); }',
    'const [count, setCount] = useState(0);', '</div></section>', 'return await fetch("/api/courses");'
  ];
  var FONT = 13, GAP = 22, SPEED = 14; /* piksel/sn */
  var cols, w, h, items = [], last = 0, offset = 0, running = false;

  function resize() {
    var dpr = window.devicePixelRatio || 1;
    w = canvas.clientWidth; h = canvas.clientHeight;
    canvas.width = w * dpr; canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    cols = Math.max(1, Math.floor(w / 330));
    items = [];
    var rows = Math.ceil(h / GAP) + 2;
    for (var c = 0; c < cols; c++) {
      for (var r = 0; r < rows; r++) {
        items.push({ c: c, r: r, t: lines[(c * 5 + r * 3) % lines.length] });
      }
    }
    draw();
  }

  function draw() {
    ctx.clearRect(0, 0, w, h);
    ctx.font = FONT + 'px Consolas, "Courier New", monospace';
    ctx.textBaseline = 'top';
    var rows = Math.ceil(h / GAP) + 2, total = rows * GAP;
    for (var i = 0; i < items.length; i++) {
      var it = items[i];
      var y = ((it.r * GAP - offset) % total + total) % total - GAP;
      var x = it.c * 330 + (it.r % 2) * 40 + 10;
      var fade = 0.5 - Math.abs(y - h / 2) / h; /* ortada daha belirgin */
      ctx.fillStyle = 'rgba(167,139,250,' + Math.max(0.05, fade * 0.35).toFixed(3) + ')';
      ctx.fillText(it.t, x, y);
    }
  }

  function tick(now) {
    if (!running) { return; }
    var dt = last ? (now - last) / 1000 : 0;
    last = now; offset += SPEED * dt;
    draw();
    requestAnimationFrame(tick);
  }

  function start() { if (!running && !reduce) { running = true; last = 0; requestAnimationFrame(tick); } }
  function stop() { running = false; }

  window.addEventListener('resize', resize);
  document.addEventListener('visibilitychange', function () { document.hidden ? stop() : start(); });
  resize(); start();
})();
