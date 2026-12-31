// Page spreads. Use classic scripts so the unpacked portfolio also opens from disk.
const markSvg = (fill, ink) =>
  'data:image/svg+xml,' +
  encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
    <g fill="${fill}">${repeat(12, (i) => `<ellipse cx="50" cy="26" rx="11" ry="26" transform="rotate(${i * 30} 50 50)"/>`)}</g>
    <g transform="rotate(-14 50 50)" fill="${ink}">
      <ellipse cx="40" cy="42" rx="4" ry="9"/><ellipse cx="60" cy="42" rx="4" ry="9"/>
      <path d="M29 56 Q48 84 71 56" fill="none" stroke="${ink}" stroke-width="5" stroke-linecap="round"/>
    </g></svg>`)
const smile = `<img class="flower" src="${markSvg('#ff542f', '#141210')}" alt="">`
const bdFlag = `<svg class="bd-flag" viewBox="0 0 20 12" width="20" height="12" role="img" aria-label="Bangladesh flag"><rect width="20" height="12" fill="#006a4e"/><circle cx="9" cy="6" r="4" fill="#f42a41"/></svg>`
const jump = '<span class="up"></span>'
const aboutLink = '<a href="#about" class="action">More about the studio ' + jump + '</a>'
const stamps = [
  ['stamp1', 'Studio Dynasty postal mark'],
  ['stamp2', 'Khagrachari edition stamp'],
  ['stamp3', 'Botanical wax seal stamp'],
  ['stamp4', 'Archive index stamp'],
]
const homeSigns = [
  ['pizza', 'Neon slice sign', 'Geometric study plate referencing neon storefront lettering.'],
  ['motors', 'Garage lettering', 'Bold yellow sans-serif block study inspired by garage doors.'],
  ['shoes', 'Cobbler storefront', 'Hand-brushed shopfront signage study in forest green.'],
]
const signNotes = [
  [
    'deli',
    'Corner deli awning',
    'Graphic study of a storefront awning.',
    'Four bold letters beside a sharp border rule carry the whole facade from half a block away.',
  ],
  [
    'wash',
    'Painted glass script',
    'Graphic study of window lettering in cobalt and gold.',
    'Hard drop shadows behind storefront paint keep lettering legible as street reflections shift.',
  ],
  [
    'fruit',
    'Sidewalk price board',
    'Graphic study of bold marker price cards.',
    'Oversized numerals filling every millimeter of board prove how far pure proportion goes without ornament.',
  ],
]
const services = [
  [
    '01',
    'Brand identity',
    'Logo systems, brand guidelines, colour and typography systems, stationery and cohesive brand assets.',
  ],
  [
    '02',
    'Graphic & social design',
    'Campaign visuals, social media creatives, advertisements, promotional graphics and templates.',
  ],
  [
    '03',
    'YouTube creative',
    'Channel identity, thumbnails, banners and visual storytelling for creators and growing channels.',
  ],
  [
    '04',
    'Website design',
    'Responsive websites and landing pages that make your offer easy to understand and act on.',
  ],
  [
    '05',
    'Creative production',
    'Visual concepts, content direction and creative assets that bring stories to life.',
  ],
  [
    '06',
    'Ongoing creative support',
    'Consistent monthly design support for brands that need a dependable creative partner.',
  ],
]
const pillars = [
  ['01', 'Strategy-led identity', 'Clear direction before decoration. Every detail serves your brand.'],
  ['02', 'Thoughtful craft', 'Modern, purposeful design with consistency across every touchpoint.'],
  ['03', 'Ready to use', 'Organised deliverables and practical assets built for real use.'],
]
const img = (file, alt, top = false) =>
  `<img src="${assetUrl(file)}" alt="${alt}" ${top ? 'fetchpriority="high"' : 'loading="lazy"'}>`
const studioFoot = () => `<div class="studio-foot">
  <div class="studio-foot-top">
    <span data-live-datetime class="live-foot-time"></span>
    <div class="studio-foot-links">
      <a href="#2027">2027 Greeting</a>
      <a href="https://www.facebook.com/shujantri" target="_blank" rel="noopener noreferrer">Facebook</a>
      <a href="https://www.youtube.com/@tripurasujanbd" target="_blank" rel="noopener noreferrer">YouTube</a>
      <a href="https://studiodynastybd.homes" target="_blank" rel="noopener noreferrer">Studio Site</a>
      <a href="https://sujantripurabd.xyz" target="_blank" rel="noopener noreferrer">Founder</a>
    </div>
  </div>
  <p class="studio-copy">© 2026 Studio Dynasty. All rights reserved. All visual identities, graphics, web designs, and digital content showcased herein are the exclusive intellectual property of Studio Dynasty (founded by Shujan Bikash Tripura) and may not be reproduced, distributed, or used without prior written permission.</p>
</div>`
const invitation = (bio = false) => `<section class="invite">
  <div class="edge"><span>Have a project in mind?</span><span>Khagrachari, Bangladesh ${bdFlag} · Working worldwide</span></div>
  <a class="hello" href="#contact" aria-label="Say hello and visit the contact page">${bio ? 'Let’s talk!' : lettering('Say hello!')}</a>
  <div class="edge">
    <div class="invite-actions">
      <a class="action" href="https://wa.me/8801857777749" target="_blank" rel="noopener noreferrer">Start on WhatsApp ${jump}</a>
      <a class="action" href="mailto:${email}">Email the studio ${jump}</a>
      <a class="action" href="#contact">Book a consultation ${jump}</a>
    </div>
    <button data-top>Return to top ↑</button>
  </div>
  <p class="invite-contact">+880 1857-777749 · ${email} · Studio Dynasty — Where vision becomes legacy.</p>
</section>${studioFoot()}`
function homeSpreads() {
  return `<section class="start spread"><div data-enter>
    <span class="start-kicker"><strong data-live-greeting class="kicker-greeting">Welcome</strong> · Independent creative studio · Khagrachari, Bangladesh ${bdFlag} · Working worldwide</span>
    <h2 class="big">Ideas deserve an identity that leaves a mark.</h2>
    <p class="copy">We build distinctive brands, thoughtful digital experiences and creative content for people ready to make their mark. Brand identity · Graphic design · Web design · YouTube and social creative.</p>
    ${aboutLink}
  </div><a href="#about" class="snapshot" aria-label="Read more about Shujan Bikash Tripura">${img('shujan', 'Shujan Bikash Tripura seated at his Studio Dynasty desk with a monitor and cinema camera.')}${smile}</a></section>
  <section class="ny-band" aria-label="2027 New Year greeting from Studio Dynasty">
    <div class="ny-band-main">
      <span class="sec-kicker">New Year Edition · Khagrachari, Bangladesh ${bdFlag}</span>
      <h2>Greetings for 2027</h2>
      <p class="ny-band-copy" data-ny-countdown>Counting down to 2027 in Bangladesh…</p>
    </div>
    <a class="ny-band-cta" href="#2027">Open 2027 Greeting Card ${jump}</a>
  </section>
  <section class="pillars" aria-label="Studio principles">
    ${pillars.map(([n, title, text]) => `<div class="pillar"><span class="pillar-num">${n}</span><h3>${title}</h3><p>${text}</p></div>`).join('')}
  </section>
  <section class="shelf spread">
    <h2 class="wide" data-enter>${lettering('In print')}</h2>
    <div class="edge"><span>Selected work / Projects &amp; creative practice</span><a href="#index">${grid} Project index</a></div>
    <div class="prints">${projects
      .map(
        (p, i) => `<a href="#case/${p.id}" data-enter class="print">
      <div>${img(p.id + '-shelf', p.shelf)}</div><div class="edge"><span>${num(i + 1)} / ${p.title}</span><span>${p.media} ${jump}</span></div>
    </a>`,
      )
      .join('')}</div>
  </section>
  <section class="services-sec" id="services" tabindex="-1">
    <span class="sec-kicker">What we do / Services</span>
    <div class="sec-head">
      <h2>Creative solutions, built around your vision.</h2>
      <p>From the first spark of an idea to the final digital experience, we help your business show up with clarity and confidence.</p>
    </div>
    <div class="services-grid">
      ${services.map(([n, title, desc]) => `<div class="service-item" data-enter><span class="service-num">${n} /</span><h3>${title}</h3><p>${desc}</p></div>`).join('')}
    </div>
  </section>
  <section class="weather-sec" id="weather" tabindex="-1" aria-label="Khagrachari weather update">
    <div class="weather-top">
      <div>
        <span class="sec-kicker">Live weather / Khagrachari, Bangladesh ${bdFlag}</span>
        <h2>Studio desk conditions, live from the hills.</h2>
      </div>
      <div class="weather-controls" aria-label="Weather controls">
        <button type="button" class="weather-ctrl" data-temp-unit="C" aria-pressed="true">°C</button>
        <span class="weather-ctrl-sep" aria-hidden="true">/</span>
        <button type="button" class="weather-ctrl" data-temp-unit="F" aria-pressed="false">°F</button>
        <button type="button" class="weather-ctrl weather-refresh" data-weather-refresh>Refresh ↻</button>
      </div>
    </div>
    <div class="weather-body" data-weather-body aria-live="polite">
      <p class="weather-state">Loading live weather for Khagrachari, Bangladesh…</p>
    </div>
  </section>
  <section class="folder spread">
    <div class="stack">
      ${homeSigns.map(([file, , alt], i) => `<button aria-label="View next archive plate" data-turn ${i ? 'inert' : ''} style="--card:${i}">${img(file, alt)}</button>`).join('')}
    </div>
    <div>
      <span>Archive specimens</span><h2 class="big">Found type</h2>
      <p class="copy">Street lettering, awnings, and painted glass documented on walks around the city. Tap through plates from the reference deck.</p>
      <div class="flip"><button data-turn aria-label="Show next plate">${arr}</button><span role="status">01 / ${homeSigns[0][1]}</span></div>
      <a class="action" href="#about" data-jump="signs">Explore notes &amp; archive ${jump}</a>
    </div>
  </section>${invitation()}`
}

function photo(file, alt, caption, cls = '', top = false) {
  return `<figure class="${cls}" ${top ? '' : 'data-enter'}>
  <button class="zoom" aria-label="Open larger photo, ${caption}" data-photo-name="${caption}">${img(file, alt, top)}<span aria-hidden="true">+</span></button>
  <figcaption>${caption}</figcaption>
 </figure>`
}
function study(p) {
  const s = stories[p.id],
    next = projects[(current + 1) % total]
  const back = history.state?.origin === 'index' ? 'index' : 'work'
  return `<article class="study ${p.layout} ${p.id}" style="--plate:${s.plate};--ink:${s.ink}">
  <div class="case-top"><a href="#${back}" class="back">${arr} Return to ${back}</a><span>Case study · ${p.year}</span></div>
  <h1>${lettering(p.title)}</h1>
  ${photo(p.id + (p.opening || '-print'), p.print, p.caption, 'outcome', true)}
  <div class="chapters" aria-label="Jump to project chapters">
    ${['Scope', 'Making', 'Proofs', 'In action'].map((n, i) => `<button data-chapter="${i}">${n}</button>`).join('')}
    <button data-top aria-label="Scroll to top">↑</button>
  </div>
  ${storyPages[p.id](p, s)}
  <a class="next" href="#case/${next.id}"><span>Up next ${arr}</span>${lettering(next.title)}</a>
 </article>${footer}${studioFoot()}`
}

const timeline = [
  [
    '2024',
    'Material foundations',
    'Petal launched the studio’s tactile packaging focus—testing dyed cotton paper weights, blind embossing, and pressed wax seals directly with botanical stems.',
    'petal',
  ],
  [
    '2025',
    'Packaging & channel stories',
    'Two distinct creative paths took shape: Solstice engineered bold matte beverage cans, while Heritage built visual storytelling for Tripura culture and Bangladeshi nature.',
    'solstice',
    'heritage',
  ],
  [
    '2026',
    'Identity systems & storefronts',
    'Studio Dynasty formalized its modular identity framework alongside Aura & Gadgets—bringing clean e-commerce visual systems to everyday essentials.',
    'dynasty',
    'aura',
  ],
]
const testimonials = [
  [
    '“Studio Dynasty brought a clear creative direction from day one. Every asset arrived organised and ready to put straight to work.”',
    'Storefront lead / Aura & Gadgets',
  ],
  [
    '“Thoughtful pacing and natural warmth turned individual videos about Khagrachari life into a cohesive, memorable channel.”',
    'Channel editor / Heritage Stories',
  ],
  [
    '“One identity. One creative direction. One lasting impression—consistent across every poster, web section, and release.”',
    'Practice motto / Studio Dynasty',
  ],
]
function about() {
  return `<article class="about">
    <h1>${lettering('Studio Dynasty')}</h1>
    <div class="portrait">${img('shujan', 'Shujan Bikash Tripura seated at his Studio Dynasty desk with a monitor and cinema camera.', true)}<img class="sticker" src="${markSvg('#ff542f', '#141210')}" alt=""></div>
    <div class="bio">
      <h2>A personal approach. A studio mindset.</h2>
      <p>I’m Shujan Bikash Tripura, founder of Studio Dynasty, based in Khagrachari, Bangladesh. I work with creators, entrepreneurs and growing businesses to turn ideas into clear, memorable visual identities and digital experiences.</p>
      <p>My approach is collaborative and practical: understand the story, find the right creative direction, refine the details and deliver assets you can confidently use.</p>
      <div class="invite-actions">
        <a class="action" href="#contact">Start a project ${jump}</a>
        <a class="action" href="https://sujantripurabd.xyz" target="_blank" rel="noopener noreferrer">Founder site ${jump}</a>
        <a class="action" href="https://www.youtube.com/@tripurasujanbd" target="_blank" rel="noopener noreferrer">YouTube ${jump}</a>
      </div>
    </div>
  </article>
  <section class="life spread">
    <div class="life-intro" data-enter><span>Where vision becomes legacy</span><h2>One identity. One direction. One lasting impression.</h2></div>
    <div class="reel"><p class="copy">A strong visual system stays unmistakable across every surface—whether framed as a brand mark, a YouTube channel grid, an e-commerce storefront, or a flagship web experience.</p>
      <p class="copy">Studio Dynasty combines crisp editorial craft with strategic clarity so businesses and creators stand out sharply in crowded feeds and shelves.</p>
      <p class="copy">Our creative practice also explores Tripura heritage, Bangladeshi nature, and community stories through digital content.</p></div>
    ${photo('heritage', 'Misty emerald layered hills of Khagrachari, Bangladesh at golden sunrise.', 'Khagrachari, Bangladesh / Heritage archive')}
  </section>
  ${studioVisit()}
  <section class="life resume spread">
    <h2 class="big">Selected arc</h2>
    <span>Five flagship projects shaping Studio Dynasty</span>
    ${timeline.map(([year, place, copy, ...items]) => `<div class="career" data-enter><span>${year}</span><h3>${place}</h3><div><p class="copy">${copy}</p>${items.map((x) => `<a class="action" href="#case/${x}">${x} ${jump}</a>`).join('')}</div></div>`).join('')}
  </section>
  ${interview()}
  <section class="signs spread" id="signs" tabindex="-1">
    <h2 class="wide" data-enter>Found type</h2>
    <div class="edge"><span>Studio Dynasty</span><span>Reference plates / 01–03</span></div>
    <div class="lineup">${signNotes.map(([file, title, alt, note], i) => `<div>${photo(file, alt, num(i + 1) + ' / ' + title)}<p class="copy">${note}</p></div>`).join('')}</div>
  </section>
  ${sunday()}
  <section class="voices spread"><div class="edge"><h2>Kind words</h2><span>Notes from collaborators</span></div>
    <div aria-live="polite"><blockquote>${testimonials[0][0]}</blockquote><span class="source">${testimonials[0][1]}</span></div>
    <div class="turns"><button data-quote="-1" aria-label="Show previous quote">${arr}</button><span>01 / 03</span><button data-quote="1" aria-label="Show next quote">${arr}</button></div>
  </section>${invitation(true)}`
}

function contact() {
  return `<article class="contact">
  <h1>${lettering('Say hello!')}</h1>
  <div class="mail">
    <div>
      <h2>Let’s make something remarkable.</h2>
      <p>Tell us what you’re building, what you need and when you need it. We’ll reply with a clear next step.</p>
      <a class="email" href="mailto:${email}">${email}</a>
      <div><button data-copy="address" class="action">Copy email</button><span role="status"></span></div>
      <a class="whatsapp" href="https://wa.me/8801857777749" target="_blank" rel="noopener noreferrer">WhatsApp ${whatsapp}</a>
      <div><button data-copy="whatsapp" class="action">Copy WhatsApp</button><span role="status"></span></div>
      <div class="invite-actions contact-social">
        <a class="action" href="https://www.facebook.com/shujantri" target="_blank" rel="noopener noreferrer">Facebook ${jump}</a>
        <a class="action" href="https://www.youtube.com/@tripurasujanbd" target="_blank" rel="noopener noreferrer">YouTube ${jump}</a>
        <a class="action" href="https://studiodynastybd.homes" target="_blank" rel="noopener noreferrer">Website ${jump}</a>
      </div>
      <p class="sample">Khagrachari, Bangladesh ${bdFlag} · Working worldwide</p>
    </div>
    <form class="postcard" aria-label="Send a project inquiry">
      <div class="edge"><h2>Postcard to Shujan</h2><button type="button" class="stamp" data-stamp aria-label="${stamps[0][1]}. Switch postage stamp">${img(...stamps[0], true)}</button></div>
      <label>Name<input required name="sender" maxlength="70" autocomplete="name" placeholder="Your name"></label>
      <label>Project type<select name="subject"><option>Visual identity</option><option>YouTube system</option><option>Modern web experience</option><option>Packaging &amp; print</option><option>Other inquiry</option></select></label>
      <label>Message<textarea name="note" rows="4" maxlength="850" required placeholder="Tell us about your project…"></textarea></label>
      <div class="edge"><button type="submit" class="action">Launch email draft ${jump}</button><button type="button" data-copy="draft">Copy message</button></div>
      <span role="status"></span>
    </form>
  </div>
  <div class="questions">
    <h2>Good to know / FAQ</h2><div>
    ${[
      [
        'Do you work with international clients?',
        'Yes. Studio Dynasty is based in Khagrachari, Bangladesh and partners remotely with founders, businesses, and digital creators worldwide.',
      ],
      [
        'How does a project begin?',
        'Reach out on WhatsApp or email with what you are building, what you need, and your timeline. We reply with a clear scope, quote, and next step.',
      ],
      [
        'How many revisions are included?',
        'Projects include structured revision rounds agreed upfront in your scope. Additional rounds can be added anytime before final handover.',
      ],
      [
        'How do payments work?',
        'Payment is 50% upfront to book your slot, and the remaining 50% upon approval prior to final source-file handover.',
      ],
      [
        'Can I request a custom website or larger project?',
        'Yes. Website and digital design projects, as well as larger brand scopes, are scoped and quoted individually around your exact deliverables.',
      ],
    ]
      .map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`)
      .join('')}
    </div>
  </div>
 </article><footer><a href="#index">${grid} Full archive</a>${aboutLink}</footer>${studioFoot()}`
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function greeting2027(recipient = '') {
  const safeName = escapeHtml(recipient.trim())
  const greetingLine = safeName ? `Dear ${safeName},` : 'Dear Friends, Clients & Creators,'
  const waText = encodeURIComponent(
    `${safeName ? `Dear ${recipient.trim()},\n\n` : ''}Happy New Year 2027 from Studio Dynasty!\n\nWishing you bold ideas, clear creative direction, and a year that leaves a lasting legacy.\n\n— Shujan Bikash Tripura\nKhagrachari, Bangladesh`,
  )
  return `<section class="ny-page" aria-label="2027 New Year Greeting Card from Studio Dynasty">
  <canvas class="ny-canvas" aria-hidden="true"></canvas>
  <div class="ny-topbar">
    <a href="#work" class="back">${arr} Return to work</a>
    <span class="ny-top-meta">Khagrachari, Bangladesh ${bdFlag} · <span data-ny-countdown>New Year 2027</span></span>
  </div>

  <article class="ny-poster" data-ny-theme="gold" id="ny-poster">
    <div class="ny-poster-head">
      <span>Studio Dynasty · New Year Edition</span>
      <span>Where vision becomes legacy</span>
    </div>

    <div class="ny-poster-center">
      <p class="ny-salutation" data-ny-salutation>${greetingLine}</p>
      <div class="ny-year-wrap" aria-label="2027">
        <span class="ny-year-kicker" data-ny-headline>Season’s Greetings &amp; Warm Wishes for</span>
        <h1 class="ny-year">2027</h1>
      </div>
      <p class="ny-message">
        Thank you for creating, collaborating, and trusting Studio Dynasty through every frame, identity, and digital launch. As we step into 2027 from the hills of Khagrachari, may this new year bring fearless ideas, sharp clarity, meaningful growth, and work that truly lasts.
      </p>
    </div>

    <div class="ny-timer-row" data-ny-timer-row aria-live="off">
      <div><strong data-ny-d>00</strong><span>Days</span></div>
      <div><strong data-ny-h>00</strong><span>Hours</span></div>
      <div><strong data-ny-m>00</strong><span>Minutes</span></div>
      <div><strong data-ny-s>00</strong><span>Seconds</span></div>
    </div>

    <div class="ny-wishes">
      <div class="ny-wish">
        <span>01 /</span>
        <h3>Bold Identity</h3>
        <p>Ideas that stand unmistakable across every screen, shelf, and story.</p>
      </div>
      <div class="ny-wish">
        <span>02 /</span>
        <h3>Creative Momentum</h3>
        <p>Consistent craft, fresh energy, and meaningful partnerships all year long.</p>
      </div>
      <div class="ny-wish">
        <span>03 /</span>
        <h3>Lasting Legacy</h3>
        <p>Building brands and digital experiences people remember well beyond 2027.</p>
      </div>
    </div>

    <div class="ny-poster-sign">
      <div class="ny-sig">
        <img src="${markSvg('#ff542f', '#141210')}" alt="" width="56" height="56" class="ny-sig-mark" />
        <div>
          <strong>Shujan Bikash Tripura</strong>
          <span>Founder, Studio Dynasty · Khagrachari, Bangladesh ${bdFlag}</span>
        </div>
      </div>
      <div class="ny-sig-links">
        <span>+880 1857-777749</span>
        <span>${email}</span>
      </div>
    </div>
  </article>

  <section class="ny-customizer" aria-label="Personalize and share your 2027 greeting card">
    <div class="ny-cust-grid">
      <label class="ny-field">
        <span>Personalize card for</span>
        <input type="text" maxlength="60" placeholder="Enter a name or team…" value="${safeName}" data-ny-name autocomplete="off" />
      </label>
      <div class="ny-palettes" role="group" aria-label="Card ink palette">
        <span class="ny-label">Poster palette</span>
        <div class="ny-palette-btns">
          <button type="button" data-ny-palette="gold" aria-pressed="true">Obsidian &amp; Gold</button>
          <button type="button" data-ny-palette="vermilion" aria-pressed="false">Vermilion Press</button>
          <button type="button" data-ny-palette="cream" aria-pressed="false">Archival Cream</button>
        </div>
      </div>
    </div>
    <div class="ny-actions">
      <button type="button" class="ny-btn-primary" data-ny-confetti>Celebrate 2027</button>
      <button type="button" class="action" data-ny-copy-link>Copy share link ${jump}</button>
      <button type="button" class="action" data-ny-copy-msg>Copy greeting text</button>
      <a class="action" data-ny-wa href="https://wa.me/?text=${waText}" target="_blank" rel="noopener noreferrer">Share on WhatsApp ${jump}</a>
      <button type="button" class="action" data-ny-print>Print / Save PDF</button>
    </div>
    <p class="ny-status" data-ny-status role="status" aria-live="polite"></p>
  </section>
</section>${studioFoot()}`
}
