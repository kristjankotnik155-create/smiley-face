(function () {
  var walkScene = document.getElementById('walkScene');
  var cafeScene = document.getElementById('cafeScene');
  var walkPrompt = document.getElementById('walkPrompt');
  var couple = document.getElementById('couple');
  var shopDoor = document.getElementById('shopDoor');
  var reveal = document.getElementById('reveal');
  var started = false;

  var WALK_DURATION_MS = 1700;
  var SCENE_SWITCH_DELAY_MS = 350;
  var POINT_DELAY_MS = 700;
  var TEXT_DELAY_MS = 1500;

  var confettiEmojis = ['🍰', '🧁', '🍩', '🍪', '🍨', '🍦', '🍓', '🍫', '🎂', '🍬'];

  function styleConfettiShape(bit, baseClass) {
    bit.className = baseClass + ' shape-emoji';
    var emojiIndex = Math.floor(Math.random() * confettiEmojis.length);
    bit.textContent = confettiEmojis[emojiIndex];
    var size = 20 + Math.random() * 16;
    bit.style.fontSize = size + 'px';
  }

  function confettiBurst() {
    var cx = window.innerWidth / 2;
    var cy = window.innerHeight / 2;
    var i = 0;
    while (i < 32) {
      var bit = document.createElement('div');
      styleConfettiShape(bit, 'confetti-bit burst');

      var angle = Math.random() * Math.PI * 2;
      var dist = 110 + Math.random() * 280;
      bit.style.left = cx + 'px';
      bit.style.top = cy + 'px';
      bit.style.setProperty('--sx', Math.cos(angle) * dist + 'px');
      bit.style.setProperty('--sy', Math.sin(angle) * dist + 120 + 'px');
      bit.style.setProperty('--rot', Math.random() * 540 - 270 + 'deg');
      bit.style.animationDelay = Math.random() * 0.15 + 's';
      document.body.appendChild(bit);
      (function (el) {
        window.setTimeout(function () {
          el.remove();
        }, 1400);
      })(bit);
      i = i + 1;
    }
  }

  function confettiRain(durationMs) {
    var elapsed = 0;
    var step = 180;

    var intervalId = window.setInterval(function () {
      elapsed = elapsed + step;
      if (elapsed > durationMs) {
        window.clearInterval(intervalId);
        return;
      }

      var count = 0;
      while (count < 5) {
        var bit = document.createElement('div');
        styleConfettiShape(bit, 'confetti-bit rain');

        var startX = Math.random() * window.innerWidth;
        var drift = Math.random() * 160 - 80;
        var fallDuration = 2.4 + Math.random() * 1.6;

        bit.style.left = startX + 'px';
        bit.style.animationDuration = fallDuration + 's';
        bit.style.setProperty('--sx', drift + 'px');
        bit.style.setProperty('--rot', Math.random() * 360 - 180 + 'deg');
        document.body.appendChild(bit);
        (function (el, ms) {
          window.setTimeout(function () {
            el.remove();
          }, ms + 200);
        })(bit, fallDuration * 1000);

        count = count + 1;
      }
    }, step);
  }

  function setShardScatter() {
    var shards = reveal.querySelectorAll('.reveal-shard');
    var i = 0;
    while (i < shards.length) {
      var tx = (Math.random() * 120 - 60).toFixed(0) + 'px';
      shards[i].style.setProperty('--tx', tx);
      i = i + 1;
    }
  }

  function walkTo() {
    var coupleRect = couple.getBoundingClientRect();
    var doorRect = shopDoor.getBoundingClientRect();
    var targetX = doorRect.left + doorRect.width / 2 - coupleRect.right;

    couple.classList.add('walking');

    var move = couple.animate(
      [{ transform: 'translateX(0px)' }, { transform: 'translateX(' + targetX + 'px)' }],
      { duration: WALK_DURATION_MS, easing: 'ease-in-out', fill: 'forwards' }
    );

    move.onfinish = function () {
      window.setTimeout(function () {
        walkScene.classList.add('hidden');
        cafeScene.classList.remove('hidden');
      }, SCENE_SWITCH_DELAY_MS);

      window.setTimeout(function () {
        cafeScene.classList.add('reveal-point');
      }, SCENE_SWITCH_DELAY_MS + POINT_DELAY_MS);

      window.setTimeout(function () {
        setShardScatter();
        reveal.classList.add('show');
        confettiBurst();
        confettiRain(4200);
      }, SCENE_SWITCH_DELAY_MS + TEXT_DELAY_MS);
    };
  }

  function startWalk() {
    if (started) {
      return;
    }
    started = true;
    walkPrompt.classList.add('hide');
    walkTo();
  }

  walkScene.addEventListener('click', function () {
    startWalk();
  });

  walkScene.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      startWalk();
    }
  });
})();
