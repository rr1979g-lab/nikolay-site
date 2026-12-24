(function () {
  'use strict';
  var KEY = 'magazin-calc-v1';
  var state = {};
  try { state = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { state = {}; }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} }

  var nf = new Intl.NumberFormat('ru-RU', { maximumFractionDigits: 0 });
  var nf1 = new Intl.NumberFormat('ru-RU', { maximumFractionDigits: 1 });
  function rub(x) { return isFinite(x) ? nf.format(Math.round(x)) + ' ₽' : '—'; }
  function pct(x) { return isFinite(x) ? nf1.format(x) + '%' : '—'; }
  function num(id) { var v = parseFloat(String(document.getElementById(id).value).replace(',', '.')); return isFinite(v) ? v : 0; }
  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function kpi(label, value, cls) { return '<div class="kpi ' + (cls || '') + '"><b>' + value + '</b><span>' + label + '</span></div>'; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  // tabs
  var tabs = document.querySelectorAll('nav.tabs button');
  function showTab(name) {
    tabs.forEach(function (b) { b.classList.toggle('on', b.dataset.tab === name); });
    document.querySelectorAll('section.tool').forEach(function (s) { s.classList.toggle('on', s.id === name); });
    state.tab = name; save();
  }
  tabs.forEach(function (b) { b.addEventListener('click', function () { showTab(b.dataset.tab); }); });

  // persist simple inputs
  var simple = ['t-checks', 't-total', 'p-rev', 'p-margin', 'p-loss', 'p-fot', 'p-rent', 'p-util', 'p-other', 'l-loss', 'l-sales', 'l-rent', 'l-margin'];
  state.inputs = state.inputs || {};
  simple.forEach(function (id) {
    var i = document.getElementById(id);
    if (state.inputs[id] != null) i.value = state.inputs[id];
    i.addEventListener('input', function () { state.inputs[id] = i.value; save(); recalc(); });
  });

  // ---------- 1. Target ----------
  var houses = state.houses || [
    { n: 'Дом А', f: 80, d: 90, w: 5, s: 8 },
    { n: 'Дом Б', f: 160, d: 90, w: 5, s: 7 },
    { n: 'Дом В', f: 80, d: 90, w: 5, s: 0 },
    { n: 'Дом Г', f: 120, d: 90, w: 5, s: 4 }
  ];
  var tbody = document.querySelector('#t-table tbody');
  function renderHouses() {
    tbody.innerHTML = '';
    houses.forEach(function (h, idx) {
      var tr = el('tr', 'house');
      tr.innerHTML =
        '<td><input type="text" data-k="n" value="' + esc(h.n) + '" style="width:100%;min-width:90px;padding:8px;border:1px solid #C9D4F2;border-radius:8px;font:inherit;font-size:15px"></td>' +
        '<td><input type="number" data-k="f" value="' + h.f + '" min="0"></td>' +
        '<td><input type="number" data-k="d" value="' + h.d + '" min="0" max="100"></td>' +
        '<td><input type="number" data-k="w" value="' + h.w + '" min="0" step="0.5"></td>' +
        '<td><input type="number" data-k="s" value="' + h.s + '" min="0"></td>' +
        '<td data-o="pot"></td><td data-o="fact"></td><td data-o="pen"></td>' +
        '<td><button class="x" title="Удалить" aria-label="Удалить дом">×</button></td>';
      tr.querySelectorAll('input').forEach(function (inp) {
        inp.addEventListener('input', function () {
          var k = inp.dataset.k;
          h[k] = k === 'n' ? inp.value : (parseFloat(inp.value.replace(',', '.')) || 0);
          state.houses = houses; save(); recalc();
        });
      });
      tr.querySelector('.x').addEventListener('click', function () { houses.splice(idx, 1); state.houses = houses; save(); renderHouses(); recalc(); });
      tbody.appendChild(tr);
    });
  }
  document.getElementById('t-add').addEventListener('click', function () {
    houses.push({ n: 'Дом ' + (houses.length + 1), f: 80, d: 90, w: 5, s: 0 });
    state.houses = houses; save(); renderHouses(); recalc();
  });

  function calcTarget() {
    var checks = num('t-checks'), total = Math.max(1, num('t-total'));
    var sumPot = 0, sumFact = 0, best = null, targets = [];
    tbody.querySelectorAll('tr').forEach(function (tr, i) {
      var h = houses[i];
      var pot = h.f * (h.d / 100) * h.w / 7;
      var fact = (h.s / total) * checks;
      var pen = pot > 0 ? fact / pot * 100 : NaN;
      sumPot += pot; sumFact += fact;
      tr.querySelector('[data-o=pot]').textContent = nf.format(Math.round(pot));
      tr.querySelector('[data-o=fact]').textContent = nf.format(Math.round(fact));
      var cls = !isFinite(pen) ? '' : pen >= 70 ? 't-good' : pen >= 40 ? 't-mid' : 't-bad';
      tr.querySelector('[data-o=pen]').innerHTML = isFinite(pen) ? '<span class="tag ' + cls + '">' + nf.format(Math.round(pen)) + '%</span>' : '—';
      if (isFinite(pen) && pen < 60) {
        targets.push(h.n);
        if (!best || pot > best.pot) best = { n: h.n, pot: pot, gain: Math.max(0, pot * 0.6 - fact) };
      }
    });
    var pen = sumPot > 0 ? sumFact / sumPot * 100 : NaN;
    var html = kpi('потенциал района, посещений в день', nf.format(Math.round(sumPot))) +
      kpi('факт по этим домам, посещений в день', nf.format(Math.round(sumFact))) +
      kpi('общее проникновение', pct(pen), pen >= 70 ? 'good' : pen >= 40 ? 'warn' : 'bad') +
      kpi('недобор, посещений в день', nf.format(Math.max(0, Math.round(sumPot - sumFact))));
    if (targets.length) html += kpi('мишени: проникновение ниже 60%', esc(targets.join(', ')), 'warn');
    if (best) html += kpi('начать с «' + esc(best.n) + '» — самый большой потенциал; при проникновении 60% плюс посещений в день', '+' + nf.format(Math.round(best.gain)), 'good');
    document.getElementById('t-res').innerHTML = html;
  }

  // ---------- 2. Profit ----------
  function profitBase() {
    var rev = num('p-rev'), m = num('p-margin') / 100, l = num('p-loss') / 100;
    var fixed = num('p-fot') + num('p-rent') + num('p-util') + num('p-other');
    var gross = rev * m, losses = rev * l, op = gross - losses - fixed;
    var cm = m - l, be = cm > 0 ? fixed / cm : NaN;
    return { rev: rev, m: m, l: l, fixed: fixed, gross: gross, losses: losses, op: op, cm: cm, be: be, rent: num('p-rent') };
  }
  function calcProfit() {
    var b = profitBase();
    var safety = b.rev > 0 && isFinite(b.be) ? (b.rev - b.be) / b.rev * 100 : NaN;
    document.getElementById('p-res').innerHTML =
      kpi('валовая прибыль', rub(b.gross)) +
      kpi('потери', rub(b.losses)) +
      kpi('постоянные расходы', rub(b.fixed)) +
      kpi('операционная прибыль (' + pct(b.rev ? b.op / b.rev * 100 : NaN) + ' от выручки)', rub(b.op), b.op >= 0 ? 'good' : 'bad') +
      kpi('точка безубыточности в месяц', rub(b.be)) +
      kpi('точка безубыточности в день', rub(b.be / 30)) +
      kpi('запас прочности', pct(safety), safety >= 15 ? 'good' : safety >= 0 ? 'warn' : 'bad');
  }

  // ---------- 3. Levers ----------
  function calcLevers() {
    var b = profitBase();
    var rows = [
      ['Снизить потери на ' + nf1.format(num('l-loss')) + ' п.п.', b.rev * num('l-loss') / 100],
      ['Увеличить продажи на ' + nf1.format(num('l-sales')) + '%', b.rev * num('l-sales') / 100 * b.cm],
      ['Снизить аренду на ' + nf1.format(num('l-rent')) + '%', b.rent * num('l-rent') / 100],
      ['Поднять маржу на ' + nf1.format(num('l-margin')) + ' п.п.', b.rev * num('l-margin') / 100]
    ];
    var max = Math.max.apply(null, rows.map(function (r) { return r[1]; }));
    document.querySelector('#l-table tbody').innerHTML = rows.map(function (r) {
      var growth = b.op > 0 ? r[1] / b.op * 100 : NaN;
      return '<tr><td>' + r[0] + (r[1] === max && max > 0 ? ' <span class="tag t-good">сильнее всего</span>' : '') + '</td><td>' + rub(r[1]) + '</td><td>' + (isFinite(growth) ? '+' + pct(growth) : '—') + '</td></tr>';
    }).join('');
  }

  // ---------- 4. Audit ----------
  var SIGNS = [
    ['Ассортимент', ['Базовая матрица выполнена', 'Есть товары под район и местные поставщики', 'Есть ходовые позиции конкурента', 'Свежее и готовая еда в наличии', 'Нет лишних дублей на полке']],
    ['Наличие', ['К открытию нет пустых позиций в базовых группах', 'В час пик полки заполнены', 'Нет товара на складе при пустой полке', 'Нет виртуальных остатков в топ-50', 'Акционного товара достаточно']],
    ['Удобство', ['Проходы свободны, тележки разъезжаются', 'Свет везде исправен', 'Корзины и тележки есть у входа', 'Выкладка по планограмме, навигация понятна', 'Холодильники исправны, двери чистые']],
    ['Обслуживание', ['В очереди не больше трёх человек', 'Сотрудники здороваются и помогают найти товар', 'Форма чистая', 'Полы и вход чистые, нет посторонних запахов', 'Нет просрочки и испорченных фруктов']],
    ['Цена', ['Ценники на всех товарах', 'Цена на полке совпадает с кассой', 'Цены на 10 базовых товаров не выше конкурента', 'Акции заметны с входа', 'Есть недорогие варианты в основных группах']]
  ];
  var ADVICE = ['ревизия ассортимента (глава 3)', 'пересчёты и подготовка полок к утру (главы 8 и 9)', 'зонирование и выкладка (глава 4)', 'график кассиров и стандарты (главы 8 и 11)', 'мониторинг цен конкурента (глава 6)'];
  state.audit = state.audit || {};
  var list = document.getElementById('a-list');
  SIGNS.forEach(function (sg, si) {
    list.appendChild(el('h3', null, (si + 1) + '. ' + sg[0] + ' <span id="a-s' + si + '" style="font-weight:400;color:#5B6770"></span>'));
    sg[1].forEach(function (c, ci) {
      var key = si + '-' + ci;
      var row = el('div', 'crit');
      row.innerHTML = '<span>' + c + '</span><span class="seg">' + [0, 2, 4].map(function (v) { return '<button data-v="' + v + '">' + v + '</button>'; }).join('') + '</span>';
      row.querySelectorAll('button').forEach(function (b) {
        if (state.audit[key] != null && +b.dataset.v === state.audit[key]) b.classList.add('on');
        b.addEventListener('click', function () {
          state.audit[key] = +b.dataset.v; save();
          row.querySelectorAll('button').forEach(function (x) { x.classList.toggle('on', x === b); });
          calcAudit();
        });
      });
      list.appendChild(row);
    });
  });
  document.getElementById('a-reset').addEventListener('click', function () {
    state.audit = {}; save();
    list.querySelectorAll('.seg button').forEach(function (b) { b.classList.remove('on'); });
    calcAudit();
  });
  function calcAudit() {
    var total = 0, answered = 0, weak = [];
    SIGNS.forEach(function (sg, si) {
      var s = 0;
      sg[1].forEach(function (c, ci) { var v = state.audit[si + '-' + ci]; if (v != null) { s += v; answered++; } });
      total += s;
      document.getElementById('a-s' + si).textContent = '— ' + s + ' из 20';
      if (s < 12) weak.push(si);
    });
    var level, cls;
    if (answered < 25) { level = 'заполнено ' + answered + ' из 25 критериев'; cls = ''; }
    else if (total >= 90) { level = 'привлекательный — можно работать над дружелюбием'; cls = 'good'; }
    else if (total >= 75) { level = 'привлекательный со слабыми местами'; cls = 'warn'; }
    else { level = 'пока обычный магазин'; cls = 'bad'; }
    var html = kpi('итог аудита', total + ' из 100', cls) + kpi('уровень', level, cls);
    if (answered === 25 && weak.length) {
      html += '<div class="kpi bad" style="grid-column:1/-1"><b style="font-size:17px">Приоритет на месяц</b><span>' +
        weak.map(function (i) { return SIGNS[i][0] + ' — ' + ADVICE[i]; }).join('; ') + '</span></div>';
    }
    html += '<div style="grid-column:1/-1"><div class="bar"><i style="width:' + total + '%"></i></div></div>';
    document.getElementById('a-res').innerHTML = html;
  }

  function recalc() { calcTarget(); calcProfit(); calcLevers(); }
  renderHouses();
  recalc();
  calcAudit();
  var hash = (location.hash || '').replace('#', '');
  if (['target', 'profit', 'levers', 'audit'].indexOf(hash) >= 0) showTab(hash);
  else if (state.tab) showTab(state.tab);
})();
