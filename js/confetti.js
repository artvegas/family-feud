const COLORS = ['#fbbf24', '#f59e0b', '#38bdf8', '#f43f5e', '#34d399', '#ffffff', '#fde047'];

export class ConfettiEngine {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas ? canvas.getContext('2d') : null;
    this.particles = [];
    this.rafId = null;
    if (this.canvas) {
      this.resize();
      window.addEventListener('resize', () => this.resize());
    }
  }

  resize() {
    if (!this.canvas) return;
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
  }

  burst(count = 110, grand = false) {
    if (!this.canvas || !this.ctx) return;
    this.resize();
    const w = this.canvas.width;
    const h = this.canvas.height;

    const origins = grand
      ? [
          { x: w * 0.2, y: h * 0.55 },
          { x: w * 0.5, y: h * 0.4 },
          { x: w * 0.8, y: h * 0.55 }
        ]
      : [{ x: w * 0.5, y: h * 0.45 }];

    origins.forEach(origin => {
      const perOrigin = Math.round(count / origins.length);
      for (let i = 0; i < perOrigin; i++) {
        const angle = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 1.45;
        const speed = 5 + Math.random() * (grand ? 13 : 10);
        this.particles.push({
          x: origin.x + (Math.random() - 0.5) * 80,
          y: origin.y + (Math.random() - 0.5) * 40,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 2,
          size: 6 + Math.random() * 7,
          color: COLORS[Math.floor(Math.random() * COLORS.length)],
          rotation: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.25,
          life: 1,
          decay: 0.007 + Math.random() * 0.007,
          shape: Math.random() > 0.35 ? 'rect' : 'circle'
        });
      }
    });

    if (!this.rafId) {
      this.loop();
    }
  }

  loop() {
    if (!this.ctx || !this.canvas) return;
    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.24; // gravity
      p.vx *= 0.99;
      p.rotation += p.vRot;
      p.life -= p.decay;

      if (p.life <= 0 || p.y > this.canvas.height + 40) {
        this.particles.splice(i, 1);
        continue;
      }

      ctx.save();
      ctx.globalAlpha = Math.max(0, Math.min(1, p.life));
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      ctx.fillStyle = p.color;
      if (p.shape === 'rect') {
        ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.65);
      } else {
        ctx.beginPath();
        ctx.arc(0, 0, p.size * 0.42, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    if (this.particles.length > 0) {
      this.rafId = requestAnimationFrame(() => this.loop());
    } else {
      ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
      this.rafId = null;
    }
  }
}
