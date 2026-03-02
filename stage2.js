function startStage2() {
  var container = document.createElement('div');
  container.id = 'stage2';
  container.style.position = 'fixed';
  container.style.top = '0';
  container.style.left = '0';
  container.style.width = '100%';
  container.style.height = '100%';
  container.style.pointerEvents = 'none';
  document.body.appendChild(container);

  // Inject flame keyframes — wind pushes flames right, bigger shapes
  var style = document.createElement('style');
  style.textContent =
    // Outer flame — large, leans right with wind gusts
    '@keyframes flame1 {' +
      '0% { d: path("M50,105 C50,105 22,70 24,48 C26,26 38,10 50,-8 C62,10 78,30 76,50 C74,70 50,105 50,105Z"); transform: skewX(-3deg); }' +
      '20% { d: path("M50,105 C50,105 18,75 28,44 C34,24 40,6 50,-12 C58,8 72,28 74,48 C78,68 50,105 50,105Z"); transform: skewX(-8deg); }' +
      '40% { d: path("M50,105 C50,105 24,65 22,46 C20,28 36,12 50,-6 C64,12 80,28 78,46 C76,65 50,105 50,105Z"); transform: skewX(-4deg); }' +
      '60% { d: path("M50,105 C50,105 16,72 26,42 C32,22 42,4 50,-14 C56,6 70,26 72,46 C76,66 50,105 50,105Z"); transform: skewX(-10deg); }' +
      '80% { d: path("M50,105 C50,105 20,68 26,44 C30,24 40,8 50,-10 C60,8 76,28 74,48 C72,68 50,105 50,105Z"); transform: skewX(-5deg); }' +
      '100% { d: path("M50,105 C50,105 22,70 24,48 C26,26 38,10 50,-8 C62,10 78,30 76,50 C74,70 50,105 50,105Z"); transform: skewX(-3deg); }' +
    '}' +
    // Middle flame — wind sway
    '@keyframes flame2 {' +
      '0% { d: path("M50,105 C50,105 30,78 34,58 C38,38 44,22 50,8 C56,22 62,38 66,58 C70,78 50,105 50,105Z"); transform: skewX(-2deg); }' +
      '25% { d: path("M50,105 C50,105 28,74 32,54 C36,34 43,18 50,4 C57,18 66,36 68,56 C72,76 50,105 50,105Z"); transform: skewX(-7deg); }' +
      '50% { d: path("M50,105 C50,105 32,76 33,60 C34,42 44,24 50,10 C56,24 66,42 67,60 C68,76 50,105 50,105Z"); transform: skewX(-3deg); }' +
      '75% { d: path("M50,105 C50,105 26,72 30,52 C34,32 42,16 50,2 C58,16 68,34 70,54 C74,74 50,105 50,105Z"); transform: skewX(-9deg); }' +
      '100% { d: path("M50,105 C50,105 30,78 34,58 C38,38 44,22 50,8 C56,22 62,38 66,58 C70,78 50,105 50,105Z"); transform: skewX(-2deg); }' +
    '}' +
    // Inner flame — tighter, brighter
    '@keyframes flame3 {' +
      '0% { d: path("M50,105 C50,105 36,82 40,66 C44,50 47,36 50,22 C53,36 56,50 60,66 C64,82 50,105 50,105Z"); transform: skewX(-2deg); }' +
      '33% { d: path("M50,105 C50,105 38,80 39,68 C40,52 46,38 50,24 C54,38 60,52 61,68 C62,80 50,105 50,105Z"); transform: skewX(-6deg); }' +
      '66% { d: path("M50,105 C50,105 34,84 38,64 C42,48 46,34 50,18 C54,34 58,48 62,64 C66,84 50,105 50,105Z"); transform: skewX(-3deg); }' +
      '100% { d: path("M50,105 C50,105 36,82 40,66 C44,50 47,36 50,22 C53,36 56,50 60,66 C64,82 50,105 50,105Z"); transform: skewX(-2deg); }' +
    '}' +
    // Sparks / embers that drift with wind
    '@keyframes spark {' +
      '0% { transform: translate(0, 0) scale(1); opacity: 1; }' +
      '100% { transform: translate(20px, -40px) scale(0); opacity: 0; }' +
    '}' +
    '@keyframes flicker {' +
      '0%, 100% { opacity: 0.9; transform: skewX(-2deg) scaleX(1); }' +
      '20% { opacity: 1; transform: skewX(-6deg) scaleX(1.05); }' +
      '40% { opacity: 0.85; transform: skewX(-3deg) scaleX(0.96); }' +
      '60% { opacity: 0.95; transform: skewX(-8deg) scaleX(1.04); }' +
      '80% { opacity: 0.88; transform: skewX(-4deg) scaleX(0.98); }' +
    '}' +
    '@keyframes glowPulse {' +
      '0%, 100% { opacity: 0.5; r: 80; }' +
      '30% { opacity: 0.7; r: 85; }' +
      '60% { opacity: 0.4; r: 75; }' +
    '}';
  document.head.appendChild(style);

  // Stars
  var starCount = 50;
  for (var i = 0; i < starCount; i++) {
    var star = document.createElement('div');
    var size = 1 + Math.random() * 2;
    var targetOpacity = 0.4 + Math.random() * 0.6;
    var delay = Math.random() * 800;

    star.style.position = 'absolute';
    star.style.width = size + 'px';
    star.style.height = size + 'px';
    star.style.borderRadius = '50%';
    star.style.backgroundColor = '#ffffff';
    star.style.left = Math.random() * 100 + '%';
    star.style.top = Math.random() * 100 + '%';
    star.style.opacity = '0';
    star.style.transition = 'opacity 1.2s ease-in ' + delay + 'ms';
    star.dataset.targetOpacity = targetOpacity;

    container.appendChild(star);
  }

  // Crescent moon — SVG for realistic shape and glow
  var moon = document.createElement('div');
  moon.style.position = 'absolute';
  moon.style.top = '8%';
  moon.style.right = '10%';
  moon.style.width = '100px';
  moon.style.height = '100px';
  moon.style.opacity = '0';
  moon.style.transition = 'opacity 1.5s ease-in 400ms';
  moon.innerHTML = '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">' +
    '<defs>' +
      '<radialGradient id="moonGlow" cx="50%" cy="50%" r="60%">' +
        '<stop offset="0%" stop-color="#f5e6a3" stop-opacity="0.06"/>' +
        '<stop offset="100%" stop-color="#f5e6a3" stop-opacity="0"/>' +
      '</radialGradient>' +
      '<mask id="crescentMask">' +
        '<circle cx="50" cy="50" r="30" fill="white"/>' +
        '<circle cx="38" cy="46" r="26" fill="black"/>' +
      '</mask>' +
      '<radialGradient id="moonSurface" cx="60%" cy="40%" r="50%">' +
        '<stop offset="0%" stop-color="#fdf4d0"/>' +
        '<stop offset="50%" stop-color="#f5e6a3"/>' +
        '<stop offset="100%" stop-color="#d4c47a"/>' +
      '</radialGradient>' +
    '</defs>' +
    '<circle cx="50" cy="50" r="50" fill="url(#moonGlow)"/>' +
    '<g mask="url(#crescentMask)">' +
      '<circle cx="50" cy="50" r="30" fill="url(#moonSurface)"/>' +
    '</g>' +
  '</svg>';
  container.appendChild(moon);

  // Meteor shower — shooting stars that streak across the sky
  var meteorInterval = null;

  // Generate octagon points centered at origin for given radius
  function octPoints(r) {
    var pts = [];
    for (var i = 0; i < 8; i++) {
      var a = (Math.PI * 2 * i / 8) - Math.PI / 8;
      pts.push((Math.cos(a) * r).toFixed(1) + ',' + (Math.sin(a) * r).toFixed(1));
    }
    return pts.join(' ');
  }

  function spawnMeteor() {
    var wrapper = document.createElement('div');
    wrapper.style.position = 'absolute';
    wrapper.style.pointerEvents = 'none';

    // Random size and brightness
    var length = 120 + Math.random() * 180;
    var thickness = 1 + Math.random() * 1.5;
    var brightness = 0.6 + Math.random() * 0.4;
    var octSize = 4 + Math.random() * 3; // octagon size

    // Start off-screen left, random vertical position in upper sky
    var startX = -15 + Math.random() * 5; // off-screen left
    var startY = 5 + Math.random() * 30; // upper portion of screen

    // Travel across entire screen and off the right edge
    var travelX = 120; // full screen width + overshoot

    // Arc curvature: all meteors follow the same arc shape (parallel)
    // Quadratic arc: y = startY + baseSlope * t + arcHeight * t^2
    var arcHeight = 15; // consistent downward arc (% of viewport)
    var baseSlope = -5; // slight upward initial trajectory before curving down

    // Single SVG containing both tail and octagon
    var svgW = length + octSize;
    var svgH = octSize;
    var cy = svgH / 2; // vertical center

    wrapper.style.width = svgW + 'px';
    wrapper.style.height = svgH + 'px';
    wrapper.style.transformOrigin = (svgW - octSize / 2) + 'px ' + cy + 'px';
    wrapper.style.opacity = '0';

    wrapper.innerHTML = '<svg viewBox="0 0 ' + svgW + ' ' + svgH + '" xmlns="http://www.w3.org/2000/svg" style="overflow:visible">' +
      '<defs>' +
        '<linearGradient id="tailGrad' + startX.toFixed(2) + '" x1="0%" y1="0%" x2="100%" y2="0%">' +
          '<stop offset="0%" stop-color="rgb(200,220,255)" stop-opacity="0"/>' +
          '<stop offset="70%" stop-color="white" stop-opacity="' + (brightness * 0.6) + '"/>' +
          '<stop offset="100%" stop-color="white" stop-opacity="' + brightness + '"/>' +
        '</linearGradient>' +
      '</defs>' +
      // Tail: a rect from left edge to where octagon starts
      '<rect id="meteorTail" x="0" y="' + (cy - thickness / 2) + '" width="' + length + '" height="' + thickness + '" rx="' + (thickness / 2) + '" fill="url(#tailGrad' + startX.toFixed(2) + ')"/>' +
      // Octagon: centered at right end
      '<g id="meteorOct" transform="translate(' + (length + octSize / 2) + ',' + cy + ')">' +
        '<polygon points="' + octPoints(octSize / 2) + '" fill="rgba(255,255,255,' + brightness + ')"/>' +
      '</g>' +
    '</svg>';

    var tailRect = wrapper.querySelector('#meteorTail');
    var octGroup = wrapper.querySelector('#meteorOct');

    container.appendChild(wrapper);

    // Animate: streak left to right in a downward arc
    var duration = 1200 + Math.random() * 600;
    var meteorStart = performance.now();
    var spinSpeed = 200 + Math.random() * 150; // degrees per second

    function animateMeteor(now) {
      var elapsed = now - meteorStart;
      var t = Math.min(1, elapsed / duration);

      // Position: linear X, quadratic arc Y
      var currentX = startX + travelX * t;
      var currentY = startY + baseSlope * t + arcHeight * t * t;
      wrapper.style.left = currentX + '%';
      wrapper.style.top = currentY + '%';

      // Rotation of whole wrapper: tangent angle of the arc
      var dydt = baseSlope + 2 * arcHeight * t;
      var dxdt = travelX;
      var angle = Math.atan2(dydt, dxdt) * 180 / Math.PI;
      wrapper.style.transform = 'rotate(' + angle + 'deg)';

      // Spin the octagon independently (SVG transform around its center)
      var spinAngle = (elapsed / 1000) * spinSpeed;
      octGroup.setAttribute('transform',
        'translate(' + (length + octSize / 2) + ',' + cy + ') rotate(' + spinAngle + ')');

      // Opacity: quick fade in, longer tail fade out
      var opacity;
      if (t < 0.1) {
        opacity = t / 0.1;
      } else if (t < 0.4) {
        opacity = 1;
      } else {
        opacity = 1 - (t - 0.4) / 0.6;
      }
      wrapper.style.opacity = String(opacity * brightness);

      // Shrink the tail as it fades
      var currentLength = length * (1 - t * 0.5);
      tailRect.setAttribute('width', String(currentLength));

      if (t < 1) {
        requestAnimationFrame(animateMeteor);
      } else {
        wrapper.remove();
      }
    }
    requestAnimationFrame(animateMeteor);
  }

  // Start meteor showers after stars fade in — random intervals
  setTimeout(function () {
    // Initial burst of 2-3 meteors
    spawnMeteor();
    setTimeout(spawnMeteor, 300);

    // Then spawn at random intervals
    meteorInterval = setInterval(function () {
      spawnMeteor();
      // Occasionally spawn a second one close together (shower effect)
      if (Math.random() < 0.3) {
        setTimeout(spawnMeteor, 100 + Math.random() * 300);
      }
    }, 1500 + Math.random() * 2000);
  }, 1500);

  // Torch that follows cursor
  var torch = document.createElement('div');
  torch.style.position = 'fixed';
  torch.style.width = '80px';
  torch.style.height = '180px';
  torch.style.pointerEvents = 'none';
  torch.style.zIndex = '1000';
  torch.style.opacity = '0';
  torch.style.transition = 'opacity 1s ease-in';
  torch.style.transform = 'translate(-50%, -100%)';
  torch.innerHTML = '<svg viewBox="-20 -30 140 210" xmlns="http://www.w3.org/2000/svg" style="overflow:visible">' +
    '<defs>' +
      // Large warm glow around flame
      '<radialGradient id="torchGlow" cx="50%" cy="35%" r="55%">' +
        '<stop offset="0%" stop-color="#ff8800" stop-opacity="0.6"/>' +
        '<stop offset="40%" stop-color="#ff6600" stop-opacity="0.2"/>' +
        '<stop offset="70%" stop-color="#ff4400" stop-opacity="0.06"/>' +
        '<stop offset="100%" stop-color="#ff2200" stop-opacity="0"/>' +
      '</radialGradient>' +
      '<linearGradient id="handleWood" x1="0%" y1="0%" x2="100%" y2="100%">' +
        '<stop offset="0%" stop-color="#8B5E3C"/>' +
        '<stop offset="30%" stop-color="#6B3A1F"/>' +
        '<stop offset="70%" stop-color="#7A4A2A"/>' +
        '<stop offset="100%" stop-color="#5C2E0E"/>' +
      '</linearGradient>' +
      '<linearGradient id="cupGrad" x1="0%" y1="0%" x2="100%" y2="100%">' +
        '<stop offset="0%" stop-color="#9E8E7E"/>' +
        '<stop offset="50%" stop-color="#7A6A5A"/>' +
        '<stop offset="100%" stop-color="#5E4E3E"/>' +
      '</linearGradient>' +
      // Blur filter for glow softness
      '<filter id="glowBlur"><feGaussianBlur stdDeviation="6"/></filter>' +
      '<filter id="flameBlur"><feGaussianBlur stdDeviation="1.5"/></filter>' +
      '<filter id="motionBlur"><feGaussianBlur id="motionBlurVal" stdDeviation="0,0"/></filter>' +
    '</defs>' +
    // Large ambient glow
    '<circle cx="50" cy="50" r="80" fill="url(#torchGlow)" filter="url(#glowBlur)" style="animation: glowPulse 1.2s ease-in-out infinite"/>' +
    // Outer group: CSS flicker animation. Inner group: JS movement transforms.
    '<g style="animation: flicker 0.6s ease-in-out infinite; transform-origin: 50px 105px">' +
    '<g id="flameGroup" filter="url(#motionBlur)">' +
      // Outer flame — large, red-orange, wind-blown
      '<path d="M50,105 C50,105 22,70 24,48 C26,26 38,10 50,-8 C62,10 78,30 76,50 C74,70 50,105 50,105Z" ' +
        'fill="#c1440e" opacity="0.85" filter="url(#flameBlur)" style="animation: flame1 0.7s ease-in-out infinite; transform-origin: 50px 105px">' +
      '</path>' +
      // Middle flame — orange/yellow
      '<path d="M50,105 C50,105 30,78 34,58 C38,38 44,22 50,8 C56,22 62,38 66,58 C70,78 50,105 50,105Z" ' +
        'fill="#e8790a" opacity="0.9" style="animation: flame2 0.55s ease-in-out infinite; transform-origin: 50px 105px">' +
      '</path>' +
      // Inner flame — bright yellow
      '<path d="M50,105 C50,105 36,82 40,66 C44,50 47,36 50,22 C53,36 56,50 60,66 C64,82 50,105 50,105Z" ' +
        'fill="#f9a825" opacity="0.95" style="animation: flame3 0.45s ease-in-out infinite; transform-origin: 50px 105px">' +
      '</path>' +
      // Hot core
      '<ellipse cx="50" cy="95" rx="7" ry="12" fill="#ffe082" opacity="0.9"/>' +
      '<ellipse cx="50" cy="92" rx="4" ry="8" fill="#fff8e1" opacity="0.7"/>' +
    '</g>' +
    '</g>' +
    // Sparks / embers — shift with movement
    '<g id="sparksGroup">' +
    '<circle cx="42" cy="40" r="1.5" fill="#ffab40" style="animation: spark 1.2s ease-out infinite"/>' +
    '<circle cx="56" cy="35" r="1" fill="#ff8f00" style="animation: spark 0.9s ease-out 0.3s infinite"/>' +
    '<circle cx="48" cy="28" r="1.2" fill="#ffcc02" style="animation: spark 1.5s ease-out 0.6s infinite"/>' +
    '<circle cx="60" cy="44" r="0.8" fill="#ffab40" style="animation: spark 1.1s ease-out 0.15s infinite"/>' +
    '<circle cx="38" cy="50" r="1" fill="#ff6d00" style="animation: spark 1.4s ease-out 0.8s infinite"/>' +
    '</g>' +
    // Cup/bowl at top of handle
    '<path d="M34,108 L37,99 L63,99 L66,108 Z" fill="url(#cupGrad)"/>' +
    '<path d="M37,99 L63,99" stroke="#8A7A6A" stroke-width="1.5" fill="none"/>' +
    // Wooden handle
    '<rect x="44" y="108" width="12" height="55" rx="3" fill="url(#handleWood)"/>' +
    // Handle detail lines
    '<line x1="47" y1="114" x2="47" y2="156" stroke="#5C2E0E" stroke-width="0.5" opacity="0.4"/>' +
    '<line x1="53" y1="112" x2="53" y2="158" stroke="#8B5E3C" stroke-width="0.5" opacity="0.3"/>' +
    // Handle wraps
    '<rect x="43" y="152" width="14" height="6" rx="2" fill="#4A2A10"/>' +
    '<rect x="43" y="146" width="14" height="3" rx="1" fill="#4A2A10" opacity="0.6"/>' +
  '</svg>';
  document.body.appendChild(torch);

  var mouseX = window.innerWidth / 2;
  var mouseY = window.innerHeight * 0.6;
  var torchX = mouseX;
  var torchY = mouseY;
  var velX = 0;
  var velY = 0;
  var smoothVelX = 0;
  var smoothVelY = 0;
  var prevTorchX = mouseX;
  var prevTorchY = mouseY;
  var flameGroup = null;
  var sparksGroup = null;
  var glowCircle = null;
  var motionBlurEl = null;
  var frozen = false;

  document.addEventListener('mousemove', function (e) {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  document.addEventListener('touchstart', function (e) {
    mouseX = e.touches[0].clientX;
    mouseY = e.touches[0].clientY;
    torchX = mouseX;
    torchY = mouseY;
    prevTorchX = mouseX;
    prevTorchY = mouseY;
  }, { passive: true });

  document.addEventListener('touchmove', function (e) {
    mouseX = e.touches[0].clientX;
    mouseY = e.touches[0].clientY;
  }, { passive: true });

  // Smooth follow with lerp + movement-reactive flame
  function updateTorch() {
    if (!frozen) {
      torchX += (mouseX - torchX) * 0.15;
      torchY += (mouseY - torchY) * 0.15;
      torch.style.left = torchX + 'px';
      torch.style.top = torchY + 'px';

      // Calculate velocity from torch position delta
      velX = torchX - prevTorchX;
      velY = torchY - prevTorchY;
      prevTorchX = torchX;
      prevTorchY = torchY;

      // Smooth the velocity so flame doesn't jitter
      smoothVelX += (velX - smoothVelX) * 0.12;
      smoothVelY += (velY - smoothVelY) * 0.12;
    } else {
      // When frozen, decay velocity to zero
      smoothVelX *= 0.9;
      smoothVelY *= 0.9;
    }

    // Get references once
    if (!flameGroup) {
      flameGroup = torch.querySelector('#flameGroup');
      sparksGroup = torch.querySelector('#sparksGroup');
      glowCircle = torch.querySelector('circle');
      motionBlurEl = torch.querySelector('#motionBlurVal');
    }

    if (flameGroup) {
      // Lean flame opposite to horizontal movement (drag effect)
      var skew = Math.max(-25, Math.min(25, smoothVelX * 2));
      // Vertical movement: stretch when moving up, compress when down
      var scaleY = 1 + Math.max(-0.15, Math.min(0.3, -smoothVelY * 0.015));
      var scaleX = 1 + Math.abs(smoothVelX) * 0.006;
      // Pivot around flame base (50, 105) so flame stays anchored to torch
      flameGroup.setAttribute('transform',
        'translate(50, 105) skewX(' + skew + ') scale(' + scaleX + ', ' + scaleY + ') translate(-50, -105)');
    }

    if (sparksGroup) {
      // Sparks drift opposite to movement direction
      var sparkOffsetX = -smoothVelX * 1.5;
      var sparkOffsetY = -smoothVelY * 0.8;
      sparksGroup.setAttribute('transform',
        'translate(' + sparkOffsetX + ', ' + sparkOffsetY + ')');
    }

    if (glowCircle) {
      // Glow shifts slightly opposite to movement
      var speed = Math.sqrt(smoothVelX * smoothVelX + smoothVelY * smoothVelY);
      var glowScale = 1 + Math.min(0.3, speed * 0.015);
      glowCircle.setAttribute('transform',
        'translate(' + (-smoothVelX * 0.5) + ', ' + (-smoothVelY * 0.3) + ') scale(' + glowScale + ')');
    }

    if (motionBlurEl) {
      // Directional motion blur based on movement speed
      var blurX = Math.min(4, Math.abs(smoothVelX) * 0.3);
      var blurY = Math.min(3, Math.abs(smoothVelY) * 0.2);
      motionBlurEl.setAttribute('stdDeviation', blurX + ',' + blurY);
    }

    requestAnimationFrame(updateTorch);
  }
  requestAnimationFrame(updateTorch);

  // Trigger fade-in on next frame
  requestAnimationFrame(function () {
    var stars = container.querySelectorAll('div:not(:last-child)');
    for (var i = 0; i < stars.length; i++) {
      stars[i].style.opacity = stars[i].dataset.targetOpacity;
    }
    moon.style.opacity = '1';

    // Fade torch in after a short delay
    setTimeout(function () {
      torch.style.opacity = '1';
      document.body.style.cursor = 'none';

      // After 10 seconds, zoom into flame then blow it out
      setTimeout(function () {
        frozen = true;

        // Zoom the entire page toward the torch's current position
        document.body.style.transition = 'transform 1.5s ease-in-out';
        // Torch is positioned with translate(-50%, -100%), so flame center is
        // roughly 70% up from the bottom of the torch (180px tall element)
        var flameOriginX = torchX;
        var flameOriginY = torchY - 180 * 0.7;
        document.body.style.transformOrigin = flameOriginX + 'px ' + flameOriginY + 'px';
        document.body.style.transform = 'scale(3)';

        // After zoom completes, blow out the flame
        setTimeout(function () {
          // Get all flame elements to kill their animations
          var flamePaths = torch.querySelectorAll('#flameGroup path');
          var flameEllipses = torch.querySelectorAll('#flameGroup ellipse');
          var flickerGroup = flameGroup.parentElement;
          var sparkCircles = torch.querySelectorAll('#sparksGroup circle');

          // Stop CSS animations on flame paths
          for (var i = 0; i < flamePaths.length; i++) {
            flamePaths[i].style.animation = 'none';
          }
          flickerGroup.style.animation = 'none';

          // Stop spark animations
          for (var i = 0; i < sparkCircles.length; i++) {
            sparkCircles[i].style.animation = 'none';
          }

          // Stop glow pulse
          if (glowCircle) {
            glowCircle.style.animation = 'none';
          }

          // Animate flame blowing out over 3 seconds
          var blowOutStart = performance.now();
          var blowOutDuration = 3000;

          // Phase timing (as fractions of total duration)
          // 0.0–0.3: Wind gust — flame leans hard, flickers violently
          // 0.3–0.7: Struggling — flame shrinks, recovers slightly, shrinks again
          // 0.7–1.0: Final die-out — flame collapses to ember, ember fades

          function blowOut(now) {
            var elapsed = now - blowOutStart;
            var t = Math.min(1, elapsed / blowOutDuration);

            var sy, sx, wobble, flameOpacity, glowOpacity;

            if (t < 0.3) {
              // Phase 1: Wind gust hits — flame leans hard, gets bigger briefly
              var p = t / 0.3; // 0–1 within this phase
              var gust = Math.sin(p * Math.PI * 5) * (1 - p * 0.3);
              wobble = gust * 25 + Math.sin(p * Math.PI * 12) * 8;
              // Flame stretches horizontally from wind, compresses vertically slightly
              sx = 1 + Math.abs(gust) * 0.3;
              sy = 1 - Math.abs(gust) * 0.15;
              flameOpacity = 0.9 + gust * 0.1;
              glowOpacity = 0.6 + Math.abs(gust) * 0.2;
            } else if (t < 0.7) {
              // Phase 2: Struggling — flame shrinks then briefly recovers
              var p = (t - 0.3) / 0.4;
              // Oscillating shrink with diminishing recovery
              var struggle = Math.sin(p * Math.PI * 3) * (1 - p) * 0.4;
              sy = (1 - p * 0.7) + struggle;
              sx = (1 - p * 0.3) + struggle * 0.5;
              wobble = Math.sin(p * Math.PI * 8) * 18 * (1 - p);
              flameOpacity = (0.9 - p * 0.4) + struggle * 0.2;
              glowOpacity = (0.6 - p * 0.4) + Math.abs(struggle) * 0.15;
            } else {
              // Phase 3: Final die-out — smooth collapse
              var p = (t - 0.7) / 0.3;
              var easeOut = p * p; // accelerating fade
              sy = 0.3 * (1 - easeOut);
              sx = 0.7 * (1 - easeOut * 0.8);
              // Tiny last flickers
              wobble = Math.sin(p * Math.PI * 6) * 5 * (1 - p);
              flameOpacity = 0.5 * (1 - easeOut);
              glowOpacity = 0.2 * (1 - easeOut);
            }

            // Clamp values
            sy = Math.max(0, sy);
            sx = Math.max(0.01, sx);
            flameOpacity = Math.max(0, Math.min(1, flameOpacity));
            glowOpacity = Math.max(0, Math.min(1, glowOpacity));

            flameGroup.setAttribute('transform',
              'translate(50, 105) skewX(' + wobble + ') scale(' + sx + ', ' + sy + ') translate(-50, -105)');

            // Flame opacity
            for (var i = 0; i < flamePaths.length; i++) {
              flamePaths[i].setAttribute('opacity', String(flameOpacity));
            }
            for (var i = 0; i < flameEllipses.length; i++) {
              // Hot core fades faster
              flameEllipses[i].setAttribute('opacity', String(flameOpacity * (t < 0.7 ? 1 : (1 - ((t - 0.7) / 0.3)))));
            }

            // Glow
            if (glowCircle) {
              glowCircle.setAttribute('opacity', String(glowOpacity));
            }

            // Sparks — burst upward during wind gust, then fade
            if (sparksGroup) {
              var sparkDrift = t < 0.3 ? t / 0.3 * 15 : 15 + (t - 0.3) * 40;
              var sparkOp = Math.max(0, 1 - t * 1.5);
              for (var i = 0; i < sparkCircles.length; i++) {
                sparkCircles[i].setAttribute('opacity', String(sparkOp));
              }
              // Sparks drift with the wind direction
              sparksGroup.setAttribute('transform',
                'translate(' + (wobble * 0.3) + ', ' + (-sparkDrift) + ')');
            }

            if (t < 1) {
              requestAnimationFrame(blowOut);
            } else {
              // Blowout complete — fade screen to black (torch holder stays visible)
              var overlay = document.createElement('div');
              overlay.style.position = 'fixed';
              overlay.style.top = '0';
              overlay.style.left = '0';
              overlay.style.width = '100%';
              overlay.style.height = '100%';
              overlay.style.backgroundColor = '#000000';
              overlay.style.opacity = '0';
              overlay.style.transition = 'opacity 1.2s ease-in';
              overlay.style.zIndex = '9999';
              overlay.style.pointerEvents = 'none';
              document.body.appendChild(overlay);

              // Trigger fade to black
              requestAnimationFrame(function () {
                overlay.style.opacity = '1';
              });

              // After screen is dark, clean up everything and start stage 3
              setTimeout(function () {
                // Reset zoom
                document.body.style.transition = 'none';
                document.body.style.transform = 'scale(1)';
                document.body.style.transformOrigin = '';

                // Stop meteors and remove all stage 2 elements
                if (meteorInterval) clearInterval(meteorInterval);
                torch.remove();
                container.remove();
                document.body.style.cursor = 'default';

                // Start stage 3 while screen is still dark
                startStage3(overlay);
              }, 1300);
            }
          }
          requestAnimationFrame(blowOut);
        }, 1600); // After zoom finishes (1.5s + 100ms buffer)
      }, 10000); // 10 seconds after torch appears
    }, 600);
  });
}
