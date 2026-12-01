"use strict";
const WORKOUTS = {
    "push": [{
        "id": "pushup",
        "name": "Flexão tradicional",
        "sets": 3,
        "loadLabel": "peso corporal",
        "repsLabel": "12–15",
        "durationSeconds": null,
        "mode": "repetitions",
        "cue": "Mãos firmes, corpo alinhado.",
        "assetKey": "exercise.pushup",
        "repStatus": "proposta inicial ajustável"
    },
    {
        "id": "press",
        "name": "Desenvolvimento com halteres",
        "sets": 3,
        "loadLabel": "2 × 5 kg",
        "repsLabel": "12–15",
        "durationSeconds": null,
        "mode": "repetitions",
        "cue": "Em pé; não arquear a lombar.",
        "assetKey": "exercise.press",
        "repStatus": "proposta inicial ajustável"
    },
    {
        "id": "triceps",
        "name": "Tríceps francês com halter",
        "sets": 3,
        "loadLabel": "5 kg",
        "repsLabel": "12–15",
        "durationSeconds": null,
        "mode": "repetitions",
        "cue": "Em pé, cotovelo estável.",
        "assetKey": "exercise.triceps",
        "repStatus": "proposta inicial ajustável"
    },
    {
        "id": "raises",
        "name": "Elevação lateral + frontal",
        "sets": 3,
        "loadLabel": "2 × 5 kg",
        "repsLabel": "12–15",
        "durationSeconds": null,
        "mode": "repetitions",
        "cue": "Movimentos controlados; diminuir carga se necessário.",
        "assetKey": "exercise.raises",
        "repStatus": "proposta inicial ajustável"
    },
    {
        "id": "kickback",
        "name": "Tríceps coice",
        "sets": 3,
        "loadLabel": "5 kg",
        "repsLabel": "12–15",
        "durationSeconds": null,
        "mode": "repetitions",
        "cue": "Sem banco; cotovelo fixo.",
        "assetKey": "exercise.kickback",
        "repStatus": "proposta inicial ajustável"
    },
    {
        "id": "diamond",
        "name": "Flexão diamante",
        "sets": 3,
        "loadLabel": "peso corporal",
        "repsLabel": "12–15",
        "durationSeconds": null,
        "mode": "repetitions",
        "cue": "Ajustar amplitude e posição das mãos ao conforto.",
        "assetKey": "exercise.diamond",
        "repStatus": "proposta inicial ajustável"
    }],
    "pull": [{
        "id": "row",
        "name": "Remada curvada com barra",
        "sets": 3,
        "loadLabel": "18 kg",
        "repsLabel": "12–15",
        "durationSeconds": null,
        "mode": "repetitions",
        "cue": "Coluna neutra; puxar em direção ao abdômen.",
        "assetKey": "exercise.row",
        "repStatus": "referência anterior"
    },
    {
        "id": "single-row",
        "name": "Remada unilateral com halter",
        "sets": 3,
        "loadLabel": "5 kg",
        "repsLabel": "12–15 por lado",
        "durationSeconds": null,
        "mode": "repetitions",
        "cue": "Sem banco; apoiar a mão na coxa, se estável.",
        "assetKey": "exercise.single-row",
        "repStatus": "referência anterior"
    },
    {
        "id": "pullover",
        "name": "Pullover no chão",
        "sets": 3,
        "loadLabel": "5 kg",
        "repsLabel": "12–15",
        "durationSeconds": null,
        "mode": "repetitions",
        "cue": "Deitado no chão; amplitude confortável.",
        "assetKey": "exercise.pullover",
        "repStatus": "referência anterior"
    },
    {
        "id": "shrug",
        "name": "Encolhimento com barra",
        "sets": 3,
        "loadLabel": "18 kg",
        "repsLabel": "12–15",
        "durationSeconds": null,
        "mode": "repetitions",
        "cue": "Elevar os ombros sem girar.",
        "assetKey": "exercise.shrug",
        "repStatus": "referência anterior"
    },
    {
        "id": "curl",
        "name": "Rosca direta com barra",
        "sets": 3,
        "loadLabel": "18 kg",
        "repsLabel": "12–15",
        "durationSeconds": null,
        "mode": "repetitions",
        "cue": "Cotovelo fixo; sem balanço.",
        "assetKey": "exercise.curl",
        "repStatus": "referência anterior"
    },
    {
        "id": "altcurl",
        "name": "Rosca alternada com halteres",
        "sets": 3,
        "loadLabel": "2 × 5 kg",
        "repsLabel": "12–15 por lado",
        "durationSeconds": null,
        "mode": "repetitions",
        "cue": "Alternar braços sem impulso.",
        "assetKey": "exercise.altcurl",
        "repStatus": "referência anterior"
    },
    {
        "id": "reverse",
        "name": "Rosca inversa",
        "sets": 3,
        "loadLabel": "18 kg",
        "repsLabel": "12–15",
        "durationSeconds": null,
        "mode": "repetitions",
        "cue": "Pegada pronada; punhos neutros.",
        "assetKey": "exercise.reverse",
        "repStatus": "referência anterior"
    }],
    "legs": [{
        "id": "squat",
        "name": "Agachamento",
        "sets": 3,
        "loadLabel": "peso corporal",
        "repsLabel": "12–15",
        "durationSeconds": null,
        "mode": "repetitions",
        "cue": "Pés firmes; amplitude confortável.",
        "assetKey": "exercise.squat",
        "repStatus": "proposta inicial ajustável"
    },
    {
        "id": "lunge",
        "name": "Afundo",
        "sets": 3,
        "loadLabel": "peso corporal",
        "repsLabel": "12–15 por lado",
        "durationSeconds": null,
        "mode": "repetitions",
        "cue": "Equilíbrio e alinhamento do joelho; sem carga inicialmente.",
        "assetKey": "exercise.lunge",
        "repStatus": "proposta inicial ajustável"
    },
    {
        "id": "calf",
        "name": "Elevação de panturrilhas",
        "sets": 3,
        "loadLabel": "peso corporal",
        "repsLabel": "15–20",
        "durationSeconds": null,
        "mode": "repetitions",
        "cue": "Elevar e baixar calcanhares com controle.",
        "assetKey": "exercise.calf",
        "repStatus": "proposta inicial ajustável"
    }],
    "core": [{
        "id": "russian",
        "name": "Abdominal russo",
        "sets": 3,
        "loadLabel": "peso corporal",
        "repsLabel": "20",
        "durationSeconds": null,
        "mode": "repetitions",
        "cue": "Girar o tronco com controle.",
        "assetKey": "exercise.russian",
        "repStatus": "referência anterior"
    },
    {
        "id": "crunch",
        "name": "Abdominal supra",
        "sets": 3,
        "loadLabel": "peso corporal",
        "repsLabel": "15–20",
        "durationSeconds": null,
        "mode": "repetitions",
        "cue": "Não puxar o pescoço.",
        "assetKey": "exercise.crunch",
        "repStatus": "referência anterior"
    },
    {
        "id": "plank",
        "name": "Prancha",
        "sets": 3,
        "loadLabel": "peso corporal",
        "repsLabel": "45 s",
        "durationSeconds": 45,
        "mode": "timed",
        "cue": "Corpo alinhado; interromper se houver dor.",
        "assetKey": "exercise.plank",
        "repStatus": "referência anterior"
    }]
};
// BEGIN PHOTO CATALOG
const PHOTOS = {
    "cover.push": [
        "img/push/capa-push-01.jpg",
        "img/push/capa-push-02.jpg"
    ],
    "cover.pull": [
        "img/pull/capa-pull-01.jpg",
        "img/pull/capa-pull-02.jpg"
    ],
    "cover.legs": [
        "img/legs/agachamento-01.jpg",
        "img/legs/agachamento-02.jpg"
    ],
    "cover.core": [
        "img/core/capa-abdomen-01.jpg",
        "img/core/capa-abdomen-02.jpg"
    ],
    "cover.bike": [
        "img/cardio/bicicleta-01.jpg",
        "img/cardio/bicicleta-02.jpg",
        "img/cardio/bicicleta-03.jpg",
        "img/cardio/bicicleta-04.jpg",
        "img/cardio/bicicleta-05.jpg"
    ],
    "exercise.pushup": [
        "img/push/flexao-tradicional-01.jpg",
        "img/push/flexao-tradicional-02.jpg"
    ],
    "exercise.press": [
        "img/push/desenvolvimento-halteres-01.jpg",
        "img/push/desenvolvimento-halteres-02.jpg"
    ],
    "exercise.triceps": [
        "img/push/triceps-frances-02.jpg",
        "img/push/triceps-frances-03.jpg"
    ],
    "exercise.raises": [
        "img/push/elevacao-lateral-frontal-02.jpg",
        "img/push/elevacao-lateral-frontal-03.jpg",
        "img/push/elevacao-lateral-frontal-04.jpg",
        "img/push/elevacao-lateral-frontal-05.jpg"
    ],
    "exercise.kickback": [
        "img/push/triceps-coice-01.jpg",
        "img/push/triceps-coice-02.jpg"
    ],
    "exercise.diamond": [
        "img/push/flexao-diamante-01.jpg",
        "img/push/flexao-diamante-02.jpg"
    ],
    "exercise.row": [
        "img/pull/costas-barra-02.jpg",
        "img/pull/costas-barra-03.jpg"
    ],
    "exercise.shrug": [
        "img/pull/encolhimento-barra-01.jpg",
        "img/pull/encolhimento-barra-02.jpg"
    ],
    "exercise.curl": [
        "img/pull/rosca-direta-barra-01.jpg",
        "img/pull/rosca-direta-barra-02.jpg"
    ],
    "exercise.altcurl": [
        "img/pull/rosca-alternada-02.jpg",
        "img/pull/rosca-alternada-03.jpg"
    ],
    "exercise.reverse": [
        "img/pull/rosca-inversa-01.jpg",
        "img/pull/rosca-inversa-02.jpg"
    ],
    "exercise.squat": [
        "img/legs/agachamento-01.jpg",
        "img/legs/agachamento-02.jpg"
    ],
    "exercise.lunge": [
        "img/legs/afundo-01.jpg",
        "img/legs/afundo-02.jpg"
    ],
    "exercise.calf": [
        "img/legs/panturrilha-01.jpg",
        "img/legs/panturrilha-02.jpg"
    ],
    "exercise.russian": [
        "img/core/abdominal-russo-01.jpg",
        "img/core/abdominal-russo-02.jpg"
    ],
    "exercise.crunch": [
        "img/core/abdominal-supra-02.jpg",
        "img/core/abdominal-supra-03.jpg"
    ],
    "exercise.plank": [
        "img/core/prancha-01.jpg",
        "img/core/prancha-02.jpg"
    ],
    "cover.done": [
        "img/conclusao/treino-concluido-01.jpg",
        "img/conclusao/treino-concluido-02.jpg"
    ],
    "cover.recovery": [
        "img/recovery/descanso-01.jpg",
        "img/recovery/descanso-02.jpg"
    ],
    "exercise.single-row": [
        "img/pull/remada-unilateral-01.webp"
    ],
    "exercise.pullover": [
        "img/pull/pullover-solo-01.jpg",
        "img/pull/pullover-solo-02.jpg"
    ]
};
// END PHOTO CATALOG
const $ = s => document.querySelector(s), app = $('#app'), screen = $('#screen'), overlay = $('#overlay');
const ICONS = {
    arrow: '<path d="M19 12H5m7-7-7 7 7 7"/>',
    next: '<path d="m9 18 6-6-6-6"/>',
    arrows: '<path d="m5 6 6 6-6 6m7-12 6 6-6 6"/>',
    up: '<path d="M7 17 17 7M7 7h10v10"/>',
    play: '<path d="m8 5 12 7-12 7z" fill="currentColor" stroke="none"/>',
    pause: '<path d="M9 5v14M15 5v14" stroke-width="3"/>',
    check: '<path d="m5 12 4 4L19 6"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>',
    more: '<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="m10 3 4 0 1 3 3 1 3 3-1 3 1 3-3 2-3-1-1 4h-4l-1-4-3 1-3-2 1-3-1-3 3-3 3-1z"/>',
    dumbbell: '<path d="m6 6 12 12M3 9l6-6m6 18 6-6M2 6l4-4m12 20 4-4"/>',
    bike: '<circle cx="5.5" cy="17.5" r="4"/><circle cx="18.5" cy="17.5" r="4"/><path d="m5.5 17.5 5-9 5 9h-10m5-9h5l3 9M14 5h3l1 3M8 8h5"/>',
    flame: '<path d="M12 22c-5 0-8-3-8-7 0-4 3-7 5-9 0 3 1 4 2 4 1-4 3-6 4-8 0 5 5 8 5 13 0 4-3 7-8 7z"/>',
    timer: '<circle cx="12" cy="14" r="8"/><path d="M12 10v4l3 2M9 2h6m4 4 2-2"/>',
    minus: '<path d="M5 12h14"/>',
    plus: '<path d="M5 12h14m-7-7v14"/>',
    house: '<path d="m3 11 9-8 9 8v10h-6v-7H9v7H3z"/>',
    repeat: '<path d="M4 7h15l-3-3m4 13H5l3 3M20 7v4M4 17v-4"/>',
    weight: '<path d="M5 8h14l3 13H2z"/><circle cx="12" cy="5" r="3"/>',
    lock: '<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
    image: '<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8" cy="8" r="1.5"/><path d="m3 17 6-6 4 4 3-3 5 5"/>'
};
function icon(n, small = false) {
    return `<svg class="icon${small ? ' small' : ''}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n] || ICONS.dumbbell}</svg>`
}
function esc(v) {
    return String(v ?? '').replace(/[&<>"']/g, c => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
    }[c]))
}
const META = {
    push: {
        title: 'Push day.',
        muscles: 'Peito, ombros e tríceps',
        label: 'PUSH DAY',
        icon: 'dumbbell'
    },
    pull: {
        title: 'Pull day.',
        muscles: 'Costas, bíceps e trapézio',
        label: 'PULL DAY',
        icon: 'dumbbell'
    },
    legs: {
        title: 'Leg day.',
        muscles: 'Pernas e panturrilhas',
        label: 'LEG DAY',
        icon: 'dumbbell'
    },
    core: {
        title: 'Core day.',
        muscles: 'Abdômen, força e estabilidade',
        label: 'CORE DAY',
        icon: 'flame'
    },
    recovery: {
        title: 'Recovery day.',
        muscles: 'Recupere-se no seu ritmo.',
        label: 'RECOVERY',
        icon: 'flame'
    },
    bike: {
        title: 'Bicicleta',
        icon: 'bike'
    }
};
const DAYS = ['Segunda',
    'Terça',
    'Quarta',
    'Quinta',
    'Sexta',
    'Sábado',
    'Domingo'], SHORT = ['Seg',
        'Ter',
        'Qua',
        'Qui',
        'Sex',
        'Sáb',
        'Dom'], GROUPS = ['push',
            'pull',
            'legs',
            'push',
            'pull',
            'legs',
            'recovery'];
const DEFAULT = {
    name: '',
    rest: 90,
    plank: 45,
    cardio: 40,
    autoRest: true,
    appearance: 'dark',
    equipment: {
        bar: true,
        dumbbells: true,
        bike: true,
        bands: false,
        bench: false
    }
};
function readPrefs() {
    try {
        let p = JSON.parse(localStorage.getItem('form.preferences.v1') || '{}') || {};
        return {
            name: typeof p.name === 'string' ? p.name.slice(0, 60) : '',
            rest: [60,
                90,
                120].includes(p.rest) ? p.rest : 90,
            plank: Number.isInteger(p.plank) && p.plank >= 15 && p.plank <= 180 ? p.plank : 45,
            cardio: Number.isInteger(p.cardio) && p.cardio >= 1 && p.cardio <= 120 ? p.cardio : 40,
            autoRest: typeof p.autoRest === 'boolean' ? p.autoRest : true,
            appearance: p.appearance === 'default' ? 'default' : 'dark',
            equipment: Object.fromEntries(Object.entries(DEFAULT.equipment).map(([k,
                v]) => [k,
                    typeof p.equipment?.[k] === 'boolean' ? p.equipment[k] : v]))
        }
    } catch {
        return structuredClone(DEFAULT)
    }
}
let prefs = readPrefs(), selected = weekday(), view = 'splash', session = null, timer = null, modal = null, bikeSeconds = prefs.cardio * 60, lastFocus = null, doneDays = new Set(), photoDate = ordinal(), homeDate = dateKey(), settingsEnabled = true;
function weekday(d = new Date()) {
    return (d.getDay() + 6) % 7
}
function ordinal(d = new Date()) {
    return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000)
}
function dateKey(d = new Date()) {
    return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`
}
function weekDate(i) {
    let d = new Date();
    d.setDate(d.getDate() - weekday(d) + i);
    return d
}
function coreDay(i) {
    return [0,
        2,
        4].includes(i)
}
function photoIndex(key, n, day = photoDate) {
    let h = 0;
    for (const c of key) h = (h * 31 + c.charCodeAt(0)) | 0;
    return ((day + h) % n + n) % n
}
function photoPath(key) {
    const a = PHOTOS[key] || [];
    return a.length ? a[photoIndex(key, a.length, session?.photoDay ?? photoDate)] : ''
}
function photo(key, label, cls = '') {
    let src = photoPath(key);
    return `<div class="photo ${cls}${src ? ' has-photo' : ''}"><div class="fallback">${icon(key === 'cover.bike' ? 'bike' : 'image')}<small>${esc(label)}${src ? '' : ' · foto pendente'}</small></div>${src ? `<img src="${esc(src)}" alt="${esc(label)}" decoding="async">` : ''}</div>`
}
function brand() {
    return `<div class="brand"><div class="brand-symbol"><svg viewBox="0 0 180 160" aria-hidden="true"><path fill="currentColor" d="M48 24H168L145 54H87L73 73H130L108 102H51L29 132H0Z M134 108H168L145 138H112Z"/></svg></div><div><strong>form.</strong><small>PERSONAL WORKOUT</small></div></div>`
}
function btn(action, label, i, extra = '') {
    return `<button type="button" class="round ${extra}" data-action="${action}" aria-label="${esc(label)}" title="${esc(label)}">${icon(i)}</button>`
}
function nav(label, sub = '', back = 'back', menu = '') {
    return `<header class="row between">${btn(back, 'Voltar', 'arrow')}<div class="nav-title grow"><span class="eyebrow">${esc(label)}</span>${sub ? `<strong>${esc(sub)}</strong>` : ''}</div>${menu ? btn(menu, 'Opções', 'more') : '<span style="width:44px"></span>'}</header>`
}
function slide(label, action, dark = false, disabled = false, i = 'play') {
    return `<div class="cta-wrap"><button type="button" class="slide${dark ? ' dark' : ''}" data-slide="${action}" ${disabled ? 'disabled' : ''} aria-label="${esc(label)} — deslize ou toque"><span class="thumb">${icon(i)}</span><span class="label">${esc(label)}</span><span class="arrows">${icon('arrows')}</span></button></div>`
}
function primary(label, action, i = 'next', dark = false) {
    return `<button type="button" class="primary${dark ? ' dark' : ''}" data-action="${action}">${icon(i)}${esc(label)}</button>`
}
function render(name, html, light = false) {
    view = name;
    let useLightTheme = light && prefs.appearance === 'default';
    app.dataset.theme = useLightTheme ? 'light' : 'dark';
    document.querySelector('meta[name=theme-color]').content = useLightTheme ? '#F1EDE9' : '#17191D';
    screen.className = 'screen ' + name;
    screen.innerHTML = html;
    window.scrollTo(0, 0)
}
function dateText(d) {
    return d.toLocaleDateString('pt-BR', {
        weekday: 'long',
        day: 'numeric',
        month: 'long'
    }).replace(',', '').toUpperCase()
}
function home() {
    if (session) return;
    if (homeDate !== dateKey()) {
        homeDate = dateKey();
        selected = weekday();
        doneDays.clear()
    } photoDate = ordinal();
    const g = GROUPS[selected],
        m = META[g],
        off = !coreDay(selected) && selected !== 6;
    let d = weekDate(selected),
        complete = doneDays.has(dateKey(d));
    render('home', `<header class="row between">${brand()}${settingsEnabled ? btn('settings', 'Configurações', 'settings') : ''}</header><div class="hero-title"><span class="eyebrow">${esc(dateText(d))}</span><h1 class="display">Choose a<br><span class="orange">Workout.</span></h1></div><div class="week" aria-label="Dias da semana">${SHORT.map((s, i) => `<button class="day${i === selected ? ' selected' : ''}" data-action="day:${i}" aria-pressed="${i === selected}"><small>${s}</small><b>${weekDate(i).getDate()}</b></button>`).join('')}</div><div class="row between"><h2 class="section-label">${selected === weekday() ? 'Seu treino de hoje' : 'Treino selecionado'}</h2><span class="eyebrow">DAY 0${selected + 1}</span></div><button class="hero-card" data-action="open-main" data-swipe="week">${photo('cover.' + g, m.title, 'cover')}<div class="details"><div class="grow"><span class="eyebrow">${complete ? 'SESSÃO CONCLUÍDA' : g === 'recovery' ? 'RECOVERY' : 'TREINO PRINCIPAL'}</span><h2>${m.title}</h2><p>${m.muscles}</p><small>${g === 'recovery' ? 'Atividades opcionais' : `${WORKOUTS[g].length} exercícios · ${WORKOUTS[g].length * 3} séries`}</small></div><span class="round dark">${icon(complete ? 'check' : 'up')}</span></div></button><div class="dots" aria-hidden="true">${SHORT.map((_, i) => `<i class="${i === selected ? 'on' : ''}"></i>`).join('')}</div><div class="row between"><h2 class="section-label">Complementos</h2><span class="eyebrow">YOUR ROUTINE</span></div><div class="complements"><article class="mini${off ? ' off' : ''}">${photo('cover.core', 'Abdômen', 'cover')}<div class="mini-content"><span class="eyebrow accent">CORE</span><h3>Abdômen</h3><span class="hint">${selected === 6 ? 'Opcional' : off ? 'Descanso hoje' : '3 exercícios'}</span></div></article><article class="mini">${photo('cover.bike', 'Bicicleta', 'cover')}<div class="mini-content"><span class="eyebrow accent">CARDIO</span><h3>Bicicleta</h3><span class="hint">${prefs.cardio} min${selected === 6 ? ' · Opcional' : ''}</span></div></article></div>${slide(g === 'recovery' ? 'Escolher atividade' : complete ? 'Treinar novamente' : 'Começar treino', 'open-main')}`)
}
let pendingGroup = null;
function summary(g) {
    pendingGroup = g;
    let m = META[g],
        exs = WORKOUTS[g];
    render('summary', `${nav(g === 'core' ? 'TREINO COMPLEMENTAR' : `${DAYS[selected].toUpperCase()} · DAY 0${selected + 1}`, '', 'back', session ? 'stage-menu' : '')}<div class="hero-title"><span class="eyebrow accent">${g === 'core' ? 'STRENGTH FROM WITHIN.' : 'YOUR WORKOUT'}</span><h1 class="display">${m.title}</h1><p class="hint">${m.muscles}</p></div><div class="hero-card">${photo('cover.' + g, m.title, 'cover')}<div class="summary-stats"><div><span class="eyebrow">EXERCÍCIOS</span><strong>${String(exs.length).padStart(2, '0')}</strong></div><div class="rule"></div><div><span class="eyebrow">SÉRIES</span><strong>${String(exs.length * 3).padStart(2, '0')}</strong></div><span class="round dark">${icon(m.icon)}</span></div></div><div class="row between"><h2 class="section-label">Exercícios</h2><span class="eyebrow">3 SÉRIES CADA</span></div><div class="list">${exs.map((e, i) => `<details class="exercise-list-item"><summary>${photo(e.assetKey, e.name, 'portrait')}<span class="grow"><strong>${esc(e.name)}</strong><span class="hint">3 séries · ${e.mode === 'timed' ? prefs.plank + ' segundos' : esc(e.repsLabel) + ' reps'}</span></span><small class="muted">0${i + 1}</small>${icon('next', true)}</summary><p>${esc(e.cue)}<br>Carga disponível: ${esc(e.loadLabel)} · Descanso: ${prefs.rest}s.</p></details>`).join('')}</div>${g === 'core' ? `<div class="row"><span class="round">${icon('timer')}</span><div class="grow"><strong>Descanso entre séries</strong><p class="hint">${prefs.autoRest ? 'Início automático' : 'Início manual'}</p></div><strong>${fmt(prefs.rest)}</strong></div>` : ''}${slide(g === 'core' ? 'Começar abdômen' : 'Começar treino', 'start-stage', true)}`, true)
}
function newSession(stages) {
    session = {
        date: dateKey(weekDate(selected)),
        photoDay: photoDate,
        stages,
        at: 0,
        idx: 0,
        sets: {},
        bikeDone: false,
        bikeElapsed: 0,
        finished: false
    };
    for (const g of stages) if (WORKOUTS[g]) session.sets[g] = WORKOUTS[g].map(() => [false,
        false,
        false]);
}
function current() {
    return session?.stages[session.at]
}
function exNow() {
    return WORKOUTS[current()]?.[session?.idx]
}
function setsNow() {
    return session?.sets[current()]?.[session.idx]
}
function startStage() {
    if (!session) {
        let stages = [pendingGroup];
        if (coreDay(selected)) stages.push('core');
        stages.push('bike');
        newSession(stages)
    } session.idx = 0;
    exercise()
}
function exercise() {
    const g = current(),
        m = META[g],
        e = exNow(),
        sets = setsNow();
    if (!e) return;
    let n = sets.filter(Boolean).length,
        next = sets.indexOf(false),
        timed = e.mode === 'timed',
        all = n === 3;
    render('exercise', `${nav(m.label, `Exercício ${String(session.idx + 1).padStart(2, '0')} de ${String(WORKOUTS[g].length).padStart(2, '0')}`, 'back', 'exercise-menu')}<div class="segments" aria-label="Exercício ${session.idx + 1} de ${WORKOUTS[g].length}">${WORKOUTS[g].map((_, i) => `<i class="${i <= session.idx ? 'on' : ''}"></i>`).join('')}</div><div class="exercise-photo">${photo(e.assetKey, e.name, 'portrait')}<div class="row photo-caption"><span class="accent">${icon('dumbbell', true)}</span><span class="eyebrow">${esc(e.loadLabel)}</span><span class="grow"></span><span class="eyebrow">0${session.idx + 1} / 0${WORKOUTS[g].length}</span></div></div><div class="hero-title"><span class="eyebrow accent">${m.muscles}</span><h1 class="exercise-name">${esc(e.name)}.</h1><p class="hint">${esc(e.cue)}</p></div><div class="stat-grid"><div class="stat"><span class="eyebrow">${timed ? 'DURAÇÃO' : 'REPETIÇÕES'}</span><strong class="${!timed && e.repsLabel.length > 9 ? 'long' : ''}">${timed ? prefs.plank + ' s' : esc(e.repsLabel)}</strong><span class="hint">Por série</span></div><div class="stat"><span class="eyebrow">CARGA</span><strong class="${e.loadLabel.length > 9 ? 'long' : ''}">${esc(e.loadLabel)}</strong><span class="hint">Equipamento disponível</span></div></div><div class="row between"><h2 class="section-label">Suas séries</h2><span class="hint accent">${n} de 3 concluídas</span></div><div class="series">${sets.map((v, i) => `<button class="${v ? 'done' : next === i ? 'active' : ''}" data-action="set:${i}" ${v || i !== next ? 'disabled' : ''} aria-label="Série ${i + 1}${v ? ' concluída' : ''}"><span class="bubble">${v ? icon('check') : timed && i === next ? icon('play') : i + 1}</span><small>Série 0${i + 1}</small></button>`).join('')}</div><button class="row" data-action="manual-rest" ${all ? 'disabled' : ''}><span class="round">${icon('timer')}</span><span class="grow" style="text-align:left"><strong>Descanso entre séries</strong><br><small class="muted">${prefs.autoRest ? 'Início automático' : 'Início manual'}</small></span><strong>${fmt(prefs.rest)}</strong></button>${slide(session.idx === WORKOUTS[g].length - 1 ? 'Continuar rotina' : 'Próximo exercício', 'next-exercise', false, !all, all ? 'next' : 'lock')}`)
}
function completeSet(i) {
    let s = setsNow();
    if (!s || i !== s.indexOf(false)) return;
    s[i] = true;
    exercise();
    if (i < 2 && prefs.autoRest) startRest()
}
function nextExercise() {
    if (!setsNow()?.every(Boolean)) return;
    advanceExercise()
}
function advanceExercise() {
    if (++session.idx >= WORKOUTS[current()].length) advanceStage();
    else exercise()
}
function advanceStage() {
    session.at++;
    session.idx = 0;
    let g = current();
    if (!g) {
        finish();
        return
    }
    if (g === 'bike') {
        bikeSeconds = prefs.cardio * 60;
        bike();
        return
    } summary(g)
}
function fmt(n) {
    n = Math.max(0, Math.ceil(n));
    return `${String(Math.floor(n / 60)).padStart(2, '0')}:${String(n % 60).padStart(2, '0')}`
}
function newTimer(kind, seconds, cb) {
    if (timer) stopTimer();
    timer = {
        kind,
        remaining: seconds,
        remainingMs: seconds * 1000,
        total: seconds,
        running: true,
        deadline: Date.now() + seconds * 1000,
        elapsed: 0,
        last: Date.now(),
        cb
    };
    tick()
}
function syncTimer() {
    if (!timer || !timer.running) return;
    let now = Date.now();
    timer.elapsed += Math.max(0, Math.min(now - timer.last, Math.max(0, timer.deadline - timer.last)));
    timer.last = now;
    timer.remainingMs = Math.max(0, timer.deadline - now);
    timer.remaining = Math.ceil(timer.remainingMs / 1000);
}
function stopTimer() {
    if (timer) syncTimer();
    let t = timer;
    timer = null;
    return t
}
function toggleTimer() {
    if (!timer) return;
    syncTimer();
    if (timer.remaining === 0) {
        tick();
        return
    } timer.running = !timer.running;
    if (timer.running) {
        timer.last = Date.now();
        timer.deadline = timer.last + timer.remainingMs
    } updateTimer()
}
function adjustTimer(n) {
    if (!timer) return;
    syncTimer();
    if (timer.remaining === 0) {
        tick();
        return
    } let max = (timer.kind === 'bike' ? 7200 : timer.kind === 'plank' ? 180 : 600) * 1000;
    timer.remainingMs = Math.max(0, Math.min(max, timer.remainingMs + n * 1000));
    timer.remaining = Math.ceil(timer.remainingMs / 1000);
    timer.total = Math.max(timer.total, timer.remaining);
    if (timer.running) {
        timer.last = Date.now();
        timer.deadline = timer.last + timer.remainingMs
    } tick()
}
function tick() {
    if (!timer) return;
    syncTimer();
    updateTimer();
    if (timer.remaining <= 0) {
        let t = stopTimer();
        t.cb(t)
    }
}
function updateTimer() {
    if (!timer) return;
    let n = $('[data-clock]');
    if (n) n.textContent = fmt(timer.remaining);
    let p = $('[data-timer-status]');
    if (p) p.textContent = timer.running ? 'RESTANTE' : 'PAUSADO';
    let b = $('[data-action="toggle-timer"]');
    if (b) b.innerHTML = icon(timer.running ? 'pause' : 'play') + (timer.running ? (timer.kind === 'bike' ? 'Pausar cardio' : 'Pausar') : (timer.kind === 'bike' ? 'Retomar cardio' : 'Retomar'));
    let r = $('[data-ring]');
    if (r) r.style.strokeDashoffset = 446 * (1 - timer.remaining / Math.max(timer.total, 1));
}
setInterval(tick, 200);
document.addEventListener('visibilitychange', tick);
window.addEventListener('focus', tick);
function showModal(kind, html, cls = '') {
    if (!modal) lastFocus = document.activeElement;
    modal = kind;
    overlay.hidden = false;
    screen.inert = true;
    document.body.style.overflow = 'hidden';
    overlay.innerHTML = `<section class="sheet ${cls}" role="dialog" aria-modal="true" aria-label="${esc(kind)}" tabindex="-1"><div class="handle"></div>${html}</section>`;
    overlay.querySelector('.sheet').focus()
}
function closeModal() {
    modal = null;
    overlay.hidden = true;
    overlay.innerHTML = '';
    screen.inert = false;
    document.body.style.overflow = '';
    if (lastFocus?.isConnected) lastFocus.focus();
    lastFocus = null
}
function timedSheet(kind, i) {
    let plank = kind === 'plank',
        seconds = plank ? prefs.plank : prefs.rest;
    showModal(kind, `<div class="row between"><div class="grow"><span class="eyebrow">${plank ? 'HOLD YOUR POSITION' : 'RECOVERY TIME'}</span><h2>${plank ? 'Mantenha a posição.' : 'Hora de descansar.'}</h2><p class="hint">${plank ? `Prancha · Série 0${i + 1} de 03` : `${setsNow().filter(Boolean).length} de 3 séries concluídas`}</p></div>${btn('close-modal', 'Fechar', 'close')}</div><div class="clock"><svg viewBox="0 0 160 160" aria-hidden="true"><circle cx="80" cy="80" r="71" fill="none" stroke="#414650" stroke-width="5"/><circle data-ring cx="80" cy="80" r="71" fill="none" stroke="#ff8247" stroke-width="5" stroke-linecap="round" stroke-dasharray="446" transform="rotate(-90 80 80)"/></svg><div class="clock-inner"><strong data-clock>${fmt(seconds)}</strong><small data-timer-status>RESTANTE</small></div></div><div class="adjust"><button data-action="adjust:${plank ? -5 : -15}">−${plank ? 5 : 15}s</button><button class="pause-btn" data-action="toggle-timer">${icon('pause')} Pausar</button><button data-action="adjust:${plank ? 5 : 15}">+${plank ? 5 : 15}s</button></div><button class="secondary-btn" data-action="${plank ? 'cancel-plank' : 'skip-rest'}">${plank ? 'Interromper série' : 'Pular descanso'} ${icon('next', true)}</button><p class="footnote">${plank ? 'CORPO ALINHADO · RESPIRE' : 'A SEGUIR · PRÓXIMA SÉRIE'}</p>`);
    newTimer(kind, seconds, () => {
        closeModal();
        if (plank) completeSet(i)
    })
}
function startRest() {
    if (!modal && setsNow()?.some(Boolean) && !setsNow().every(Boolean)) timedSheet('rest')
}
function bike() {
    let running = timer?.kind === 'bike',
        remaining = running ? timer.remaining : bikeSeconds;
    render('bike', `${nav('CARDIO DIÁRIO', '', 'back', 'bike-menu')}<div class="hero-title"><span class="eyebrow accent">ONE MORE MILE.</span><h1 class="display">Keep<br><span class="orange">moving.</span></h1><p class="hint">Encontre seu ritmo. Continue em movimento.</p></div><div class="exercise-photo">${photo('cover.bike', 'Bicicleta ergométrica', 'cover')}<div class="row photo-caption"><span class="accent">${icon('bike')}</span><span class="eyebrow">BICICLETA ERGOMÉTRICA</span></div></div><div class="timer-area"><span class="eyebrow" data-timer-status>${running ? (timer.running ? 'RESTANTE' : 'PAUSADO') : 'TEMPO RESTANTE'}</span><strong class="timer-digital" data-clock>${fmt(remaining)}</strong><span class="eyebrow accent">${running ? 'KEEP MOVING' : 'READY TO RIDE'}</span></div>${running ? '' : `<div class="row between"><h2 class="section-label">Duração</h2><span class="eyebrow">ESCOLHA SEU TEMPO</span></div><div class="presets">${[30,
        40,
        45,
        60].map(t => `<button class="${bikeSeconds === t * 60 ? 'on' : ''}" data-action="preset:${t}">${t} min</button>`).join('')}</div>`}<div class="adjust"><button data-action="bike-adjust:-60">${icon('minus')} 1 minuto</button><button data-action="bike-adjust:60">${icon('plus')} 1 minuto</button></div><div class="cta-wrap">${running ? primary(timer.running ? 'Pausar cardio' : 'Retomar cardio', 'toggle-timer', timer.running ? 'pause' : 'play') + `<button class="secondary-btn outline" style="width:100%;margin-top:8px" data-action="finish-bike">Finalizar cardio</button>` : slide('Iniciar cardio', 'start-bike')}</div><p class="footnote">Consistency builds progress.</p>`);
    updateTimer()
}
function startBike() {
    if (timer) return;
    newTimer('bike', bikeSeconds, t => {
        session.bikeElapsed = t.elapsed;
        session.bikeDone = true;
        advanceStage()
    });
    bike()
}
function finish() {
    if (!session) return;
    stopTimer();
    closeModal();
    session.finished = true;
    let stages = session.stages,
        planned = 0,
        completed = 0,
        exercises = 0;
    for (let g of stages) {
        if (g === 'bike') {
            planned++;
            completed += session.bikeDone ? 1 : 0
        } else {
            let s = session.sets[g];
            planned += s.length * 3;
            completed += s.flat().filter(Boolean).length;
            exercises += s.filter(x => x.every(Boolean)).length
        }
    } let series = Object.values(session.sets).flat(2).filter(Boolean).length,
        pct = planned ? Math.floor(completed / planned * 100) : 0;
    if (pct === 100) doneDays.add(session.date);
    render('result', `<header class="row between">${brand()}<span class="eyebrow">${pct === 100 ? 'CONCLUÍDO' : 'FINALIZADO'}</span></header><div class="hero-title"><span class="eyebrow accent">ANOTHER DAY. ANOTHER WIN.</span><h1 class="display">Well<br><span class="orange">done.</span></h1><strong>Mais um treino${prefs.name ? ', ' + esc(prefs.name) : ''}.</strong><p class="hint">O progresso é construído um dia de cada vez.</p></div><div class="hero-card">${photo('cover.done', 'Sessão finalizada', 'cover')}<div class="details"><div class="grow"><span class="eyebrow">SESSÃO FINALIZADA</span><h2 style="font-size:42px">${pct}%</h2><p>${pct === 100 ? 'Você completou sua rotina.' : 'Seu progresso de hoje.'}</p></div><span class="round dark">${icon('check')}</span></div></div><div class="row between"><h2 class="section-label">Seu desempenho</h2><span class="eyebrow">TODAY’S SESSION</span></div><div class="stat-grid result-stats">${[['dumbbell',
        exercises,
        'Exercícios'],
    ['repeat',
        series,
        'Séries'],
    ['bike',
        Math.floor(session.bikeElapsed / 60000),
        'Min. cardio']].map(x => `<div class="stat"><span class="accent">${icon(x[0])}</span><strong>${x[1]}</strong><span class="hint">${x[2]}</span></div>`).join('')}</div><div class="list">${stages.map(g => {
            let n = g === 'bike' ? session.bikeDone ? 1 : 0 : session.sets[g].flat().filter(Boolean).length,
                total = g === 'bike' ? 1 : session.sets[g].length * 3;
            return `<div class="result-row"><span class="round">${icon(META[g].icon)}</span><div class="grow"><strong>${g === 'core' ? 'Abdômen' : META[g].title}</strong><p class="hint">${g === 'bike' ? fmt(session.bikeElapsed / 1000) : `${n} de ${total} séries`}</p></div><span class="status">${n === total ? 'Concluído' : n > 0 || g === 'bike' && session.bikeElapsed > 0 ? 'Parcial' : 'Não feito'}</span></div>`
        }).join('')}</div><div class="cta-wrap">${primary('Voltar ao início', 'return-home', 'house', true)}</div><p class="footnote">Consistency builds progress.</p>`, true)
}
function confirmAction(title, message, action, cancelAction) {
    showModal('Confirmação', `<h2>${esc(title)}</h2><p class="hint">${esc(message)}</p>${primary('Confirmar', action, 'check')}<button class="secondary-btn" data-action="${cancelAction || 'close-modal'}">Cancelar</button>`, 'confirm')
}
function sunday() {
    showModal('Atividades opcionais', `<div class="row between"><h2>Recovery day.</h2>${btn('close-modal', 'Fechar', 'close')}</div><p class="hint">Escolha o que deseja fazer hoje.</p><div class="settings-group"><label><input type="checkbox" id="sun-core" checked> Abdômen</label><label><input type="checkbox" id="sun-bike" checked> Bicicleta</label></div>${primary('Continuar', 'start-sunday', 'play')}`, 'confirm')
}
function appearanceSettings() {
    return `<span class="eyebrow">APARÊNCIA</span><div class="settings-group"><strong>Modo de exibição</strong><label><input type="radio" name="pref-appearance" value="default" ${prefs.appearance === 'default' ? 'checked' : ''}> Padrão</label><label><input type="radio" name="pref-appearance" value="dark" ${prefs.appearance === 'dark' ? 'checked' : ''}> Sempre escuro</label></div>`
}
function settings() {
    showModal('Configurações', `<div class="row between"><h2>Configurações</h2>${btn('save-settings', 'Fechar e salvar', 'close')}</div><span class="eyebrow">PERFIL</span><div class="settings-group"><label for="pref-name">Seu nome</label><input id="pref-name" type="text" maxlength="60" placeholder="Seu nome" value="${esc(prefs.name)}"></div><span class="eyebrow">EQUIPAMENTOS</span><div class="settings-group">${[['bar',
        'Barra de 18 kg'],
    ['dumbbells',
        'Halteres de 5 kg'],
    ['bike',
        'Bicicleta ergométrica'],
    ['bands',
        'Kit de elásticos'],
    ['bench',
        'Banco regulável']].map(([k,
            l]) => `<label><input type="checkbox" data-equipment="${k}" ${prefs.equipment[k] ? 'checked' : ''}>${l}</label>`).join('')}<p class="hint">A ficha atual permanece a mesma.</p></div><span class="eyebrow">TREINAMENTO</span><div class="settings-group"><strong>Descanso padrão</strong><div class="presets" id="rest-prefs" data-value="${prefs.rest}">${[60,
                90,
                120].map(n => `<button data-action="rest-pref:${n}" class="${prefs.rest === n ? 'on' : ''}">${n}s</button>`).join('')}</div><label><input type="checkbox" id="pref-auto" ${prefs.autoRest ? 'checked' : ''}> Iniciar descanso automaticamente</label><label class="between">Cardio padrão (min)<input type="number" min="1" max="120" id="pref-cardio" value="${prefs.cardio}"></label><label class="between">Prancha padrão (s)<input type="number" min="15" max="180" id="pref-plank" value="${prefs.plank}"></label></div><p class="hint" id="pref-error" role="alert"></p>${primary('Concluir', 'save-settings', 'check')}`, 'settings')
    overlay.querySelector('.sheet .eyebrow').insertAdjacentHTML('beforebegin', appearanceSettings())
}
function saveSettings() {
    let cardio = Number($('#pref-cardio').value),
        plank = Number($('#pref-plank').value);
    if (!Number.isInteger(cardio) || cardio < 1 || cardio > 120 || !Number.isInteger(plank) || plank < 15 || plank > 180) {
        $('#pref-error').textContent = 'Informe cardio de 1–120 min e prancha de 15–180 s.';
        return
    } prefs = {
        name: $('#pref-name').value.trim(),
        cardio,
        plank,
        autoRest: $('#pref-auto').checked,
        appearance: $('input[name="pref-appearance"]:checked').value,
        rest: Number($('#rest-prefs').dataset.value),
        equipment: Object.fromEntries([...overlay.querySelectorAll('[data-equipment]')].map(e => [e.dataset.equipment,
        e.checked]))
    };
    try {
        localStorage.setItem('form.preferences.v1', JSON.stringify(prefs))
    } catch { } closeModal();
    home()
}
let confirmPausedBike = false;
function pauseForConfirm() {
    if (timer?.kind === 'bike' && timer.running) {
        toggleTimer();
        confirmPausedBike = true
    } else confirmPausedBike = false
}
function cancelConfirm() {
    closeModal();
    if (confirmPausedBike && timer?.kind === 'bike' && !timer.running) toggleTimer();
    confirmPausedBike = false
}
function back() {
    if (view === 'result') {
        session = null;
        home();
        return
    }
    if (!session) {
        home();
        return
    } pauseForConfirm();
    confirmAction('Encerrar sessão?', 'O progresso realizado aparecerá no resumo, mas não será salvo como histórico.', 'end-session', 'cancel-confirm')
}
function endSession() {
    if (timer?.kind === 'bike') {
        let t = stopTimer();
        session.bikeElapsed = t.elapsed
    } stopTimer();
    confirmPausedBike = false;
    finish()
}
function action(a) {
    if (!a) return;
    let [cmd,
        arg] = a.split(':');
    if (cmd === 'day' && view === 'home') {
        selected = Number(arg);
        home();
        return
    } switch (cmd) {
        case 'settings': settings();
            break;
        case 'rest-pref': $('#rest-prefs').dataset.value = arg;
            $('#rest-prefs').querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.action === a));
            break;
        case 'save-settings': saveSettings();
            break;
        case 'open-main': if (GROUPS[selected] === 'recovery') sunday();
        else summary(GROUPS[selected]);
            break;
        case 'start-sunday': {
            let stages = [];
            if ($('#sun-core').checked) stages.push('core');
            if ($('#sun-bike').checked) stages.push('bike');
            if (!stages.length) return;
            closeModal();
            newSession(stages);
            if (stages[0] === 'core') summary('core');
            else {
                bikeSeconds = prefs.cardio * 60;
                bike()
            }
            break
        }
        case 'start-stage': startStage();
            break;
        case 'set': if (modal || !setsNow() || Number(arg) !== setsNow().indexOf(false)) return;
            if (exNow().mode === 'timed') timedSheet('plank', Number(arg));
            else completeSet(Number(arg));
            break;
        case 'manual-rest': startRest();
            break;
        case 'next-exercise': nextExercise();
            break;
        case 'skip-rest': stopTimer();
            closeModal();
            break;
        case 'cancel-plank': stopTimer();
            closeModal();
            break;
        case 'close-modal': if (modal === 'rest' || modal === 'plank') {
            stopTimer();
            closeModal()
        } else if (modal === 'Configurações') saveSettings();
        else closeModal();
            break;
        case 'toggle-timer': toggleTimer();
            break;
        case 'adjust': adjustTimer(Number(arg));
            break;
        case 'preset': if (!timer) {
            bikeSeconds = Number(arg) * 60;
            bike()
        }
            break;
        case 'bike-adjust': if (timer?.kind === 'bike') adjustTimer(Number(arg));
        else {
            bikeSeconds = Math.max(60, Math.min(7200, bikeSeconds + Number(arg)));
            bike()
        }
            break;
        case 'start-bike': startBike();
            break;
        case 'finish-bike': pauseForConfirm();
            confirmAction('Finalizar cardio?', 'O tempo realizado será contabilizado. A atividade ficará parcial se o cronômetro não terminou.', 'end-bike', 'cancel-confirm');
            break;
        case 'ask-end-bike': confirmAction('Finalizar cardio?', 'O tempo realizado será contabilizado; o cardio não realizado ficará pendente.', 'end-bike', 'cancel-confirm');
            break;
        case 'end-bike': {
            let t = stopTimer();
            session.bikeElapsed = t?.elapsed || 0;
            confirmPausedBike = false;
            closeModal();
            advanceStage();
            break
        }
        case 'back': back();
            break;
        case 'exercise-menu': showModal('Opções', `<div class="row between"><h2>Opções do exercício</h2>${btn('close-modal', 'Fechar', 'close')}</div><div class="menu-actions"><button data-action="ask-skip-exercise">Pular exercício</button><button class="danger" data-action="ask-end">Encerrar sessão</button></div>`, 'confirm');
            break;
        case 'stage-menu': showModal('Opções', `<h2>Treino complementar</h2><div class="menu-actions"><button data-action="ask-skip-stage">Pular esta etapa</button><button data-action="ask-end">Encerrar sessão</button><button data-action="close-modal">Voltar</button></div>`, 'confirm');
            break;
        case 'bike-menu': pauseForConfirm();
            showModal('Opções', `<h2>Opções do cardio</h2><div class="menu-actions"><button data-action="ask-end-bike">${timer ? 'Finalizar cardio' : 'Pular cardio'}</button><button data-action="ask-end">Encerrar sessão</button><button data-action="cancel-confirm">Voltar</button></div>`, 'confirm');
            break;
        case 'ask-skip-exercise': confirmAction('Pular exercício?', 'As séries já realizadas serão mantidas.', 'skip-exercise');
            break;
        case 'skip-exercise': closeModal();
            advanceExercise();
            break;
        case 'ask-skip-stage': confirmAction('Pular etapa?', 'Ela não será contabilizada como concluída.', 'skip-stage');
            break;
        case 'skip-stage': closeModal();
            advanceStage();
            break;
        case 'ask-end': confirmAction('Encerrar sessão?', 'O resumo mostrará somente o progresso real.', 'end-session', 'cancel-confirm');
            break;
        case 'end-session': endSession();
            break;
        case 'cancel-confirm': cancelConfirm();
            break;
        case 'return-home': session = null;
            home();
            break
    }
}
let drag = null, suppressClick = false;
document.addEventListener('pointerdown', e => {
    let b = e.target.closest('[data-slide],[data-swipe]');
    if (!b || b.disabled || e.button !== 0) return;
    drag = {
        b,
        x: e.clientX,
        y: e.clientY,
        id: e.pointerId,
        dx: 0
    };
});
document.addEventListener('pointermove', e => {
    if (!drag || e.pointerId !== drag.id) return;
    drag.dx = e.clientX - drag.x;
    if (drag.b.dataset.slide && Math.abs(drag.dx) > Math.abs(e.clientY - drag.y) && drag.dx > 5) {
        drag.b.classList.add('dragging');
        drag.b.querySelector('.thumb').style.transform = `translateX(${Math.max(0, Math.min(drag.b.clientWidth - 50, drag.dx))}px)`
    }
});
function clearDrag() {
    if (drag?.b) {
        drag.b.classList.remove('dragging');
        let t = drag.b.querySelector('.thumb');
        if (t) t.style.transform = ''
    } drag = null
}
document.addEventListener('pointercancel', clearDrag);
document.addEventListener('pointerup', e => {
    if (!drag || e.pointerId !== drag.id) return;
    let {
        b,
        x,
        y
    } = drag,
        dx = e.clientX - x,
        dy = e.clientY - y;
    clearDrag();
    if (Math.abs(dx) < Math.abs(dy) || Math.abs(dx) < 15) return;
    suppressClick = true;
    setTimeout(() => suppressClick = false, 350);
    if (b.dataset.slide && dx > Math.min(100, b.clientWidth * .4)) action(b.dataset.slide);
    else if (b.dataset.swipe && Math.abs(dx) > 45) {
        selected = Math.max(0, Math.min(6, selected + (dx < 0 ? 1 : -1)));
        home()
    }
});
document.addEventListener('click', e => {
    let b = e.target.closest('[data-action],[data-slide]');
    if (!b || b.disabled) return;
    if (suppressClick) {
        suppressClick = false;
        e.preventDefault();
        return
    } action(b.dataset.action || b.dataset.slide)
});
document.addEventListener('error', e => {
    if (e.target.tagName === 'IMG') {
        e.target.closest('.photo')?.classList.remove('has-photo');
        e.target.remove()
    }
}, true);
document.addEventListener('keydown', e => {
    if (!modal) return;
    if (e.key === 'Escape') {
        e.preventDefault();
        if (modal === 'Configurações') saveSettings();
        else if (confirmPausedBike) cancelConfirm();
        else action('close-modal')
    }
    if (e.key === 'Tab') {
        let f = [...overlay.querySelectorAll('button:not(:disabled),input:not(:disabled),[tabindex="0"]')];
        if (!f.length) return;
        let first = f[0],
            last = f.at(-1);
        if (e.shiftKey && (document.activeElement === first || document.activeElement === overlay.firstElementChild)) {
            e.preventDefault();
            last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault();
            first.focus()
        }
    }
});
window.addEventListener('beforeunload', e => {
    if (session && !session.finished) {
        e.preventDefault();
        e.returnValue = ''
    }
});
window.addEventListener('focus', () => {
    if (view === 'home' && !session && homeDate !== dateKey()) home()
});
setInterval(() => {
    if (view === 'home' && !session && homeDate !== dateKey() && !modal) home()
}, 30000);
requestAnimationFrame(home);

// Em file:// o Service Worker não é suportado; em HTTP(S) seguro ele é opcional
// e não bloqueia a abertura do treino.
if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('sw.js').catch(() => {
            // O app continua utilizável online caso o cache não possa ser preparado.
        });
    });
}
