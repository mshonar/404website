const GRAVITY = 1800;
const BOUNCE_DAMPING = 0.3;
const BOUNCE_THRESHOLD = 60;
const COLLISION_DAMPING = 0.8;
const HORIZONTAL_SCATTER = 120;

// Build individual letter spans
const text404 = '404';
const textHint = "don't click anywhere";

const el404 = document.getElementById('text-404');
const elHint = document.getElementById('text-hint');

text404.split('').forEach(function (ch) {
  var span = document.createElement('span');
  span.className = 'letter';
  span.textContent = ch;
  el404.appendChild(span);
});

textHint.split('').forEach(function (ch) {
  if (ch === ' ') {
    var span = document.createElement('span');
    span.className = 'letter-space';
    elHint.appendChild(span);
  } else {
    var span = document.createElement('span');
    span.className = 'letter';
    span.textContent = ch;
    elHint.appendChild(span);
  }
});

let started = false;

document.addEventListener('click', function () {
  if (started) return;
  started = true;

  const viewportW = window.innerWidth;
  const viewportH = window.innerHeight;
  const letters = document.querySelectorAll('.letter');
  const bodies = [];

  // Read positions AND computed styles before detaching
  letters.forEach(function (el) {
    const rect = el.getBoundingClientRect();
    const cs = window.getComputedStyle(el);
    bodies.push({
      el: el,
      x: rect.left,
      y: rect.top,
      w: rect.width,
      h: rect.height,
      vx: (Math.random() - 0.5) * HORIZONTAL_SCATTER,
      vy: 0,
      // Save computed styles to apply after detaching
      fontSize: cs.fontSize,
      fontFamily: cs.fontFamily,
      fontWeight: cs.fontWeight,
      color: cs.color,
      lineHeight: cs.lineHeight,
      letterSpacing: cs.letterSpacing
    });
  });

  // Hide original container
  document.getElementById('container').style.display = 'none';

  // Position letters as fixed and preserve their original styles
  bodies.forEach(function (b) {
    b.el.style.position = 'fixed';
    b.el.style.left = b.x + 'px';
    b.el.style.top = b.y + 'px';
    b.el.style.margin = '0';
    b.el.style.padding = '0';
    b.el.style.display = 'block';
    b.el.style.transform = 'none';
    // Restore font styles so they don't change when detached from parent
    b.el.style.fontSize = b.fontSize;
    b.el.style.fontFamily = b.fontFamily;
    b.el.style.fontWeight = b.fontWeight;
    b.el.style.color = b.color;
    b.el.style.lineHeight = b.lineHeight;
    b.el.style.letterSpacing = b.letterSpacing;
    document.body.appendChild(b.el);
  });

  let lastTime = null;
  let startTime = null;
  let floorRemoved = false;
  let settleStartTime = 0;
  let wasSettled = false;
  const MAX_SETTLE_WAIT = 2000; // force fall-through after 2s no matter what

  function resolveCollision(a, b) {
    // AABB overlap check
    var overlapX = Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x);
    var overlapY = Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y);

    if (overlapX <= 0 || overlapY <= 0) return;

    // Mass proportional to area
    var massA = a.w * a.h;
    var massB = b.w * b.h;
    var totalMass = massA + massB;
    var ratioA = massB / totalMass;
    var ratioB = massA / totalMass;

    // If both letters are near the floor, only resolve horizontally
    // This prevents big letters getting pushed up by small ones at ground level
    var floorA = viewportH - a.h;
    var floorB = viewportH - b.h;
    var bothOnFloor = !floorRemoved && (a.y >= floorA - 5) && (b.y >= floorB - 5);

    var useHorizontal = (overlapX < overlapY) || bothOnFloor;

    if (useHorizontal) {
      // Horizontal resolution
      var relVx = (a.x < b.x) ? (a.vx - b.vx) : (b.vx - a.vx);
      if (relVx < 0 && overlapX < 2) return; // separating and barely touching

      if (a.x < b.x) {
        a.x -= overlapX * ratioA;
        b.x += overlapX * ratioB;
      } else {
        a.x += overlapX * ratioA;
        b.x -= overlapX * ratioB;
      }
      var newVxA = ((massA - massB) * a.vx + 2 * massB * b.vx) / totalMass;
      var newVxB = ((massB - massA) * b.vx + 2 * massA * a.vx) / totalMass;
      a.vx = newVxA * COLLISION_DAMPING;
      b.vx = newVxB * COLLISION_DAMPING;
    } else {
      // Vertical resolution (only mid-air)
      var relVy = (a.y < b.y) ? (a.vy - b.vy) : (b.vy - a.vy);
      if (relVy < 0 && overlapY < 2) return;

      if (a.y < b.y) {
        a.y -= overlapY * ratioA;
        b.y += overlapY * ratioB;
      } else {
        a.y += overlapY * ratioA;
        b.y -= overlapY * ratioB;
      }
      var newVyA = ((massA - massB) * a.vy + 2 * massB * b.vy) / totalMass;
      var newVyB = ((massB - massA) * b.vy + 2 * massA * a.vy) / totalMass;
      a.vy = newVyA * COLLISION_DAMPING;
      b.vy = newVyB * COLLISION_DAMPING;
    }
  }

  function isSettled() {
    for (var i = 0; i < bodies.length; i++) {
      var b = bodies[i];
      var floorY = viewportH - b.h;
      // Only check vertical velocity and floor proximity
      // Horizontal sliding from collisions shouldn't block settling
      if (Math.abs(b.vy) > BOUNCE_THRESHOLD || b.y < floorY - 5) {
        return false;
      }
    }
    return true;
  }

  requestAnimationFrame(function update(currentTime) {
    if (lastTime === null) {
      lastTime = currentTime;
      startTime = currentTime;
      requestAnimationFrame(update);
      return;
    }

    var dt = Math.min((currentTime - lastTime) / 1000, 0.05);
    lastTime = currentTime;

    // Apply gravity and update positions
    for (var i = 0; i < bodies.length; i++) {
      var b = bodies[i];
      b.vy += GRAVITY * dt;
      b.x += b.vx * dt;
      b.y += b.vy * dt;
    }

    // Floor and wall collisions
    if (!floorRemoved) {
      for (var i = 0; i < bodies.length; i++) {
        var b = bodies[i];
        var floorY = viewportH - b.h;

        if (b.y >= floorY) {
          b.y = floorY;
          b.vy = -Math.abs(b.vy) * BOUNCE_DAMPING;

          if (Math.abs(b.vy) < BOUNCE_THRESHOLD) {
            b.vy = 0;
          }
        }

        // Wall collisions
        if (b.x < 0) {
          b.x = 0;
          b.vx = Math.abs(b.vx) * BOUNCE_DAMPING;
        } else if (b.x + b.w > viewportW) {
          b.x = viewportW - b.w;
          b.vx = -Math.abs(b.vx) * BOUNCE_DAMPING;
        }

        // Apply friction when on or near floor
        if (b.y >= floorY - 1) {
          b.vx *= (1 - 3 * dt);
          if (Math.abs(b.vx) < 5) b.vx = 0;
        }
      }
    }

    // Letter-to-letter collisions — skip once settling detected to avoid jitter
    if (!wasSettled) {
      for (var i = 0; i < bodies.length; i++) {
        for (var j = i + 1; j < bodies.length; j++) {
          resolveCollision(bodies[i], bodies[j]);
        }
      }
    }

    // Clamp to walls/floor after collision resolution
    if (!floorRemoved) {
      for (var i = 0; i < bodies.length; i++) {
        var b = bodies[i];
        if (b.y > viewportH - b.h) b.y = viewportH - b.h;
        if (b.x < 0) b.x = 0;
        if (b.x + b.w > viewportW) b.x = viewportW - b.w;
      }
    }

    // Update DOM positions
    for (var i = 0; i < bodies.length; i++) {
      var b = bodies[i];
      b.el.style.left = b.x + 'px';
      b.el.style.top = b.y + 'px';
    }

    // Settle detection + hard timeout fallback
    if (!floorRemoved) {
      var elapsed = currentTime - startTime;

      if (isSettled() || elapsed > MAX_SETTLE_WAIT) {
        if (!wasSettled) {
          wasSettled = true;
          settleStartTime = currentTime;
        }
        // Fall-through: after settled for 400ms, remove floor
        if (currentTime - settleStartTime > 400) {
          floorRemoved = true;
          for (var i = 0; i < bodies.length; i++) {
            bodies[i].vy = 100;
          }
        }
      } else {
        wasSettled = false;
      }
    }

    // Check if all letters have fallen off screen
    var allOffScreen = true;
    for (var i = 0; i < bodies.length; i++) {
      if (bodies[i].y < viewportH) {
        allOffScreen = false;
        break;
      }
    }

    if (allOffScreen) {
      document.body.classList.add('dark');
      // Remove all letter elements from the DOM
      for (var i = 0; i < bodies.length; i++) {
        bodies[i].el.remove();
      }
      // Stage 2
      startStage2();
      return;
    }

    requestAnimationFrame(update);
  });
});
