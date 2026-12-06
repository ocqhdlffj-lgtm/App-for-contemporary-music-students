(function (PM) {
  PM.ui = PM.ui || {};
  var el = PM.ui.el;

  // 8마디(2단×4마디) 코드 초견 연습용 진행. 실제 시험 기출이 아니라 연습을 위해
  // 자체 구성한 진행이다 — 이 점을 화면에도 항상 밝힌다(prep 계열 문구와 동일 원칙).
  var SHEETS = [
    {
      tag: '다이아토닉 순환 · 완전종지',
      bars: ['C', 'G', 'Am', 'Em', 'F', 'Dm', 'G', 'C'],
      note: '전부 C장조 다이아토닉 3화음만으로 구성. 마지막 ii-V-I(Dm-G-C)에서 확실히 종지되어 한 바퀴 돌았다는 감각을 익히기 좋은 기본 진행 — 12키 전환 연습을 이 진행부터 시작할 것.'
    },
    {
      tag: '캐논 진행 · 슬래시 코드',
      bars: ['C', 'G/B', 'Am7', 'Em/G', 'F', 'C/E', 'Dm7', 'G7'],
      note: '베이스가 C-B-A-G-F-E-D-G로 계단식 하행. 코드 이름이 안 외워져도 베이스 라인만 따라가면 절반은 맞힐 수 있는 대표적 진행.'
    },
    {
      tag: '세컨더리 도미넌트',
      bars: ['C', 'E7', 'Am7', 'A7', 'Dm7', 'G7', 'F', 'C'],
      note: 'E7(2마디)과 A7(4마디)은 다이아토닉에 없는 임시 도미넌트. E7의 3음(G#)과 A7의 3음(C#)을 놓치면 다음 마이너 코드로 못 넘어가니 그 두 음만 따로 짚는 연습을 먼저.'
    },
    {
      tag: '3–6–2–5 턴어라운드',
      bars: ['Cmaj7', 'Am7', 'Dm7', 'G7', 'Em7', 'Am7', 'Dm7', 'G7'],
      note: '같은 ii–V(Dm7–G7)가 두 번 반복되는 재즈 스탠다드형 턴어라운드. 미디·작곡 전공 초견에서 "잡히면 순식간에 끝나고 안 잡히면 끝까지 헤매는" 유형으로 자주 언급됨.'
    },
    {
      tag: '모달 인터체인지',
      bars: ['C', 'Fm/A♭', 'C/G', 'G7', 'Am', 'F', 'B♭', 'C'],
      note: '2마디 Fm(동주 단조에서 빌려온 코드)에서 순간적으로 어두워졌다가 3마디에서 바로 장조로 복귀. 7마디 B♭(♭VII)도 같은 원리. 두 코드의 손 모양을 F·B♭ 메이저와 구분해 따로 연습.'
    },
    {
      tag: '하행 순차진행 · 으뜸화음으로 마무리',
      bars: ['Cmaj7', 'Am7', 'Dm7', 'G7', 'Fmaj7', 'Em7', 'Dm7', 'Cmaj7'],
      note: '1~4마디(I-vi-ii-V)와 5~8마디(IV-iii-ii-I)가 한 계단씩 내려오는 대칭 구조. 마지막 Dm7–Cmaj7(ii–I)에서 으뜸화음으로 돌아오므로 진행이 어디서 끝나는지 몸으로 익히기 좋음.'
    },
    {
      tag: '5도권 순환 · 완전종지',
      bars: ['Em7', 'A7', 'Dm7', 'G7', 'Cmaj7', 'Fmaj7', 'G7', 'Cmaj7'],
      note: '베이스가 E-A-D-G-C-F-G-C로 5도씩 계속 내려가다 5마디에서 한 번 C에 도착하고, 6~8마디(IV-V-I)로 다시 한 번 종지. 슬래시 코드 없이 근음만 봐도 되니 순수 5도권 감각부터 잡는 용도.'
    },
    {
      tag: '텐션 · sus 코드',
      bars: ['Cmaj7', 'Dm7', 'Em7', 'Fmaj7', 'G7sus4', 'G7', 'Am7', 'D7/F#'],
      note: '1~4마디는 다이아토닉 7th를 순서대로 오르는 스케일형 진행. 5마디 sus4는 3음이 4음으로 대체된 형태라 6마디에서 3음(B)으로 해결되는 긴장·해소 관계를 느끼며 연주.'
    },
    {
      tag: '단조 · 완전종지',
      bars: ['Am', 'Dm', 'E7', 'Am', 'F', 'Dm', 'E7', 'Am'],
      note: 'A단조(화성단음계) 기본 진행 — i-iv-V-i가 두 번 반복. 3·7마디 E7의 3음(G#)이 화성단음계 특유의 증2도 느낌을 만드는 핵심 음이라 놓치지 않게 별도 연습.'
    },
    {
      tag: 'CCM · 워십형',
      bars: ['C', 'Em7', 'F', 'G7', 'Am7', 'F', 'G7', 'C'],
      note: 'I-iii-IV-V(절반 종지)로 한 번, vi-IV-V-I(완전 종지)로 다시 한 번 — 워십·CCM 편곡에서 가장 많이 쓰이는 4+4 구조. 3음 위주 보이싱을 자연스럽게 이어 붙이는 연습에 적합.'
    },
    {
      tag: 'F장조 ii–V–I · 조옮김용',
      bars: ['Fmaj7', 'B♭maj7', 'Am7', 'D7', 'Gm7', 'C7', 'Fmaj7', 'Fmaj7'],
      note: '지금까지는 전부 C장조였다면 이번엔 F장조로 이동 — D7(V/ii, 세컨더리 도미넌트)에서 Gm7으로 이어지는 손 모양을 새로 익힐 것. 이 진행이 편해지면 위 8개를 전부 F·G·D장조로도 옮겨 연습.'
    },
    {
      tag: "팝 · I–V–vi–IV",
      bars: ["D","A","Bm","G","D","A","Bm","G"],
      note: "4마디 순환을 두 번 읽으세요. A에서 Bm으로 넘어갈 때 박자를 유지하세요.",
      source: {"label":"Richards (2017) · Axis progressions","url":"https://www.mtosmt.org/issues/mto.17.23.3/mto.17.23.3.richards.php"}
    },
    {
      tag: "팝 · vi–IV–I–V",
      bars: ["Cm","Ab","Eb","Bb","Cm","Ab","Eb","Bb"],
      note: "첫 Cm을 기준으로 시작하고, 3마디 Eb에서 장조 중심으로 들리는지 비교하세요.",
      source: {"label":"Richards (2017) · Axis progressions","url":"https://www.mtosmt.org/issues/mto.17.23.3/mto.17.23.3.richards.php"}
    },
    {
      tag: "팝 · IV에서 시작하는 순환",
      bars: ["Bb","F","C","Dm","Bb","F","C","Dm"],
      note: "첫 Bb를 I로 오인하기 쉬운 패턴입니다. F장조의 IV–I–V–vi로 읽어 보세요.",
      source: {"label":"Richards (2017) · Axis progressions","url":"https://www.mtosmt.org/issues/mto.17.23.3/mto.17.23.3.richards.php"}
    },
    {
      tag: "록 · 단조 으뜸음 페달",
      bars: ["Dm","C/D","Dm","C/D","Dm","C/D","Dm","C/D"],
      note: "저음 D를 유지하면서 위의 화음만 바꾸세요. C/D의 슬래시는 베이스 음을 뜻합니다.",
      source: {"label":"Spicer (2017) · Pop and rock tonics","url":"https://www.mtosmt.org/issues/mto.17.23.2/mto.17.23.2.spicer.php"}
    },
    {
      tag: "팝 · 으뜸화음이 늦게 나오는 진행",
      bars: ["Eb","F","Gm","F","Eb","F","Bb","Bb"],
      note: "처음 여섯 마디의 반복감을 유지하고 7마디에서 처음 나오는 Bb에 도착하세요.",
      source: {"label":"Spicer (2017) · Pop and rock tonics","url":"https://www.mtosmt.org/issues/mto.17.23.2/mto.17.23.2.spicer.php"}
    },
    {
      tag: "팝 · 으뜸화음 없는 순환",
      bars: ["Dm7","F","Am7","G","Dm7","F","Am7","G"],
      note: "C장조로 들으면 ii–IV–vi–V입니다. 마지막 G에서도 다음 박을 유지하며 처음으로 돌아가세요.",
      source: {"label":"Spicer (2017) · Pop and rock tonics","url":"https://www.mtosmt.org/issues/mto.17.23.2/mto.17.23.2.spicer.php"}
    },
    {
      tag: "록 · ♭VII–IV–I",
      bars: ["A","G","D","A","G","D","E","A"],
      note: "G를 A장조의 ♭VII로 읽고, 마지막 E에서 A로 정리하세요.",
      source: {"label":"de Clercq & Temperley (2011) · Rock harmony","url":"https://doi.org/10.1017/S026114301000067X"}
    },
    {
      tag: "록 · I–IV–V와 반복",
      bars: ["E","A","E","E","A","E","B","E"],
      note: "코드가 그대로인 마디에도 박을 세세요. 7마디 B에서 8마디 E로 복귀합니다.",
      source: {"label":"de Clercq & Temperley (2011) · Rock harmony","url":"https://doi.org/10.1017/S026114301000067X"}
    },
    {
      tag: "재즈 · 장조 종지에서 다음 장조로",
      bars: ["Cm7","F7","Bbmaj7","Bbmaj7","Am7","D7","Gmaj7","Gmaj7"],
      note: "첫 네 마디는 Bb장조, 다음 네 마디는 G장조입니다. 5마디부터 새 조의 ii–V를 읽으세요.",
      source: {"label":"McClimon (2017) · ii–V Space","url":"https://mtosmt.org/issues/mto.17.23.1/mto.17.23.1.mcclimon.php"}
    },
    {
      tag: "재즈 · 단조 iiø–V–i",
      bars: ["Dm7b5","G7(b9)","Cm(maj7)","Cm(maj7)","Fm7","Dm7b5","G7(b9)","Cm(maj7)"],
      note: "Dm7b5의 Ab와 Cm(maj7)의 B를 구분하세요. Cm(maj7)은 단3도와 장7도를 함께 씁니다.",
      source: {"label":"McClimon (2017) · ii–V Space","url":"https://mtosmt.org/issues/mto.17.23.1/mto.17.23.1.mcclimon.php"}
    },
    {
      tag: "재즈 · 트라이톤 대리 도미넌트",
      bars: ["Fm7","Bb7","Ebmaj7","Ebmaj7","Fm7","E7","Ebmaj7","Ebmaj7"],
      note: "첫 종지의 Bb7과 두 번째 종지의 E7을 비교하세요. 두 화음의 3도와 7도가 서로 뒤바뀝니다.",
      source: {"label":"McClimon (2017) · ii–V Space","url":"https://mtosmt.org/issues/mto.17.23.1/mto.17.23.1.mcclimon.php"}
    },
    {
      tag: "재즈 · 반음 하행 ii–V 연쇄",
      bars: ["Am7 · D7","Abm7 · Db7","Gm7 · C7","Gbm7 · B7","Fm7 · Bb7","Ebmaj7","Fm7 · Bb7","Ebmaj7"],
      note: "코드가 두 개면 각각 2박씩 연주하세요. ii–V의 시작음이 A에서 F까지 반음씩 내려갑니다.",
      source: {"label":"McClimon (2017) · ii–V Space","url":"https://mtosmt.org/issues/mto.17.23.1/mto.17.23.1.mcclimon.php"}
    },
    {
      tag: "재즈 · 블루스의 I7과 IV7",
      bars: ["Ab7","Db7","Ab7","Ab7","Db7","Db7","Ab7","Ab7"],
      note: "블루스의 앞 8마디를 연습합니다. Ab7을 으뜸화음으로 두고 Db7으로 움직이는 마디를 놓치지 마세요.",
      source: {"label":"McClimon (2017) · ii–V Space","url":"https://mtosmt.org/issues/mto.17.23.1/mto.17.23.1.mcclimon.php"}
    },
    {
      tag: "재즈 · 도미넌트가 된 으뜸화음",
      bars: ["Gm7","C7","F7","F7","Bb7","Bb7","F7","F7"],
      note: "C7이 F7으로 해결된 뒤, F7이 다시 Bb7으로 연결됩니다. 같은 7화음 기호가 다른 기능을 가질 수 있습니다.",
      source: {"label":"McClimon (2017) · ii–V Space","url":"https://mtosmt.org/issues/mto.17.23.1/mto.17.23.1.mcclimon.php"}
    },
    {
      tag: "재즈 · VI7–ii–V 턴어라운드",
      bars: ["Dmaj7","B7","Em7","A7","Dmaj7","B7","Em7 · A7","Dmaj7"],
      note: "7마디에서만 코드를 2박씩 연주하세요. B7의 D#이 다음 Em7의 E로 해결되는 것을 들어 보세요.",
      source: {"label":"McClimon (2017) · ii–V Space","url":"https://mtosmt.org/issues/mto.17.23.1/mto.17.23.1.mcclimon.php"}
    },
    {
      tag: "팝 · Axis 순환의 단조 도미넌트",
      bars: ["Dm","Bb","F","A7","Dm","Bb","F","A7"],
      note: "Dm–Bb–F 뒤에 C 대신 A7을 읽으세요. A7의 C#이 다음 Dm의 D로 향합니다.",
      source: {"label":"Richards (2017) [6] · 도미넌트 대체","url":"https://www.mtosmt.org/issues/mto.17.23.3/mto.17.23.3.richards.php"}
    },
    {
      tag: "팝 · Axis 순환의 감화음 대체",
      bars: ["Em","C","G","D","Em","C","G","D#dim"],
      note: "4마디의 D가 8마디에서 D#dim으로 바뀝니다. D#–F#–A를 치고 다음 회차의 Em으로 돌아가세요.",
      source: {"label":"Richards (2017) [6] · 감화음 대체","url":"https://www.mtosmt.org/issues/mto.17.23.3/mto.17.23.3.richards.php"}
    },
    {
      tag: "팝 · 으뜸화음의 제2전위",
      bars: ["D/A","G","D/A","G","D/A","G","A7","D"],
      note: "D/A에서는 베이스 A를, 마지막 D에서는 베이스 D를 연주해 두 위치의 안정감을 비교하세요.",
      source: {"label":"Spicer (2017) [7] · 예제 3a","url":"https://www.mtosmt.org/issues/mto.17.23.2/mto.17.23.2.spicer.php"}
    },
    {
      tag: "팝 · 구절 중간에만 나오는 으뜸화음",
      bars: ["F","G","C","Am","F","G","C","Am"],
      note: "C는 각 4마디 구절의 3번째 마디에 나옵니다. C에 도착한 뒤 Am을 지나 다음 구절의 F로 이어지는 느낌을 들어 보세요.",
      source: {"label":"Spicer (2017) [1] · 약한 으뜸화음","url":"https://www.mtosmt.org/issues/mto.17.23.2/mto.17.23.2.spicer.php"}
    },
    {
      tag: "재즈 · SLIDE₇ 공통음 연결",
      bars: ["Bbmaj7","Bm7","E7","Amaj7","Amaj7","Bm7","E7","Amaj7"],
      note: "첫 두 마디는 루트와 5도가 반음씩 올라가고, D와 A는 각각 Bm7의 단3도와 단7도로 남습니다.",
      source: {"label":"McClimon (2017) [2.6] · 그림 13","url":"https://mtosmt.org/issues/mto.17.23.1/mto.17.23.1.mcclimon.php"}
    },
    {
      tag: "재즈 · 종지를 건너뛰는 온음 하행",
      bars: ["Cmaj7","F#m7b5","B7","Em7","A7","Dm7","G7","Cmaj7"],
      note: "B7 뒤에서 E장조 대신 Em7로, A7 뒤에서 D장조 대신 Dm7로 들어가 다음 ii–V를 이어 가세요.",
      source: {"label":"McClimon (2017) [2.8–2.9] · 그림 14","url":"https://mtosmt.org/issues/mto.17.23.1/mto.17.23.1.mcclimon.php"}
    },
    {
      tag: "재즈 · ii–V 묶음 전체를 대리",
      bars: ["Em7","A7","Dmaj7","Dmaj7","Bbm7","Eb7","Dmaj7","Dmaj7"],
      note: "앞의 Em7–A7과 뒤의 Bbm7–Eb7을 비교하세요. 두 번째 묶음은 두 루트를 트라이톤 이동해도 D로 해결됩니다.",
      source: {"label":"McClimon (2017) [2.4] · 그림 12","url":"https://mtosmt.org/issues/mto.17.23.1/mto.17.23.1.mcclimon.php"}
    },
    {
      tag: "재즈 · 같은 으뜸음, 장7화음과 단장7화음",
      bars: ["Gm7","C7","Fmaj7","Fmaj7","Gm7b5","C7(b9)","Fm(maj7)","Fm(maj7)"],
      note: "두 종지의 도착음은 F입니다. Fmaj7의 A와 Fm(maj7)의 Ab를 구분하고 장7도 E는 유지하세요.",
      source: {"label":"McClimon (2017) [3.3–3.4] · 그림 15–16","url":"https://mtosmt.org/issues/mto.17.23.1/mto.17.23.1.mcclimon.php"}
    }
  ];

  function measure(chordName) {
    var m = el('div', 'sr-measure');
    var chords = chordName.split(' · ');
    var names = el('div', chords.length === 2 ? 'sr-chordname sr-chord-pair' : 'sr-chordname');
    chords.forEach(function (name) { names.appendChild(el('span', null, name)); });
    m.appendChild(names);
    var lines = el('div', 'sr-stafflines');
    for (var i = 0; i < 5; i++) lines.appendChild(el('i'));
    m.appendChild(lines);
    var beats = el('div', 'sr-beats');
    beats.setAttribute('aria-hidden', 'true');
    for (var beat = 0; beat < 4; beat++) beats.appendChild(el('span', 'sr-beat'));
    m.appendChild(beats);
    return m;
  }

  function system(bars4, withClef) {
    var s = el('div', 'sr-system');
    var clefbox = el('div', 'sr-clefbox');
    if (withClef) {
      clefbox.appendChild(el('span', 'sr-clef', '\u{1D11E}'));
      var ts = el('span', 'sr-timesig');
      ts.appendChild(el('span', null, '4'));
      ts.appendChild(el('span', null, '4'));
      clefbox.appendChild(ts);
    }
    s.appendChild(clefbox);
    bars4.forEach(function (name) { s.appendChild(measure(name)); });
    return s;
  }

  function sheet(n, data) {
    var s = el('section', 'sr-sheet');
    var head = el('div', 'sr-sheet-head');
    head.appendChild(el('span', 'sr-sheet-num', '<' + n + '>'));
    head.appendChild(el('span', 'sr-sheet-tag', data.tag));
    s.appendChild(head);
    s.appendChild(system(data.bars.slice(0, 4), true));
    s.appendChild(system(data.bars.slice(4, 8), false));
    s.appendChild(el('p', 'sr-caption', data.note));
    if (data.source) {
      var source = el('a', 'sr-source', data.source.label);
      source.href = data.source.url;
      source.target = '_blank';
      source.rel = 'noopener noreferrer';
      s.appendChild(source);
    }
    return s;
  }

  function render() {
    var wrap = el('div', 'sightreading');
    wrap.appendChild(el('h2', null, '코드 초견 연습장'));
    wrap.appendChild(el('p', 'muted',
      '8마디(2단×4마디)씩 총 ' + SHEETS.length + '개 진행. 코드 네임만 보고 바로 화음을 짚어내는 훈련용 자료입니다.'));
    wrap.appendChild(el('div', 'sr-howto',
      '연습법 — 정한 템포(♩=80부터)로 한 번에 끝까지 짚고, 막히면 처음부터 다시. 12키로 옮겨 치는 것까지 되면 실전 대응력이 붙습니다. 슬래시 코드(예: G/B)는 베이스음을 먼저 짚고 위에 코드를 얹으세요.'));

    wrap.appendChild(el('p', 'muted', "빗금 하나는 1박입니다. 코드가 하나면 4박 동안, 두 개면 왼쪽과 오른쪽 코드를 각각 2박 동안 연주하세요. 논문 링크가 붙은 문제는 각 연구에서 설명한 화성 구조를 응용해 만든 연습곡입니다."));

    SHEETS.forEach(function (data, i) { wrap.appendChild(sheet(i + 1, data)); });

    wrap.appendChild(el('p', 'sr-footnote',
      '⚠ 실제 학교 기출이 아니라 연습용으로 직접 구성한 진행입니다 — 학교마다 실제 시험 코드는 다릅니다.'));
    return wrap;
  }

  PM.ui.sightreading = { render: render, SHEETS: SHEETS };
})(window.PM);
