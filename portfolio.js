const email = 'shujantripura95@gmail.com'
const whatsapp = '+8801857777749'
const main = document.querySelector('main')
const viewer = document.querySelector('dialog')
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
const total = projects.length
const num = (n) => String(n).padStart(2, '0')
const arr =
  '<svg class="arr" viewBox="0 0 42 27" fill="none" stroke="currentColor" stroke-width="3" aria-hidden="true"><path d="M0 13.5H39M26 1l13 12.5L26 26"/></svg>'
const grid =
  '<svg width="17" height="17" viewBox="0 0 17 17" fill="currentColor" aria-hidden="true"><path d="M0 0h7v7H0zM10 0h7v7h-7zM0 10h7v7H0zM10 10h7v7h-7z"/></svg>'
const footer = `<footer><a href="#index">${grid} See index</a><a href="#contact">Send a note <span class="up"></span></a></footer>`
let current = 0,
  page,
  transition

const THEME_KEY = 'sd-theme'
const TEMP_UNIT_KEY = 'sd-temp-unit'
const SUN_ICON =
  '<svg class="theme-icon" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>'
const MOON_ICON =
  '<svg class="theme-icon" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>'

function readStorage(key, fallback) {
  try {
    return localStorage.getItem(key) || fallback
  } catch {
    return fallback
  }
}

function writeStorage(key, value) {
  try {
    localStorage.setItem(key, value)
  } catch {
    /* ignore storage errors in restricted contexts */
  }
}

let theme = readStorage(THEME_KEY, 'dark') === 'light' ? 'light' : 'dark'
const weatherState = {
  status: 'loading',
  data: null,
  unit: readStorage(TEMP_UNIT_KEY, 'C') === 'F' ? 'F' : 'C',
  updatedAt: null,
}

function updateThemeButton() {
  const btn = document.querySelector('[data-theme-toggle]')
  if (!btn) return
  const isLight = theme === 'light'
  btn.setAttribute('aria-pressed', String(isLight))
  btn.setAttribute('aria-label', isLight ? 'Switch to dark theme' : 'Switch to light theme')
  btn.innerHTML = `${isLight ? MOON_ICON : SUN_ICON}<span>${isLight ? 'Dark' : 'Light'}</span>`
}

function applyTheme(next) {
  theme = next === 'light' ? 'light' : 'dark'
  document.documentElement.dataset.theme = theme
  writeStorage(THEME_KEY, theme)
  updateThemeButton()
  setPageColors(page === 'case' ? projects[current] : null)
}

function greetingForHour(hour24) {
  const h = Number(hour24) % 24
  if (h >= 5 && h < 12) return 'Good morning'
  if (h >= 12 && h < 17) return 'Good afternoon'
  if (h >= 17 && h < 21) return 'Good evening'
  return 'Good night'
}

function weatherInfo(code, isDay = 1) {
  const sun =
    '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="24" cy="24" r="9"/><path d="M24 5v5M24 38v5M5 24h5M38 24h5M10.6 10.6l3.5 3.5M33.9 33.9l3.5 3.5M37.4 10.6l-3.5 3.5M14.1 33.9l-3.5 3.5"/></svg>'
  const moon =
    '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M31 7.5A17 17 0 1 0 40.5 29a13.5 13.5 0 0 1-9.5-21.5Z"/></svg>'
  const cloud =
    '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 35h22a8 8 0 0 0 1.4-15.9A11 11 0 0 0 16.5 16 7.5 7.5 0 0 0 14 35Z"/></svg>'
  const partly =
    '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="19" cy="17" r="6"/><path d="M19 6v3M8 17h3M11.5 9.5l2.2 2.2M26.5 9.5l-2.2 2.2"/><path d="M18 38h19a7 7 0 0 0 1.2-13.9 9.5 9.5 0 0 0-18.3-2.5A6.5 6.5 0 0 0 18 38Z"/></svg>'
  const rain =
    '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 29h22a7.5 7.5 0 0 0 1.3-14.9A10.5 10.5 0 0 0 16.8 11 7 7 0 0 0 14 29Z"/><path d="M17 34l-2 6M25 34l-2 6M33 34l-2 6"/></svg>'
  const storm =
    '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 28h23a7.2 7.2 0 0 0 1.2-14.3A10 10 0 0 0 17 11a6.8 6.8 0 0 0-4 17Z"/><path d="M25 30l-5 8h6l-3 6"/></svg>'
  const fog =
    '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M11 20h26M7 27h34M13 34h22"/></svg>'

  if (code === 0) return { label: isDay ? 'Clear sky' : 'Clear night', icon: isDay ? sun : moon }
  if (code === 1) return { label: isDay ? 'Mainly clear' : 'Mostly clear', icon: isDay ? sun : moon }
  if (code === 2) return { label: 'Partly cloudy', icon: isDay ? partly : cloud }
  if (code === 3) return { label: 'Overcast', icon: cloud }
  if (code === 45 || code === 48) return { label: 'Misty fog', icon: fog }
  if (code >= 51 && code <= 57) return { label: 'Light drizzle', icon: rain }
  if (code >= 61 && code <= 67) return { label: code >= 65 ? 'Heavy rain' : 'Rain showers', icon: rain }
  if (code >= 71 && code <= 77) return { label: 'Cold precipitation', icon: cloud }
  if (code >= 80 && code <= 82) return { label: code === 82 ? 'Heavy downpour' : 'Passing showers', icon: rain }
  if (code >= 95) return { label: 'Thunderstorm', icon: storm }
  return { label: 'Changing skies', icon: partly }
}

function formatTemp(celsius) {
  if (typeof celsius !== 'number' || Number.isNaN(celsius)) return '--'
  if (weatherState.unit === 'F') return `${Math.round((celsius * 9) / 5 + 32)}°F`
  return `${Math.round(celsius)}°C`
}

function updateHeaderTemp() {
  const el = document.querySelector('[data-header-temp]')
  if (!el) return
  if (weatherState.status !== 'ready' || !weatherState.data) {
    el.textContent = ''
    return
  }
  const { current: cur } = weatherState.data
  const info = weatherInfo(cur.weather_code, cur.is_day)
  el.textContent = ` · ${formatTemp(cur.temperature_2m)} ${info.label}`
}

function renderWeather() {
  updateHeaderTemp()
  document.querySelectorAll('[data-temp-unit]').forEach((btn) => {
    btn.setAttribute('aria-pressed', String(btn.dataset.tempUnit === weatherState.unit))
  })
  const container = document.querySelector('[data-weather-body]')
  if (!container) return

  if (weatherState.status === 'loading' && !weatherState.data) {
    container.innerHTML = `<p class="weather-state">Loading live weather for Khagrachari, Bangladesh…</p>`
    return
  }
  if (weatherState.status === 'error' && !weatherState.data) {
    container.innerHTML = `<div class="weather-state weather-error">
      <p>Unable to reach the live weather feed right now. Check your connection and try again.</p>
      <button type="button" class="action" data-weather-refresh>Try again ↻</button>
    </div>`
    return
  }
  const d = weatherState.data
  const cur = d.current
  const high = d.daily?.temperature_2m_max?.[0]
  const low = d.daily?.temperature_2m_min?.[0]
  const info = weatherInfo(cur.weather_code, cur.is_day)
  const wind = Math.round(cur.wind_speed_10m ?? 0)
  const humidity = Math.round(cur.relative_humidity_2m ?? 0)
  const updatedText = weatherState.updatedAt
    ? weatherState.updatedAt.toLocaleTimeString('en-US', {
        hour: 'numeric',
        minute: '2-digit',
        timeZone: 'Asia/Dhaka',
      }) + ' BST'
    : 'Just now'

  container.innerHTML = `<div class="weather-grid">
      <div class="weather-hero">
        <span class="weather-icon">${info.icon}</span>
        <div class="weather-temp-wrap">
          <div class="weather-temp">${formatTemp(cur.temperature_2m)}</div>
          <p class="weather-cond">${info.label}</p>
          <p class="weather-range">High ${formatTemp(high)} · Low ${formatTemp(low)}</p>
        </div>
      </div>
      <dl class="weather-metrics">
        <div class="weather-metric"><dt>Feels like</dt><dd>${formatTemp(cur.apparent_temperature)}</dd></div>
        <div class="weather-metric"><dt>Humidity</dt><dd>${humidity}%</dd></div>
        <div class="weather-metric"><dt>Wind</dt><dd>${wind} km/h</dd></div>
        <div class="weather-metric"><dt>Updated</dt><dd>${updatedText}</dd></div>
      </dl>
    </div>
    <p class="weather-foot">23.12° N, 91.98° E · Khagrachari Hill District, Bangladesh · Live data via Open-Meteo</p>`
}

async function loadWeather(manual = false) {
  const refreshBtns = document.querySelectorAll('[data-weather-refresh]')
  if (manual) {
    weatherState.status = 'loading'
    refreshBtns.forEach((btn) => {
      btn.setAttribute('aria-busy', 'true')
      btn.disabled = true
      btn.textContent = 'Updating…'
    })
    if (!weatherState.data) renderWeather()
  }
  try {
    const res = await fetch(
      'https://api.open-meteo.com/v1/forecast?latitude=23.1193&longitude=91.9847&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,weather_code,wind_speed_10m&daily=temperature_2m_max,temperature_2m_min&timezone=Asia%2FDhaka',
    )
    if (!res.ok) throw new Error('Weather request failed')
    const json = await res.json()
    if (!json?.current) throw new Error('Weather payload missing current data')
    weatherState.data = json
    weatherState.status = 'ready'
    weatherState.updatedAt = new Date()
  } catch {
    weatherState.status = weatherState.data ? 'ready' : 'error'
  }
  document.querySelectorAll('[data-weather-refresh]').forEach((btn) => {
    btn.removeAttribute('aria-busy')
    btn.disabled = false
    btn.textContent = btn.classList.contains('weather-refresh') ? 'Refresh ↻' : 'Try again ↻'
  })
  renderWeather()
}

function work() {
  return `<section class="gallery" aria-label="Featured projects" aria-roledescription="carousel">
    <a class="slide"></a>
    <div class="controls">
      <div class="left-controls"><a class="index-link" href="#index">${grid} Archive</a><button data-more>Explore ↓</button></div>
      <div class="film">
        <button aria-label="Prior project" data-dir="-1">${arr}</button>
        ${projects.map((p, i) => `<button class="thumb" aria-label="Open ${p.title}" data-pos="${i}"><img src="${assetUrl(p.id + '-thumb')}" alt=""></button>`).join('')}
        <button aria-label="Following project" data-dir="1">${arr}</button>
      </div>
      <div class="count"><span></span><i></i>${num(total)}</div>
    </div>
    <span class="sr" role="status"></span>
  </section>${homeSpreads()}`
}

function select(pos, dir = 1) {
  current = (pos + total) % total
  const p = projects[current]
  const slide = main.querySelector('.slide')
  history.replaceState({ ...history.state, current }, '')
  const previous = slide.querySelector('.cover')
  slide.href = '#case/' + p.id
  slide.classList.toggle('reverse', dir < 0)
  slide.innerHTML = `<div class="frame"><img class="cover" src="${assetUrl(p.id)}" alt="${p.alt}" fetchpriority="high"></div>
    <h1>${lettering(p.title)}</h1>
    <div class="meta"><span>${p.role}<br>${p.year}</span>
    <span class="action">Read case study <span class="up"></span></span></div>`
  if (previous && !reduced.matches) {
    previous.removeAttribute('class')
    previous.alt = ''
    const frame = slide.querySelector('.frame')
    frame.prepend(previous)
    frame.classList.add('changing')
    frame
      .querySelector('.cover')
      .addEventListener('animationend', () => previous.remove(), { once: true })
  }
  const cover = slide.querySelector('.cover')
  cover.addEventListener(
    'error',
    () => {
      const inks = stories[p.id]
      const plate = drawing(
        500,
        500,
        rect(0, 0, 500, 500, inks.plate) +
          repeat(
            34,
            (i) =>
              `<circle cx="250" cy="250" r="${i * 11}" fill="none" stroke="${inks.ink}" stroke-width="${(Math.sin(i * 0.4) + 1) * 4 + 1}"/>`,
          ),
      )
      cover.alt = p.title + ' palette study'
      cover.src = 'data:image/svg+xml,' + encodeURIComponent(plate)
    },
    { once: true },
  )
  main.querySelectorAll('.thumb').forEach((el, i) => el.setAttribute('aria-pressed', i === current))
  main.querySelector('.count span').textContent = num(current + 1)
  main.querySelector('.count i').style.setProperty('--fill', (current + 1) / total)
  main.querySelector('.gallery [role=status]').textContent =
    p.title + ' — ' + (current + 1) + ' of ' + total
}

function indexPage() {
  return `<section class="archive"><div class="index-top"><h1>Featured work (${num(total)})</h1><a href="#work">Showcase ${arr}</a></div>
    ${projects
      .map(
        (p, i) => `<a href="#case/${p.id}" style="--i:${i}" class="row">
    <span>${num(i + 1)}</span><img src="${assetUrl(p.id + '-index')}" alt=""><h2>${p.title}</h2>
    <span class="role">${p.role}</span><span>${p.year}</span><span class="up"></span></a>`,
      )
      .join('')}
    </section>${studioFoot()}`
}

let touch
main.addEventListener(
  'touchstart',
  (e) => {
    touch = e.touches.length === 1 && e.target.closest('.slide') ? e.touches[0] : null
  },
  { passive: true },
)
main.addEventListener(
  'touchend',
  (e) => {
    if (!touch || page !== 'work') return
    const dx = touch.clientX - e.changedTouches[0].clientX
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(touch.clientY - e.changedTouches[0].clientY)) {
      if (e.cancelable) e.preventDefault()
      select(current + Math.sign(dx), Math.sign(dx))
    }
    touch = null
  },
  { passive: false },
)

function clock() {
  const now = new Date()
  const time = now.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    second: '2-digit',
    timeZone: 'Asia/Dhaka',
  })
  const hour24 = new Intl.DateTimeFormat('en-US', {
    hour: 'numeric',
    hour12: false,
    timeZone: 'Asia/Dhaka',
  }).format(now)
  const greeting = greetingForHour(hour24)
  const date = now.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'Asia/Dhaka',
  })
  const timeEl = document.querySelector('header .live-time')
  if (timeEl) {
    timeEl.textContent = time
    timeEl.setAttribute('datetime', now.toISOString())
  }
  const dateTextEl = document.querySelector('header .live-date-text')
  if (dateTextEl) {
    dateTextEl.textContent = `${date} · BST`
  }
  document.querySelectorAll('[data-live-greeting]').forEach((el) => {
    el.textContent = greeting
  })
  document.querySelectorAll('[data-live-datetime]').forEach((el) => {
    el.textContent = `${greeting} · ${date} · ${time} BST`
  })
  updateCountdown2027(now)
  const [h, m, s = 0] = time.match(/\d+/g).map(Number)
  const clockEl = document.querySelector('.clock')
  if (clockEl) {
    clockEl.style.setProperty('--h', (h % 12) * 30 + m / 2 + 'deg')
    clockEl.style.setProperty('--m', m * 6 + s / 10 + 'deg')
  }
}
const NY_TARGET_MS = Date.parse('2027-01-01T00:00:00+06:00')
let nyConfettiFrame = 0

function updateCountdown2027(now = new Date()) {
  const diff = NY_TARGET_MS - now.getTime()
  const headlineEl = document.querySelector('[data-ny-headline]')
  const timerRow = document.querySelector('[data-ny-timer-row]')
  if (diff <= 0) {
    document.querySelectorAll('[data-ny-countdown]').forEach((el) => {
      el.textContent = 'Happy New Year 2027! Wishing you a bold year from Khagrachari.'
    })
    if (headlineEl) headlineEl.textContent = 'Happy New Year'
    if (timerRow) timerRow.hidden = true
    return
  }
  const totalSec = Math.floor(diff / 1000)
  const days = Math.floor(totalSec / 86400)
  const hours = Math.floor((totalSec % 86400) / 3600)
  const minutes = Math.floor((totalSec % 3600) / 60)
  const seconds = totalSec % 60
  const label = `${num(days)}d ${num(hours)}h ${num(minutes)}m ${num(seconds)}s until 2027 (BST)`
  document.querySelectorAll('[data-ny-countdown]').forEach((el) => {
    el.textContent = label
  })
  const setVal = (sel, val) => {
    const el = document.querySelector(sel)
    if (el) el.textContent = num(val)
  }
  setVal('[data-ny-d]', days)
  setVal('[data-ny-h]', hours)
  setVal('[data-ny-m]', minutes)
  setVal('[data-ny-s]', seconds)
  if (headlineEl) headlineEl.textContent = 'Season’s Greetings & Warm Wishes for'
  if (timerRow) timerRow.hidden = false
}

function getNyRecipient() {
  const input = document.querySelector('[data-ny-name]')
  return (input?.value || '').trim()
}

function buildNyMessage(recipient) {
  return `${recipient ? `Dear ${recipient},\n\n` : ''}Happy New Year 2027 from Studio Dynasty!\n\nThank you for creating, collaborating, and trusting us. May 2027 bring bold ideas, clear direction, and lasting legacy.\n\n— Shujan Bikash Tripura\nKhagrachari, Bangladesh`
}

function buildNyShareUrl(recipient) {
  const base = location.href.split('#')[0]
  return recipient ? `${base}#2027?to=${encodeURIComponent(recipient)}` : `${base}#2027`
}

function syncNyPersonalization() {
  const name = getNyRecipient()
  const salutation = document.querySelector('[data-ny-salutation]')
  if (salutation) salutation.textContent = name ? `Dear ${name},` : 'Dear Friends, Clients & Creators,'
  const wa = document.querySelector('[data-ny-wa]')
  if (wa) wa.href = `https://wa.me/?text=${encodeURIComponent(buildNyMessage(name))}`
}

function launchConfetti() {
  const canvas = document.querySelector('.ny-canvas')
  if (!canvas || reduced.matches) return
  cancelAnimationFrame(nyConfettiFrame)
  const dpr = Math.min(window.devicePixelRatio || 1, 2)
  canvas.width = Math.floor(innerWidth * dpr)
  canvas.height = Math.floor(innerHeight * dpr)
  const ctx = canvas.getContext('2d')
  if (!ctx) return
  ctx.scale(dpr, dpr)
  const colors = ['#ff542f', '#fff2a9', '#006a4e', '#f42a41', '#f7f4ec', '#ddff65']
  const pieces = Array.from({ length: 110 }, (_, i) => ({
    x: innerWidth * (0.15 + Math.random() * 0.7),
    y: innerHeight * (0.28 + Math.random() * 0.14),
    vx: (Math.random() - 0.5) * 14,
    vy: -(7 + Math.random() * 11),
    size: 5 + Math.random() * 8,
    rot: Math.random() * Math.PI * 2,
    vrot: (Math.random() - 0.5) * 0.22,
    color: colors[i % colors.length],
    circle: i % 4 === 0,
  }))
  const start = performance.now()
  const step = (now) => {
    const elapsed = now - start
    ctx.clearRect(0, 0, innerWidth, innerHeight)
    const alpha = Math.max(0, 1 - Math.max(0, elapsed - 2200) / 1400)
    ctx.globalAlpha = alpha
    let alive = false
    for (const p of pieces) {
      p.x += p.vx
      p.y += p.vy
      p.vy += 0.28
      p.vx *= 0.992
      p.rot += p.vrot
      if (p.y < innerHeight + 40 && alpha > 0.01) alive = true
      ctx.save()
      ctx.translate(p.x, p.y)
      ctx.rotate(p.rot)
      ctx.fillStyle = p.color
      if (p.circle) {
        ctx.beginPath()
        ctx.arc(0, 0, p.size * 0.45, 0, Math.PI * 2)
        ctx.fill()
      } else {
        ctx.fillRect(-p.size / 2, -p.size * 0.3, p.size, p.size * 0.6)
      }
      ctx.restore()
    }
    if (alive && elapsed < 3800) {
      nyConfettiFrame = requestAnimationFrame(step)
    } else {
      ctx.clearRect(0, 0, innerWidth, innerHeight)
    }
  }
  nyConfettiFrame = requestAnimationFrame(step)
}

function setNyStatus(msg) {
  const el = document.querySelector('[data-ny-status]')
  if (el) el.textContent = msg
}

clock()
const clockTimer = setInterval(clock, 1000)
const weatherTimer = setInterval(() => loadWeather(false), 15 * 60 * 1000)
window.addEventListener('pagehide', () => {
  clearInterval(clockTimer)
  clearInterval(weatherTimer)
  cancelAnimationFrame(nyConfettiFrame)
})

const entrances = new IntersectionObserver((entries) => {
  for (const { target, isIntersecting } of entries) {
    if (!isIntersecting) continue
    entrances.unobserve(target)
    if (reduced.matches) continue
    target.animate(
      target.matches('figure,.print')
        ? [{ clipPath: 'inset(0 0 22% 0)' }, { clipPath: 'inset(0)' }]
        : [
            { opacity: 0.3, transform: 'translateY(36px)' },
            { opacity: 1, transform: 'none' },
          ],
      { duration: 680, easing: 'cubic-bezier(.18,.78,.16,1)' },
    )
  }
})
let unsent
let photos = [],
  position = 0,
  quote = 0,
  sign = 0,
  chapters = []
function showPhoto(i) {
  position = (i + photos.length) % photos.length
  const source = photos[position]
  const image = viewer.querySelector('img')
  image.src = source.querySelector('img').src
  image.alt = source.querySelector('img').alt
  viewer.querySelector('[role=status]').textContent = source.dataset.photoName
  viewer.querySelector('.zoom-count').textContent =
    page === 'case' ? projects[current].title : num(position + 1) + ' / ' + num(photos.length)
  if (!viewer.open) viewer.showModal()
  else if (!reduced.matches) image.animate([{ opacity: 0.3 }, { opacity: 1 }], { duration: 240 })
}
function moveTo(target) {
  target.scrollIntoView({ behavior: reduced.matches ? 'instant' : 'smooth' })
}
function updateChapters() {
  if (!chapters.length) return
  const active = Math.max(
    0,
    chapters.findLastIndex((el) => el.getBoundingClientRect().top <= innerHeight * 0.31),
  )
  main
    .querySelectorAll('[data-chapter]')
    .forEach((btn, i) => btn.setAttribute('aria-pressed', i === active))
}
let lastHash,
  saving,
  lastSaved = 0
window.addEventListener(
  'scroll',
  () => {
    if (saving || lastHash !== location.hash) return
    saving = requestAnimationFrame(() => {
      saving = 0
      if (lastHash !== location.hash) return
      updateChapters()
      // Snapshot positions sparingly to respect browser limits on History API writes.
      if (history.state?.y !== scrollY && performance.now() - lastSaved > 500) {
        lastSaved = performance.now()
        history.replaceState({ ...history.state, y: scrollY }, '')
      }
    })
  },
  { passive: true },
)

// The case palette applies to the entire document, including overscroll and the viewer.
// Project imagery and proof artwork keep their own inks.
function setPageColors(project) {
  let surface, color
  if (project) {
    surface = project.surface
    color = project.color
  } else if (theme === 'light') {
    if (page === 'about') {
      surface = '#dff7dd'
      color = '#141210'
    } else if (page === 'contact') {
      surface = '#f7f1d9'
      color = '#141210'
    } else {
      surface = '#f5f1e6'
      color = '#141210'
    }
  } else {
    if (page === 'about') {
      surface = '#b2f4ae'
      color = '#10100f'
    } else if (page === 'contact') {
      surface = '#fff2a9'
      color = '#10100f'
    } else if (page === 'work' || page === 'index') {
      surface = '#000000'
      color = page === 'work' ? '#ffffff' : '#fff2a9'
    } else {
      surface = '#10100f'
      color = '#fff2a9'
    }
  }
  const root = document.documentElement
  root.style.setProperty('--surface', surface)
  root.style.setProperty('--color', color)
  document.querySelector('meta[name="theme-color"]').content = surface
  const icon = document.querySelector('.brand img')
  if (icon) icon.src = markSvg(color, surface)
}

function render(initial = false) {
  entrances.disconnect()
  viewer.close()
  lastHash = location.hash
  const rawRouteFull = lastHash.slice(1) || 'work'
  const [rawRoute, rawQuery = ''] = rawRouteFull.split('?')
  const isHomeAnchor = rawRoute === 'services' || rawRoute === 'weather'
  const route = isHomeAnchor ? 'work' : rawRoute
  const nyRecipient = route === '2027' ? new URLSearchParams(rawQuery).get('to') || '' : ''
  const idx = projects.findIndex((p) => route === 'case/' + p.id)
  if (page === 'contact') unsent = Object.fromEntries(new FormData(main.querySelector('form')))
  const from = page
  page = idx >= 0 ? 'case' : route
  current = idx >= 0 ? idx : (history.state?.current ?? current)
  sign = 0
  quote = 0
  if (page === 'case' && !history.state?.origin)
    history.replaceState({ ...history.state, origin: from === 'index' ? 'index' : 'work' }, '')
  const p = projects[current]
  document.body.dataset.page = page
  setPageColors(page === 'case' ? p : null)
  document.querySelectorAll('nav a').forEach((el) => {
    const activeHash = isHomeAnchor
      ? '#' + rawRoute
      : page === '2027'
        ? ''
        : '#' + (['about', 'contact'].includes(page) ? page : 'work')
    if (activeHash && el.hash === activeHash) el.setAttribute('aria-current', 'page')
    else el.removeAttribute('aria-current')
  })
  let name
  switch (page) {
    case 'work':
      main.innerHTML = work()
      select(current)
      renderWeather()
      name = 'Shujan Bikash Tripura'
      break
    case 'index':
      main.innerHTML = indexPage()
      name = 'Full index'
      break
    case 'case':
      main.innerHTML = study(p)
      name = p.title
      break
    case 'about':
      main.innerHTML = about()
      name = 'Profile'
      break
    case 'contact':
      main.innerHTML = contact()
      for (const [key, value] of Object.entries(unsent ?? {}))
        main.querySelector('form').elements.namedItem(key).value = value
      name = 'Inquiries'
      break
    case '2027':
      main.innerHTML = greeting2027(nyRecipient)
      updateCountdown2027()
      setTimeout(launchConfetti, 220)
      name = '2027 Greetings'
      break
    default:
      main.innerHTML =
        '<div class="lost"><h1>Sheet not found</h1><a href="#work">Return to work →</a></div>'
      name = 'Sheet not found'
  }
  document.title = name + ' — Studio Dynasty'
  photos = [...main.querySelectorAll('.zoom')]
  chapters = [...main.querySelectorAll('.chapter')]
  const { y, focus, jump } = history.state ?? {}
  const effectiveJump = jump || (isHomeAnchor ? rawRoute : undefined)
  const link = focus && main.querySelectorAll('a')[focus - 1]
  window.scrollTo({ top: effectiveJump && y == null ? 0 : (y ?? 0), behavior: 'instant' })
  if (effectiveJump && y == null) document.getElementById(effectiveJump)?.scrollIntoView()
  if (!initial) {
    const target =
      link ||
      (from === 'case' && page === 'index'
        ? main.querySelectorAll('.row')[current]
        : from === 'case' && page === 'work'
          ? main.querySelector('.slide')
          : effectiveJump
            ? document.getElementById(effectiveJump)
            : main)
    target?.focus({ preventScroll: true })
    if (target?.matches('.row')) target.scrollIntoView({ block: 'nearest' })
  }
  main.querySelectorAll('[data-enter]').forEach((el) => entrances.observe(el))
  updateChapters()
  clock()
}
history.scrollRestoration = 'manual'
let navigation = 0
function changePage() {
  const id = ++navigation
  document.querySelector('#intro')?.remove()
  transition?.skipTransition()
  if (!reduced.matches && document.startViewTransition) {
    transition = document.startViewTransition(() => {
      if (id === navigation) render()
    })
    // Chromium rejects ready when an incoming navigation supersedes this one.
    transition.ready.catch((error) => {
      if (error.name !== 'AbortError') console.error(error)
    })
  } else render()
}
window.addEventListener('hashchange', changePage)
function turnSign() {
  sign = (sign + 1) % homeSigns.length
  const buttons = [...main.querySelectorAll('.stack button')]
  buttons.forEach((b, i) => {
    const card = (i - sign + buttons.length) % buttons.length
    b.style.setProperty('--card', card)
    b.inert = i !== sign
  })
  main.querySelector('.flip span').textContent = num(sign + 1) + ' / ' + homeSigns[sign][1]
}
function draft() {
  const data = new FormData(main.querySelector('form'))
  const name = data.get('sender').trim()
  const body = 'Hello Shujan & Studio Dynasty,\n\n' + data.get('note').trim() + (name ? '\n\n' + name : '')
  return { subject: data.get('subject'), body }
}
main.addEventListener('submit', (e) => {
  e.preventDefault()
  const { subject, body } = draft()
  e.target.querySelector('[role=status]').textContent = 'No mail app opening? Copy the draft here.'
  location.href =
    'mailto:' +
    email +
    '?subject=' +
    encodeURIComponent(subject) +
    '&body=' +
    encodeURIComponent(body)
})
async function copyText(button) {
  const mode = button.dataset.copy
  const isAddress = mode === 'address'
  const isPhone = mode === 'whatsapp'
  const status = button.closest(isAddress || isPhone ? 'div' : 'form').querySelector('[role=status]')
  const text = isAddress ? email : isPhone ? whatsapp : draft().subject + '\n\n' + draft().body
  try {
    await navigator.clipboard.writeText(text)
    status.textContent = isAddress ? 'Email copied!' : isPhone ? 'WhatsApp copied!' : 'Note copied!'
  } catch {
    status.textContent = isAddress || isPhone ? 'Highlight and copy above.' : text
    const range = document.createRange()
    range.selectNodeContents(
      isAddress
        ? main.querySelector('.email')
        : isPhone
          ? main.querySelector('.whatsapp')
          : status,
    )
    window.getSelection().removeAllRanges()
    window.getSelection().addRange(range)
  }
}
document.addEventListener('click', (e) => {
  if (e.target === viewer) {
    viewer.close()
    return
  }
  const link = e.target.closest('a[href^="#"]')
  if (link && !e.altKey && !e.shiftKey && !e.ctrlKey && !e.metaKey) {
    e.preventDefault()
    const focus = [...main.querySelectorAll('a')].indexOf(link) + 1
    if (link.hash === '#services' || link.hash === '#weather') {
      const targetId = link.hash.slice(1)
      if (page === 'work') {
        const el = document.getElementById(targetId)
        if (el) moveTo(el)
        return
      }
      history.replaceState({ ...history.state, y: scrollY, focus }, '')
      history.pushState({ jump: targetId }, '', link.hash)
      changePage()
      return
    }
    if (link.hash === location.hash || (!location.hash && link.hash === '#work')) {
      if (page === 'work' && current !== 0) select(0, -1)
      moveTo(document.querySelector('header'))
      return
    }
    history.replaceState({ ...history.state, y: scrollY, focus }, '')
    const origin = link.matches('.next') ? history.state?.origin : undefined
    history.pushState({ jump: link.dataset.jump, origin }, '', link.hash)
    changePage()
    return
  }
  const b = e.target.closest('button')
  if (!b) return
  const d = b.dataset
  if (d.dir) select(current + Number(d.dir), Number(d.dir))
  if (d.pos !== undefined && +d.pos !== current) select(+d.pos, +d.pos - current)
  if (b.matches('.zoom')) showPhoto(photos.indexOf(b))
  if (d.photo) showPhoto(position + Number(d.photo))
  if ('close' in d) viewer.close()
  if ('top' in d) {
    moveTo(document.querySelector('header'))
    document.querySelector('.brand').focus({ preventScroll: true })
  }
  if ('chapter' in d) moveTo(chapters[d.chapter])
  if ('turn' in d) {
    turnSign()
    if (b.closest('.stack'))
      main.querySelector('.stack button:not([inert])').focus({ preventScroll: true })
  }
  if ('more' in d) moveTo(main.querySelector('.start'))
  if ('quote' in d) {
    quote = (quote + Number(d.quote) + testimonials.length) % testimonials.length
    const block = main.querySelector('blockquote')
    block.textContent = testimonials[quote][0]
    main.querySelector('.source').textContent = testimonials[quote][1]
    main.querySelector('.turns span').textContent =
      num(quote + 1) + ' / ' + num(testimonials.length)
    if (!reduced.matches)
      block.animate(
        [
          { opacity: 0.3, translate: '0 10px' },
          { opacity: 1, translate: 'none' },
        ],
        { duration: 270 },
      )
  }
  if ('stamp' in d) {
    sign = (sign + 1) % stamps.length
    b.innerHTML = img(...stamps[sign], true)
    b.setAttribute('aria-label', stamps[sign][1] + '. Cycle to next stamp')
  }
  if ('copy' in d) copyText(b)
  if ('setting' in d || 'leaf' in d) refreshProof(b)
  if ('themeToggle' in d) applyTheme(theme === 'dark' ? 'light' : 'dark')
  if ('weatherRefresh' in d) loadWeather(true)
  if (d.tempUnit) {
    weatherState.unit = d.tempUnit === 'F' ? 'F' : 'C'
    writeStorage(TEMP_UNIT_KEY, weatherState.unit)
    renderWeather()
  }
  if ('nyConfetti' in d) {
    launchConfetti()
    setNyStatus('Happy New Year 2027 from Studio Dynasty!')
  }
  if (d.nyPalette) {
    const poster = document.getElementById('ny-poster')
    if (poster) poster.dataset.nyTheme = d.nyPalette
    document.querySelectorAll('[data-ny-palette]').forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.nyPalette === d.nyPalette))
    })
  }
  if ('nyCopyLink' in d) {
    const url = buildNyShareUrl(getNyRecipient())
    navigator.clipboard
      ?.writeText(url)
      .then(() => setNyStatus('Shareable 2027 greeting link copied!'))
      .catch(() => setNyStatus(url))
  }
  if ('nyCopyMsg' in d) {
    const msg = buildNyMessage(getNyRecipient())
    navigator.clipboard
      ?.writeText(msg)
      .then(() => setNyStatus('2027 greeting message copied — ready to paste!'))
      .catch(() => setNyStatus('Highlight and copy your greeting above.'))
  }
  if ('nyPrint' in d) window.print()
})
main.addEventListener('input', (e) => {
  if (e.target.matches('.lab input')) refreshProof(e.target)
  if (e.target.matches('[data-ny-name]')) syncNyPersonalization()
})
document.addEventListener('keydown', (e) => {
  if (e.altKey || e.metaKey || e.ctrlKey || e.target.matches('input,select,textarea')) return
  const dir = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0
  if (viewer.open) {
    if (dir) showPhoto(position + dir)
    return
  }
  if (dir && page === 'work' && scrollY < innerHeight * 0.75) select(current + dir, dir)
  else if (e.key === 'Escape' && page !== 'work') location.hash = 'work'
})
document.documentElement.dataset.theme = theme
updateThemeButton()
render(true)
loadWeather(false)

// The bar follows the actual critical assets. The closing stack peels back even on a warm cache.
function introduce() {
  const intro = document.querySelector('#intro')
  if (!intro || page !== 'work' || reduced.matches) {
    intro?.remove()
    return
  }
  intro.innerHTML = `<div class="loader">
   <div class="piles">${projects.map((p) => img(p.id + '-load', '', true)).join('')}${smile}</div>
   <div class="loader-label">Inking one last plate…</div>
   <div class="loadbar"><i></i></div>
 </div>`
  intro.hidden = false
  const ready = [
    document.fonts.ready,
    main.querySelector('img')?.decode(),
    ...[...intro.querySelectorAll('img')].map((image) => image.decode()),
  ]
  let count = 0
  const advance = () => intro.style.setProperty('--loaded', ++count / ready.length)
  const done = Promise.all(ready.map((task) => Promise.resolve(task).then(advance, advance)))
  const finish = () => intro.remove()
  const exit = () => {
    if (!intro.isConnected) return
    intro.classList.add('leave')
    setTimeout(() => {
      if (intro.isConnected)
        intro.querySelector('.loader-label').textContent = 'Right off the rollers!'
    }, 390)
    intro.addEventListener('animationend', (e) => {
      if (e.target === intro) finish()
    })
  }
  Promise.race([done, new Promise((resolve) => setTimeout(resolve, 2000))]).then(exit)
  setTimeout(finish, 3300)
  window.addEventListener('keydown', finish, { once: true })
  window.addEventListener('pointerdown', finish, { once: true })
}
introduce()
