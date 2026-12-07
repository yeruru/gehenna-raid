/* 첫 화면 룰렛 — 누가 돌려도 언제나 짱아 당첨 */
(function(){
  var NAMES = ['짱구','짱아','앵이','훈이','쵸파','까탈','레나','사제','찌댕','헤티','아파','퓨리'];
  var WINNER = '짱아';
  var N = NAMES.length, SLICE = 360 / N, R = 150, C = 160;

  var gate = document.getElementById('roulette');
  if(!gate) return;
  var wheel = gate.querySelector('.rl-wheel');
  var spinBtn = gate.querySelector('#rlSpin');
  var enterBtn = gate.querySelector('#rlEnter');
  var result = gate.querySelector('#rlResult');

  function pt(deg, r){
    var a = (deg - 90) * Math.PI / 180;
    return [C + r * Math.cos(a), C + r * Math.sin(a)];
  }

  // 원판 그리기 (12칸, 위쪽 바늘 기준 시계 방향)
  var svg = '<svg viewBox="0 0 320 320" aria-hidden="true">';
  NAMES.forEach(function(name, i){
    var s = pt(i * SLICE, R), e = pt((i + 1) * SLICE, R);
    var fill = 'hsl(' + Math.round(i * 360 / N) + ',75%,' + (i % 2 ? '72%' : '80%') + ')';
    svg += '<path d="M' + C + ',' + C + ' L' + s[0] + ',' + s[1] +
           ' A' + R + ',' + R + ' 0 0 1 ' + e[0] + ',' + e[1] + ' Z" fill="' + fill + '" stroke="#fff" stroke-width="2"/>';
    var mid = i * SLICE + SLICE / 2, t = pt(mid, R * 0.66);
    svg += '<text x="' + t[0] + '" y="' + t[1] + '" transform="rotate(' + mid + ' ' + t[0] + ' ' + t[1] + ')"' +
           ' text-anchor="middle" dominant-baseline="middle">' + name + '</text>';
  });
  svg += '<circle cx="' + C + '" cy="' + C + '" r="18" fill="#fff" stroke="#e2e5ea" stroke-width="2"/></svg>';
  wheel.innerHTML = svg;

  var rotation = 0, spinning = false;

  spinBtn.addEventListener('click', function(){
    if(spinning) return;
    spinning = true;
    spinBtn.disabled = true;
    result.textContent = '';
    gate.classList.remove('rl-won');

    // 짱아 칸 안쪽 아무 곳(가장자리는 피함)에 바늘이 오도록 각도를 계산한다
    var idx = NAMES.indexOf(WINNER);
    var target = idx * SLICE + 4 + Math.random() * (SLICE - 8);
    var want = (360 - target) % 360;
    var delta = (want - (rotation % 360) + 360) % 360;
    rotation += 360 * (5 + Math.floor(Math.random() * 3)) + delta;
    wheel.style.transform = 'rotate(' + rotation + 'deg)';
  });

  wheel.addEventListener('transitionend', function(){
    if(!spinning) return;
    spinning = false;
    spinBtn.disabled = false;
    spinBtn.textContent = '다시 돌리기';
    result.textContent = '🎉 ' + WINNER + ' 당첨! 🎉';
    gate.classList.add('rl-won');
  });

  enterBtn.addEventListener('click', function(){
    gate.hidden = true;
    document.body.classList.remove('rl-open');
  });
})();
