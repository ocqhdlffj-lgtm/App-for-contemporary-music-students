function listSchool(id, name, level, quota) {
  return {
    id: id, name: name, type: '4년제', region: '서울', deptName: '실용음악과',
    admissionsUrl: 'https://x.ac.kr',
    tracks: [{
      id: 'susi', season: '수시', name: '전형', majors: ['보컬'],
      quota: quota, schedule: { practical: ['2026-10-11'] },
      ratio: null, minCsat: null, practical: null, competition: [],
      verification: { level: level, checkedAt: '2026-09-10', source: null }
    }],
    prepPoints: []
  };
}

T.test('학교 수만큼 카드를 그린다', function () {
  var el = PM.ui.list.render([listSchool('a', '가대', '미확인', null),
                              listSchool('b', '나대', '미확인', null)], {});
  T.eq(el.querySelectorAll('.card').length, 2);
});

T.test('카드에 학교명과 지역이 들어간다', function () {
  var el = PM.ui.list.render([listSchool('a', '가나대학교', '미확인', null)], {});
  T.assert(el.textContent.indexOf('가나대학교') >= 0, '학교명 표시');
  T.assert(el.textContent.indexOf('서울') >= 0, '지역 표시');
});

T.test('확인 등급 배지를 표시한다', function () {
  var el = PM.ui.list.render([listSchool('a', '가대', '부분확인', null)], {});
  T.assert(el.querySelector('.badge.level-부분확인'), '부분확인 배지 필요');
});

T.test('전공을 고르면 그 전공 모집인원을 보여준다', function () {
  var el = PM.ui.list.render([listSchool('a', '가대', '확인됨', { '보컬': 12 })],
                             { major: '보컬' });
  T.assert(el.textContent.indexOf('12') >= 0, '모집인원 12 표시');
});

T.test('모집인원이 null이면 미확인으로 표시한다', function () {
  var el = PM.ui.list.render([listSchool('a', '가대', '미확인', null)], { major: '보컬' });
  T.assert(el.textContent.indexOf('미확인') >= 0, '미확인 표시');
});

T.test('결과가 없으면 빈 상태 문구를 보여준다', function () {
  var el = PM.ui.list.render([], {});
  T.assert(el.textContent.indexOf('조건에 맞는 학교가 없습니다') >= 0, '빈 상태 문구');
});

T.test('카드를 누르면 onSelect에 학교 id가 전달된다', function () {
  var got = null;
  var el = PM.ui.list.render([listSchool('a', '가대', '미확인', null)],
                             { onSelect: function (id) { got = id; } });
  el.querySelector('.card').click();
  T.eq(got, 'a');
});

T.test('확인됨이면서 실기고사가 없는 전형은 실기 없음으로 표시한다', function () {
  var s = {
    id: 'a', name: '가대', type: '4년제', region: '서울', deptName: '실용음악과',
    admissionsUrl: 'https://x.ac.kr',
    tracks: [{
      id: 'susi', season: '수시', name: '전형', majors: ['보컬'],
      quota: null, schedule: { practical: [] },
      ratio: null, minCsat: null, practical: null, competition: [],
      verification: { level: '확인됨', checkedAt: '2026-09-10', source: 'x' }
    }],
    prepPoints: []
  };
  var el = PM.ui.list.render([s], {});
  T.assert(el.textContent.indexOf('실기 없음') >= 0, '실기 없음 표시 필요');
  T.assert(el.textContent.indexOf('실기일 미확인') < 0, '미확인 문구가 나오면 안 됨');
});

T.test('실기고사일이 확인되지 않은 학교는 여전히 실기일 미확인으로 표시한다', function () {
  var s = {
    id: 'a', name: '가대', type: '4년제', region: '서울', deptName: '실용음악과',
    admissionsUrl: 'https://x.ac.kr',
    tracks: [{
      id: 'susi', season: '수시', name: '전형', majors: ['보컬'],
      quota: null, schedule: null,
      ratio: null, minCsat: null, practical: null, competition: [],
      verification: { level: '미확인', checkedAt: '2026-09-10', source: null }
    }],
    prepPoints: []
  };
  var el = PM.ui.list.render([s], {});
  T.assert(el.textContent.indexOf('실기일 미확인') >= 0, '실기일 미확인 표시 필요');
});

function twoTrackSchool(datesA, datesB) {
  var s = listSchool('a', '가대', '확인됨', null);
  s.tracks[0].schedule = { practical: datesA };
  s.tracks.push({
    id: 'susi2', season: '수시', name: '수시2차', majors: ['보컬'],
    quota: null, schedule: { practical: datesB },
    ratio: null, minCsat: null, practical: null, competition: [],
    verification: { level: '확인됨', checkedAt: '2026-09-10', source: 'x' }
  });
  return s;
}

T.test('카드: 서로 다른 전형의 단일 실기일 두 개를 가짜 기간(~)으로 붙이지 않는다', function () {
  var el = PM.ui.list.render([twoTrackSchool(['2026-10-17'], ['2026-12-03'])], {});
  T.assert(el.textContent.indexOf('실기 2026-10-17, 2026-12-03') >= 0, '날짜를 콤마로 나열해야 함');
  T.assert(el.textContent.indexOf('2026-10-17 ~ 2026-12-03') < 0, '두 전형 사이를 기간으로 표시하면 안 됨');
});

T.test('카드: 한 전형 안의 시작·끝 두 날짜는 기간(~)으로, 전형 사이는 콤마로 표시한다', function () {
  var el = PM.ui.list.render([twoTrackSchool(['2026-10-15', '2026-10-25'], ['2027-01-27', '2027-02-01'])], {});
  T.assert(el.textContent.indexOf('실기 2026-10-15 ~ 2026-10-25, 2027-01-27 ~ 2027-02-01') >= 0,
    '전형별 기간이 각각 유지되어야 함');
});

T.test('카드: 전형이 달라도 표시 문자열이 같으면 한 번만 보여준다', function () {
  var el = PM.ui.list.render([twoTrackSchool(['2026-10-17'], ['2026-10-17'])], {});
  T.assert(el.textContent.indexOf('실기 2026-10-17') >= 0);
  T.assert(el.textContent.indexOf('2026-10-17, 2026-10-17') < 0, '중복 표시 금지');
});

T.test('진행률 문구는 확인됨 학교 수를 센다', function () {
  var s = [listSchool('a', '가대', '확인됨', { '보컬': 1 }),
           listSchool('b', '나대', '미확인', null)];
  T.eq(PM.ui.progressText(s), '세부 확인 1 / 2개교');
});

T.test('면책 문구를 그린다', function () {
  T.assert(PM.ui.disclaimerBar().textContent.indexOf('입학처 원문을 확인') >= 0);
});

T.test('목록이 계속 추가되는 중임을 알리는 문구를 그린다', function () {
  T.assert(PM.ui.expansionNotice().textContent.indexOf('계속 추가') >= 0);
});

T.test('formatDates: 날짜가 정확히 2개면 시작~끝 기간으로 표시한다', function () {
  T.eq(PM.ui.formatDates(['2026-10-01', '2026-10-11']), '2026-10-01 ~ 2026-10-11');
});

T.test('formatDates: 날짜가 3개 이상이고 서로 연속하지 않으면 콤마로 나열한다', function () {
  T.eq(PM.ui.formatDates(['2026-10-08', '2026-10-15', '2026-12-04']),
    '2026-10-08, 2026-10-15, 2026-12-04');
});

T.test('formatDates: 연속된 날짜는 묶어서 기간으로, 묶음 사이는 콤마로 구분한다', function () {
  T.eq(PM.ui.formatDates([
    '2026-10-12', '2026-10-13', '2026-10-14', '2026-10-15',
    '2026-10-16', '2026-10-17', '2026-10-18',
    '2026-10-24', '2026-10-25'
  ]), '2026-10-12 ~ 2026-10-18, 2026-10-24 ~ 2026-10-25');
});

T.test('formatDates: 날짜가 1개면 그대로 반환한다', function () {
  T.eq(PM.ui.formatDates(['2026-10-09']), '2026-10-09');
});

T.test('formatDates: 빈 배열이나 없으면 null을 반환한다', function () {
  T.eq(PM.ui.formatDates([]), null);
  T.eq(PM.ui.formatDates(null), null);
});

T.test('renderMissing: 정보가 없는 학교를 행으로 그리고 "없다는 뜻이 아님"을 알린다', function () {
  var el = PM.ui.list.renderMissing([
    { id: 'a', name: '가대', type: '4년제', region: '서울', deptName: '실용음악과', tracks: [] },
    { id: 'b', name: '나대', type: '전문대', region: '경기', deptName: '뮤직과', tracks: [] }
  ], { season: '정시' });
  T.eq(el.querySelectorAll('.missing-row').length, 2);
  T.assert(el.textContent.indexOf('정시 정보 없음 (2곳)') >= 0, '제목에 시기와 개수');
  T.assert(el.textContent.indexOf('없다는 뜻이 아니') >= 0, '없다는 뜻이 아니라는 고지');
  T.assert(el.textContent.indexOf('가대') >= 0 && el.textContent.indexOf('나대') >= 0);
});

T.test('renderMissing: 행을 누르면 onSelect에 학교 id가 전달된다', function () {
  var got = null;
  var el = PM.ui.list.renderMissing(
    [{ id: 'a', name: '가대', type: '4년제', region: '서울', deptName: '실용음악과', tracks: [] }],
    { season: '정시', onSelect: function (id) { got = id; } });
  el.querySelector('.missing-row').click();
  T.eq(got, 'a');
});

T.test('seasonNotice: 정시 정보가 있는 학교 수를 실제 수치로 알린다', function () {
  var withJeongsi = { id: 'a', tracks: [{ season: '수시' }, { season: '정시' }] };
  var onlySusi = { id: 'b', tracks: [{ season: '수시' }] };
  var el = PM.ui.seasonNotice([withJeongsi, onlySusi, onlySusi], '정시');
  T.assert(el.textContent.indexOf('3곳 중 1곳') >= 0, '실제 수치(3곳 중 1곳)가 보여야 함');
  T.assert(el.textContent.indexOf('없다는 뜻이 아니') >= 0, '정시 화면에서는 오해 방지 문구');
});

function upSchool(id, name, practical) {
  return { id: id, name: name, tracks: [{ id: 't', name: '실기우수자', schedule: { practical: practical } }] };
}

T.test('upcomingStrip: 14일 이내 실기만 날짜순으로, 지난 날짜와 먼 날짜는 뺀다', function () {
  var schools = [
    upSchool('a', '가대', ['2026-11-03']),
    upSchool('b', '나대', ['2026-10-30']),
    upSchool('c', '다대', ['2026-10-20']),
    upSchool('d', '라대', ['2026-12-20'])
  ];
  var el = PM.ui.upcomingStrip(schools, { today: '2026-10-30' });
  var rows = el.querySelectorAll('.upcoming-row');
  T.eq(rows.length, 2);
  T.assert(rows[0].textContent.indexOf('나대') >= 0 && rows[0].textContent.indexOf('오늘') >= 0);
  T.assert(rows[1].textContent.indexOf('D-4') >= 0);
});

T.test('upcomingStrip: 해당하는 실기가 없으면 null', function () {
  T.eq(PM.ui.upcomingStrip([upSchool('a', '가대', ['2027-01-20']), upSchool('b', '나대', [])], { today: '2026-10-30' }), null);
});

T.test('upcomingStrip: 두 날짜만 있는 배열은 기간으로 보고, 기간 중이면 오늘로 센다', function () {
  var el = PM.ui.upcomingStrip([upSchool('a', '가대', ['2026-10-26', '2026-10-31'])], { today: '2026-10-30' });
  var rows = el.querySelectorAll('.upcoming-row');
  T.eq(rows.length, 1);
  T.assert(rows[0].textContent.indexOf('오늘') >= 0);
});

T.test('upcomingStrip: 줄을 누르면 세부 정보가 열리고, 값이 없는 항목은 미확인으로 적는다', function () {
  var el = PM.ui.upcomingStrip([upSchool('a', '가대', ['2026-11-01'])], { today: '2026-10-30' });
  var row = el.querySelector('.upcoming-row');
  var detail = el.querySelector('.upcoming-detail');
  T.assert(detail.hidden, '처음엔 접혀 있어야 함');
  row.click();
  T.assert(!detail.hidden, '누르면 펼쳐져야 함');
  T.assert(detail.textContent.indexOf('수능최저') >= 0 && detail.textContent.indexOf('미확인') >= 0);
  T.assert(detail.textContent.indexOf('0곡') < 0, '없는 값을 지어내지 않음');
});

T.test('upcomingStrip: 실제 값이 있으면 실기 방식·반영비율·수능최저·발표일을 보여준다', function () {
  var s = upSchool('a', '가대', ['2026-11-01']);
  s.tracks[0].practical = { songCount: 1, songType: '자유곡', durationMin: 3, accompaniment: 'MR 가능' };
  s.tracks[0].ratio = { 실기: 80, 학생부: 20 };
  s.tracks[0].minCsat = null;
  s.tracks[0].schedule.announce = '2026-11-27';
  s.tracks[0].verification = { level: '확인됨' };
  var el = PM.ui.upcomingStrip([s], { today: '2026-10-30' });
  var txt = el.textContent;
  T.assert(txt.indexOf('1곡 · 자유곡 · 3분 이내 · MR 가능') >= 0);
  T.assert(txt.indexOf('실기 80% · 학생부 20%') >= 0);
  T.assert(txt.indexOf('수능최저없음') >= 0);
  T.assert(txt.indexOf('합격자 발표 2026-11-27') >= 0);
  T.assert(el.querySelector('.badge.level-확인됨'));
});

T.test('upcomingStrip: 기간형 실기는 실기 기간 문구를 보여준다', function () {
  var el = PM.ui.upcomingStrip([upSchool('a', '가대', ['2026-10-26', '2026-10-31'])], { today: '2026-10-30' });
  T.assert(el.textContent.indexOf('실기 기간 10/26~10/31') >= 0);
});

T.test('upcomingStrip: 세부 버튼은 onSelect에 학교 id를 전달한다', function () {
  var got = null;
  var el = PM.ui.upcomingStrip([upSchool('a', '가대', ['2026-11-01'])], { today: '2026-10-30', onSelect: function (id) { got = id; } });
  el.querySelector('.upcoming-go').click();
  T.eq(got, 'a');
});

T.test('upcomingStrip: 기간 칩으로 범위를 바꾸고, 더 보기로 전부 펼친다', function () {
  var schools = [];
  for (var i = 0; i < 8; i++) schools.push(upSchool('s' + i, '학교' + i, ['2026-11-0' + (i % 9 + 1)]));
  schools.push(upSchool('far', '먼학교', ['2026-11-20']));
  var el = PM.ui.upcomingStrip(schools, { today: '2026-10-30', max: 3 });
  T.eq(el.querySelectorAll('.upcoming-row').length, 3);
  el.querySelector('.upcoming-more').click();
  T.eq(el.querySelectorAll('.upcoming-row').length, 8);          // 14일 이내 8건(11/20은 21일 뒤)
  el.querySelector('.upcoming-chip[data-days="30"]').click();
  T.eq(el.querySelectorAll('.upcoming-row').length, 3);          // 칩 변경 시 접힘으로 초기화
  el.querySelector('.upcoming-more').click();
  T.eq(el.querySelectorAll('.upcoming-row').length, 9);          // 30일이면 먼학교 포함
  el.querySelector('.upcoming-chip[data-days="7"]').click();
  T.assert(el.querySelectorAll('.upcoming-row').length <= 8);
});
