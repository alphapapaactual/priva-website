/* ==========================================================================
   Säkerhetsbanner (DevTools Console)
   ========================================================================== */
console.log(
    `%c PRIVA INNOVATION %c Zero-Trust Architecture\n` +
    `%c[!] Inspekterar du trafiken?\n` +
    `Vi tillämpar asymmetrisk klientside-kryptering via OpenPGP (RFC 4880 / RFC 9580).\n` +
    `Zero secrets stored in client payload.\n` +
    `PGP Fingerprint: AE32 B178 AAB0 1919 0C80 5B4E 3EB6 78C9 EB2E C9CC\n` +
    `Säkerhetsrapporter: /.well-known/security.txt`,
    "background: #0f172a; color: #38bdf8; font-weight: bold; font-size: 14px; padding: 4px 8px; border-radius: 3px 0 0 3px;",
    "background: #1e293b; color: #94a3b8; font-size: 14px; padding: 4px 8px; border-radius: 0 3px 3px 0;",
    "color: #10b981; font-family: monospace; font-size: 11px; margin-top: 5px;"
);

/* ==========================================================================
   Canvas-animation (p5.js) - Kvantflux-reaktor
   ========================================================================== */
let t = 0;

function getReactorSize(container) {
    const available = Math.floor(container.clientWidth);
    if (!available || available <= 0) return 420;
    return Math.max(220, Math.min(420, available));
}

function setup() {
    const container = document.getElementById("canvas-container");
    if (!container) return;

    const size = getReactorSize(container);
    const cnv = createCanvas(size, size);
    cnv.parent(container);
}

function windowResized() {
    const container = document.getElementById("canvas-container");
    if (!container) return;

    const nextSize = getReactorSize(container);
    if (nextSize !== width || nextSize !== height) {
        resizeCanvas(nextSize, nextSize);
    }
}

function draw() {
    const container = document.getElementById("canvas-container");
    if (!container) return;

    background(0);
    push();
    // Skala dynamiskt mot originalformeln (baserad på 400x400) för skarp och centrerad visning
    scale(width / 400);
    stroke(255);
    strokeWeight(2);

    t += PI / 240;

    for (let i = 4000; i--;) {
        const y = i / 235;
        const k = (4 + sin(y * 2 - t) * 3) * cos(i / 29);
        const e = y / 8 - 13;
        const d = mag(k, e);
        const c = d - t;
        const q = 3 * sin(k * 2) + 0.3 / k + sin(y / 25) * k * (9 + 4 * sin(e * 9 - d * 3 + t * 2));

        point(
            q + 30 * cos(c) + 200,
            q * sin(c) + d * 39 - 220
        );
    }
    pop();
}

/* ==========================================================================
   Logotyp-fallback & Hamburgarmeny
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
    // Logotyp fallback
    const logos = document.querySelectorAll('.brand-logo, .logo-container img');
    logos.forEach(img => {
        img.addEventListener('error', function () {
            if (!this.dataset.fallback) {
                this.dataset.fallback = 'true';
                this.src = 'logo.png';
            } else {
                this.style.display = 'none';
                const svgLogo = document.getElementById('cyber-svg-logo');
                if (svgLogo) svgLogo.style.display = 'block';
            }
        });
    });

    // Mobilmeny
    const menuBtn = document.querySelector('.menu-toggle');
    const nav = document.querySelector('nav');
    if (!menuBtn || !nav) return;

    menuBtn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        menuBtn.classList.toggle('is-active');
        nav.classList.toggle('nav-open');
    });

    document.addEventListener('click', (e) => {
        if (!nav.contains(e.target) && !menuBtn.contains(e.target)) {
            nav.classList.remove('nav-open');
            menuBtn.classList.remove('is-active');
        }
    });
});