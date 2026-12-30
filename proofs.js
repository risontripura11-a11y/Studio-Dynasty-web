// Original proof artwork, sized in drawing units so each composition scales to its column.
const drawing = (w, h, content) =>
  `<svg viewBox="0 0 ${w} ${h}" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">${content}</svg>`
const repeat = (n, draw) => Array.from({ length: n }, (_, i) => draw(i)).join('')
const rect = (x, y, w, h, c) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`
const headline = (word, x, y, w, h) =>
  `<g transform="translate(${x} ${y})"><svg width="${w}" height="${h}" y="0" viewBox="0 0 500 100" preserveAspectRatio="none" fill="currentColor"><text x="0" y="92" font-size="106" textLength="500" lengthAdjust="spacingAndGlyphs">${word}</text></svg></g>`
function wave(beat) {
  return repeat(112, (i) => {
    const pulse = Math.abs(Math.cos(i * 0.06 + beat * 0.08)) ** 9
    const height = (2 + pulse * (9 + Math.abs(Math.cos(i * 8)) * 31)) * (0.55 + beat / 132)
    return rect(i * 2, 108 - height, 1.85, height * 2, '#111')
  })
}
function poster(kind, beat, photoName) {
  if (kind === 'T')
    return `<div class="pulse">${lettering('Studio')}${drawing(224, 216, wave(beat))}${lettering('Dynasty')}</div>`
  if (kind === 'R') {
    const rings = repeat(
      17,
      (i) =>
        `<circle cx="100" cy="123" r="${8 + i * (5.6 + beat / 37)}" fill="none" stroke="currentColor" stroke-width="3.5"/>`,
    )
    return `<div class="groove">${drawing(200, 300, rings + rect(0, 217, 200, 83, '#10100f') + headline('DYNASTY', 10, 228, 180, 64))}</div>`
  }
  if (kind === 'K')
    return `<div class="type-run">${drawing(
      200,
      300,
      repeat(6, (i) => headline('DYNASTY', 4 + i * 2, 3 + i * 49, 182, 45)),
    )}</div>`
  return `<div class="listener"><img src="${assetUrl(photoName)}" alt="">${lettering('Dynasty')}<small>Ed. 01 &nbsp; Studio Dynasty</small></div>`
}
function wall(order, photoName, beat = 50) {
  return `<div class="wall">${Array.from(order, (x) => poster(x, beat, photoName)).join('')}</div>`
}
function court(y, guide = false, photoName = 'aura-proof', height = 113) {
  // Keep the type and alignment guides in the same square coordinate system as the photograph.
  const tint = 'contrast-' + photoName
  const center = (y + height / 2) / 400
  const fade = height / 400
  return drawing(
    400,
    400,
    `<defs>
      <linearGradient id="${tint}" x2="0" y2="1">
        <stop stop-color="#00183e" offset="0" stop-opacity="${center < fade ? 0.26 : 0.02}"/>
        <stop stop-color="#00183e" offset="${Math.max(0, center - fade)}" stop-opacity="${center < fade ? 0.26 : 0.02}"/>
        <stop stop-color="#00183e" offset="${center}" stop-opacity=".4"/>
        <stop stop-color="#00183e" offset="${Math.min(0.84, center + fade)}" stop-opacity=".05"/>
        <stop stop-color="#00183e" offset=".84" stop-opacity=".05"/>
        <stop stop-color="#00183e" offset=".92" stop-opacity=".54"/>
        <stop stop-color="#00183e" offset="1" stop-opacity=".68"/>
      </linearGradient>
    </defs>
    <image href="${assetUrl(photoName)}" width="400" height="400" preserveAspectRatio="xMidYMid slice"/>
    <rect width="400" height="400" fill="url(#${tint})"/>
    <g fill="#deff27" color="#deff27">
      ${headline('AURA', 17, y, 366, height)}
      <text x="18" y="382" font-size="24">GADGETS</text>
      <text x="382" text-anchor="end" y="382" font-size="24">DROP 01</text>
    </g>
    ${guide ? '<g stroke="#fff" stroke-width="1.5" fill="none"><path d="M0 49H400M0 349H400M17 0V400M383 0V400M182 400L222 105L239 13M212 400L266 113L267 13" stroke-dasharray="6 5"/><circle cx="252" cy="29" r="19"/></g>' : ''}`,
  )
}
function sun(gap) {
  const inner = Math.max(8, Math.min(38, gap))
  return `<g fill="none" stroke="#e52e20" stroke-width="24">
    <circle r="58"/>
  </g>
  <g stroke="#ffdd2c" stroke-width="3">
    <line x1="-82" y1="0" x2="82" y2="0"/>
    <line x1="0" y1="-82" x2="0" y2="82"/>
  </g>
  <ellipse cx="0" cy="0" rx="${inner * 1.15}" ry="48" fill="none" stroke="#e52e20" stroke-width="4"/>
  <path d="M0 -48 A48 48 0 0 1 0 48 Z" fill="#e52e20"/>`
}
function can(angle, wide) {
  // Project narrow sections of the label onto a cylinder. Source distances are arc lengths.
  return drawing(
    400,
    420,
    `<g transform="translate(0 -25)"><defs>
 <linearGradient id="metal"><stop stop-color="#aaa"/><stop offset=".18" stop-color="white"/><stop offset=".68" stop-color="#aaa"/><stop offset=".8" stop-color="white"/><stop offset="1" stop-color="#777"/></linearGradient>
 <linearGradient id="shade"><stop stop-opacity=".22"/><stop offset=".24" stop-color="#fff" stop-opacity=".25"/><stop offset=".4" stop-opacity="0"/><stop offset=".78" stop-opacity="0"/><stop offset="1" stop-opacity=".38"/></linearGradient>
 <g id="label"><g transform="translate(0 100)" style="text-transform:none">
 <text x="0" y="0" font-family="Archivo, sans-serif" text-anchor="middle" font-weight="900" font-size="68" letter-spacing="-3" textLength="204" lengthAdjust="spacingAndGlyphs">solstice</text></g>
 <text x="0" y="140" text-anchor="middle" font-size="13">CITRUS TONIC • 330 ML</text>
 <g transform="translate(0 252) scale(1.16)">${sun(wide ? 34 : 18)}</g>
 ${[-286, 215].map((x) => repeat(13, (i) => rect(x, 125 + i * 7, 70 - (i % 3) * 4, 3, '#14130f'))).join('')}</g></defs>
 <path d="M116 31H284Q284 48 300 63V407Q282 424 282 438H118Q118 424 100 407V63Q116 48 116 31Z" fill="#ffdd2c"/>
 ${repeat(100, (i) => {
   const x = -1 + i / 50,
     a = Math.asin(x) * 100,
     b = Math.asin(x + 0.02) * 100
   return `<svg x="${100 + 2 * i}" y="63" width="2.8" height="344" viewBox="${a - angle * 1.7453} 0 ${(b - a) * 1.4} 344" preserveAspectRatio="none"><use href="#label"/></svg>`
 })}
 <path d="M116 31H284Q284 48 300 63V407Q282 424 282 438H118Q118 424 100 407V63Q116 48 116 31Z" fill="url(#shade)"/>
 <rect x="112" y="25" width="176" height="9" rx="4" fill="url(#metal)"/><rect x="116" y="436" width="168" height="9" rx="4" fill="url(#metal)"/></g>`,
  )
}
function floral(rows, offset, color, stem = false, mode = 'study') {
  const step = 400 / rows
  const id = stem ? 'sprout' : 'stamp' + mode + rows + (offset ? 'x' : 'y')
  return drawing(
    400,
    400,
    `<defs><g id="${id}">
    ${stem ? '<path d="M0 0Q-15 30 12 80" stroke="#82102a" stroke-width="5" fill="none"/>' : ''}
    ${repeat(5, (i) => `<ellipse transform="rotate(${i * 72})" cy="-22" rx="19" ry="28" fill="${color}"/>`)}<circle r="9" fill="#ffcddd"/></g></defs>
    ${repeat(rows, (row) => {
      const shift = offset && row % 2
      const scale = stem ? 2.92 : step * 0.0085
      return repeat(rows + Number(shift), (col) => {
        const x = (col + (shift ? 0 : 0.5)) * step
        const y = stem ? 153 : (row + 0.5) * step
        const angle = stem ? 0 : (row * rows + (col % rows)) * 37
        return `<use href="#${id}" transform="translate(${x} ${y}) scale(${scale}) rotate(${angle})"/>`
      })
    })}`,
  )
}
function spread(index) {
  const file = ['trial1', 'trial2', 'trial3', 'leaf1', 'leaf2', null, 'leaf4'][index]
  const photoEl = (x, y, w, h) =>
    `<image x="${x}" y="${y}" width="${w}" height="${h}" href="${assetUrl('heritage-' + file)}" preserveAspectRatio="xMidYMid slice"/>`
  const facade = `<g transform="translate(356 -66) skewY(10)"><rect width="344" height="540" fill="#18241b"/>${repeat(54, (i) => rect((i % 6) * 59, Math.floor(i / 6) * 62, 53, [48, 7, 30, 44][i % 4], '#eee'))}</g>`
  const stripe = `<g transform="translate(408 148) skewY(-26)">${repeat(5, (i) => rect(0, i * 34, 210, 22, '#18241b'))}</g>`
  const layouts = [
    () => photoEl(0, 0, 344, 446) + facade,
    () => photoEl(0, 0, 700, 446),
    () =>
      photoEl(0, 0, 344, 446) +
      stripe +
      '<text x="408" y="338" font-size="14">KHAGRACHARI HILLS</text>',
    () =>
      headline('HERITAGE', 22, 18, 292, 107) +
      '<text x="24" y="404" font-size="20">TRIPURA STORIES</text>' +
      photoEl(358, 0, 342, 446),
    () =>
      photoEl(0, 0, 343, 446) +
      `<text x="377" y="45" font-size="15">MORNING FOG</text>${headline('LAND', 375, 276, 305, 135)}`,
    () =>
      rect(0, 0, 700, 446, '#18241b') +
      `<g color="#ecebe6">${headline('HILLS', 18, 15, 308, 198)}${headline('OF', 369, 15, 312, 198)}${headline('TRIPURA', 18, 233, 662, 198)}</g>`,
    () =>
      photoEl(357, 0, 343, 446) +
      '<text x="26" y="40" font-size="14">COMMUNITY</text>' +
      `<g transform="translate(29 237) skewY(7)">${repeat(9, (i) => rect(0, i * 18, 100 + i * 22, 12, '#18241b'))}</g>`,
  ]
  return drawing(
    700,
    446,
    rect(0, 0, 700, 446, '#ecebe6') +
      '<g color="#131313" fill="#131313">' +
      layouts[index]() +
      '</g>' +
      rect(347, 0, 6, 446, '#0002'),
  )
}
function proposal(id, i) {
  switch (id) {
    case 'dynasty':
      return wall(['KPK', 'PRT', 'RPT'][i], 'dynasty-trial' + (i + 1), [14, 43, 82][i])
    case 'aura':
      return court([24, 229, 12][i], false, 'aura-trial' + (i + 1), [114, 105, 56][i])
    case 'solstice':
      return drawing(
        320,
        260,
        `<g transform="translate(160 130) scale(${[0.75, 1.48, 1.18][i]})">${sun([13, 34, 20][i])}</g>`,
      )
    case 'heritage':
      return spread(i)
    case 'petal':
      return floral([1, 4, 4][i], i === 2, '#b81028', !i)
  }
}
const defaults = {
  dynasty: { order: 0, beat: 66 },
  aura: { position: 65, guide: 0 },
  solstice: { turn: 0, eyes: 0 },
  heritage: { leaf: 0 },
  petal: { pitch: 7, ink: 0, rows: 0 },
}
function proof(id, settings = defaults[id]) {
  const v = settings
  switch (id) {
    case 'dynasty':
      return wall(['RPT', 'PTR', 'TPR'][v.order], 'dynasty-drummer', v.beat)
    case 'aura':
      return court(6 + v.position * 0.76, v.guide)
    case 'solstice':
      return can(v.turn, v.eyes)
    case 'heritage':
      return spread(3 + v.leaf)
    case 'petal':
      return floral(v.pitch, !v.rows, ['#82102a', '#25216e', '#225945'][v.ink], false, 'lab')
  }
}
const spreadNames = ['Channel', 'Land', 'Hills of Tripura', 'Community']
function proofControls(id) {
  const settings = defaults[id]
  const options = (name, values) =>
    `<div class="choices">${values.map((label, i) => `<button data-setting="${name}" value="${i}" aria-pressed="${settings[name] === i}">${label}</button>`).join('')}</div>`
  const slide = (name, label, min, max) =>
    `<label class="fader">${label}<input type="range" data-setting="${name}" min="${min}" max="${max}" value="${settings[name]}"></label>`
  switch (id) {
    case 'dynasty':
      return options('order', ['Shifted', 'Paired', 'Flipped']) + slide('beat', 'Rhythm', 1, 100)
    case 'aura':
      return (
        options('guide', ['Artwork', 'Grid lines']) + slide('position', 'Type placement', 0, 300)
      )
    case 'solstice':
      return options('eyes', ['Narrow dial', 'Wide dial']) + slide('turn', 'Can spin', -95, 95)
    case 'petal':
      return (
        options('ink', ['Oxblood', 'Indigo', 'Pine']) +
        options('rows', ['Half-drop', 'Aligned']) +
        slide('pitch', 'Repeats', 3, 14)
      )
    case 'heritage':
      return `<div class="turns" data-spread="0"><button data-leaf="-1" aria-label="Earlier spread">${arr}</button><span role="status">${spreadNames[0]}</span><button data-leaf="1" aria-label="Following spread">${arr}</button></div>`
  }
}
function refreshProof(el) {
  const lab = el.closest('.lab'),
    stage = lab.querySelector('.stage')
  if (el.matches('[data-setting][value]:is(button)')) {
    for (const b of el.parentElement.children) b.setAttribute('aria-pressed', b === el)
  }
  const values = {}
  if (el.dataset.leaf) {
    const turns = el.parentElement
    values.leaf =
      (Number(turns.dataset.spread) + Number(el.dataset.leaf) + spreadNames.length) %
      spreadNames.length
    turns.dataset.spread = values.leaf
    turns.querySelector('span').textContent = spreadNames[values.leaf]
    if (!reduced.matches)
      stage.animate(
        [
          {
            transform: 'perspective(1200px) rotateY(' + el.dataset.leaf * 16 + 'deg)',
            opacity: 0.45,
          },
          { transform: 'none', opacity: 1 },
        ],
        { duration: 360 },
      )
  }
  lab
    .querySelectorAll('input,button[aria-pressed=true]')
    .forEach((item) => (values[item.dataset.setting] = Number(item.value)))
  stage.innerHTML = proof(projects[current].id, values)
}
