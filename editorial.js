// Shared editing furniture. Each story below has its own sequence and grid.
function observations(project, refs, caption) {
  return `<figure class="studies" data-enter>${refs.map(([id, alt]) => img(project + '-' + id, alt)).join('')}<figcaption>${caption}</figcaption></figure>`
}
function legend(p) {
  return designNotes(
    p,
    `<dl class="legend folio">
    <div><dt>Studio</dt><dd>Studio Dynasty, ${p.year}</dd></div>
    <div><dt>Founder</dt><dd>Shujan Bikash Tripura</dd></div>
    <div><dt>Role</dt><dd>${p.role}</dd></div>
    <div><dt>Outputs</dt><dd>${p.media}</dd></div>
  </dl>`,
  )
}
function decisions(p, s) {
  return `<section class="decisions">
   <h2 data-enter>${s.trial}</h2>
   <div class="tests">${s.options
     .map(
       ([title, note], i) => `<div class="test" data-enter>
     <div class="proposal" aria-hidden="true">${proposal(p.id, i)}</div>
     <div><h3>${title}</h3><p>${note}</p></div>
   </div>`,
     )
     .join('')}</div>
 </section>`
}
function proofSection(p, s) {
  return `<section class="lab bleed chapter">
  <div class="lab-note"><span>Live specimen</span><h2>${s.lab}</h2><p>${s.instruction}</p>${proofControls(p.id)}</div>
  <div class="stage" role="img" aria-label="${p.title} live design study">${proof(p.id)}</div>
 </section>`
}
const photoKey = (p, title, cls = '') =>
  photo(p.id + '-story', stories[p.id].portrait, title, 'key-art ' + cls)
const photoDraft = (p, s, title) => photo(p.id + (s.processArt || '-desk'), s.desk, title, 'sketch')
const photoUse = (p, s) => photo(p.id + (s.finalArt || '-use'), s.use, s.caption, 'final-art')
const steps = (lines) =>
  `<h2 class="steps" data-enter>${lines.map((line) => `<span>${line}</span>`).join(' ')}</h2>`
const storyPages = {
  dynasty(p, s) {
    return `<section class="chapter midnight">
    <h2 class="ambient" data-enter>${p.lead}</h2>
    <div class="parts">
      <span class="folio">Edition 01<br>Studio Dynasty, 2026</span>
      <p>${p.brief}</p>
      <div><h3>${s.question}</h3><p>${s.note}</p></div>
    </div>
    <div class="negatives">
      ${photoKey(p, 'Vermilion press proof')}
      <div class="sliver" data-enter aria-hidden="true">${img('dynasty-cut1', '')}</div>
      ${photo('dynasty-floor', 'Studio Dynasty modular ink registration plates under gallery lighting.', 'Press plate', 'club')}
      <div class="meter" data-enter aria-hidden="true">${drawing(224, 216, wave(72))}</div>
      <div class="sliver Xerox" data-enter aria-hidden="true">${img('dynasty-cut2', '')}</div>
    </div>
    ${legend(p)}
    <p class="sound-note" data-enter>Modular color planes lock the whole practice together without forcing any two projects to look identical.</p>
  </section>
  <section class="chapter paste">
    <div class="parts"><h2>${s.draft}</h2><p>${s.process}</p></div>
    ${photoDraft(p, s, 'Block studies / Vermilion and matte charcoal proofs')}
    <div class="type-cut" aria-hidden="true">${lettering('Dynasty')}</div>
    <div class="parts"><h2>${p.heading}</h2><p>${p.story}</p><p>${p.detail}</p></div>
  </section>
  ${decisions(p, s)}
  <blockquote class="double-beat" data-enter>${s.challenge}</blockquote>
  ${proofSection(p, s)}
  ${fieldNotes(p)}
  <section class="chapter twelve">
    <h2 data-enter>${s.object}</h2>
    ${photoUse(p, s)}
    <span class="folio">Hardcover monograph &amp; prints</span>
    <p>${s.application}</p><p>${s.lesson}</p>
  </section>`
  },
  aura(p, s) {
    return `<section class="chapter open-court">
    ${steps(['Everyday tech', 'staged cleanly', 'to explore.'])}
    <div class="baseline">
      ${photo('aura-detail', 'Cobalt and lime e-commerce grid system plate.', 'Grid system', 'shoe')}
      <div class="score"><span>${p.year}</span><span class="folio">Storefront<br>Drop 01</span></div>
      ${photoKey(p, 'Essentials kit')}
      <p class="serve">${p.brief}</p>
      <aside class="folio">Framing note<br>Clear silhouette.<br>Zero spec clutter.</aside>
      <div class="volley"><h3>${s.question}</h3><p>${s.note}</p><p>${p.story}</p></div>
    </div>
    ${legend(p)}
  </section>
  <section class="chapter chalk">
   ${steps(['The fastest way', 'to clarify products', 'was keeping the frame', 'sharp and calm.'])}
   <div class="tracing">${photoDraft(p, s, 'Storefront grid study')}
    <div><span class="folio">Layout study</span><h2>${s.draft}</h2><p>${s.process}</p>
    <h3>${p.heading}</h3><p>${p.detail}</p></div></div>
   ${decisions(p, s)}
  </section>
  ${proofSection(p, s)}
  <section class="chapter courtside">
    <div><h2>${s.object}</h2><p>${s.application}</p></div>
    ${photoUse(p, s)}
    ${fieldNotes(p)}
    <p data-enter>${s.lesson}</p>
  </section>`
  },
  solstice(p, s) {
    return `<section class="chapter juice">
    ${legend(p)}
    <h2 data-enter>Chilled daylight ${drawing(170, 170, '<g transform="translate(85 85)">' + sun(18) + '</g>')}<br>for the corner cooler.</h2>
    <div class="tin">
      ${photoKey(p, 'Matte yellow cans / Daylight proof')}
      <div><p>${p.brief}</p><p>${s.note}</p>
      ${observations(
        'solstice',
        [
          ['peel', 'Citrus yellow matte surface swatch.'],
          ['bite', 'Vermilion red spot ink calibration.'],
          ['glass', 'Neutral travertine and frost tone swatch.'],
        ],
        'Swatches / Yellow matte, vermilion spot, pale stone',
      )}</div>
      <span class="folio">Small batch</span>
    </div>
   </section>
   <section class="chapter quarter">
    <div class="bend"><h2>What holds up<br>at a <em>quarter</em> turn?</h2><span aria-hidden="true">¼</span></div>
    <div class="macro">
      ${photo('solstice-detail', 'Circular dial geometry test across curved aluminum sleeves.', 'Dial geometry', 'can-detail')}
      <div><h3>${p.heading}</h3><p>${p.story}</p></div>
      <figure class="study-mark"><div aria-hidden="true">${drawing(180, 180, '<g transform="translate(90 90)">' + sun(18) + '</g>')}</div><figcaption>Emblem / Two spot inks</figcaption></figure>
    </div>
    <div class="paper-cans"><div><h2>${s.draft}</h2><p>${s.process}</p></div>${photoDraft(p, s, 'Wrap diameter test')}</div>
    ${fieldNotes(p)}
    ${decisions(p, s)}
   </section>
   <blockquote class="squeeze" data-enter>A can’s true front almost always sits <em>thirty degrees</em> off center.</blockquote>
   ${proofSection(p, s)}
   <section class="chapter cold">
    <h2>${s.object}</h2>
    ${photoUse(p, s)}
    <div class="labels"><section><h3>On the shelf</h3><p>${s.application}</p></section>
    <section><h3>In the hand</h3><p>${p.detail}</p></section></div>
    <p class="last-drop">${s.lesson}</p>
   </section>`
  },
  heritage(p, s) {
    return `<div class="magazine">
   <section class="chapter mast">
    <div class="running folio"><span>Heritage</span><span>YouTube &amp; stories</span><span>Khagrachari, ${p.year}</span></div>
    <h2 data-enter>Tripura heritage,<br>nature &amp; <em>community.</em></h2>
    ${photoKey(p, 'Khagrachari sunrise')}
    <p>${p.brief}</p>
    <div class="editor">
      <aside class="folio">Channel note<br>Quiet story frames</aside>
      <div><h3>${s.question}</h3><p>${s.note}</p><p>${p.story}</p></div>
      ${photo('heritage-silhouette', 'Layered hill horizon pacing study plate.', 'Horizon frame', 'portrait-two')}
    </div>
    ${legend(p)}
   </section>
   <section class="chapter glare">
    <blockquote data-enter>“${s.challenge}”</blockquote>
    <div class="edit">
      ${photoDraft(p, s, 'Thumbnail sequence')}
      <div><h2>${s.draft}</h2><p>${s.process}</p><p>Consistent typography and natural warmth unify every episode into one unmistakable creative archive.</p></div>
      <aside class="folio">${p.heading}<br><br>${p.detail}</aside>
    </div>
    ${decisions(p, s)}
   </section>
  </div>
  ${proofSection(p, s)}
  <section class="chapter binding">
    <h2>${s.object}</h2>
    <div class="bound"><span class="folio">Khagrachari hills &amp;<br>cultural storytelling</span><p>${s.application}</p></div>
    ${photoUse(p, s)}
    ${fieldNotes(p)}
    <p>${s.lesson}</p>
    <p><a class="action" href="https://www.youtube.com/@tripurasujanbd" target="_blank" rel="noopener noreferrer">Watch the YouTube channel ${jump}</a></p>
  </section>`
  },
  petal(p, s) {
    return `<section class="chapter herbarium">
     <div class="running folio"><span>Petal</span><span>Botanical identity</span></div>
     <h2 data-enter>A tactile identity shaped<br>to carry by <em>hand.</em></h2>
     <div class="petals">
      ${photoKey(p, 'Anthurium & cotton bag')}
      <p>${p.brief}</p>
      ${photo('petal-detail', 'Blush cotton paper swatch and oxblood wax impression study.', 'Paper & wax', 'stamp-close')}
      <div><h3>${s.question}</h3><p>${s.note}</p></div>
     </div>
     ${legend(p)}
   </section>
   <section class="chapter letterpress">
     <div class="flourish" aria-hidden="true">P</div>
     <div class="stems"><h2>${s.draft}</h2><p>${s.process}</p>
     ${observations(
       'petal',
       [
         ['snip', 'Trimmed stem proportion swatch.'],
         ['tie', 'Twine tension and fold test.'],
         ['vase', 'Blush stock alongside crimson ink.'],
       ],
       'Wrap bench / Stem, fold, wax seal',
     )}</div>
     ${photoDraft(p, s, 'Stock & seal swatch study')}
     <div class="stages"><span class="folio">Cotton weight<br>and repeat</span><h3>${p.heading}</h3><p>${p.story}</p><p>${p.detail}</p></div>
   </section>
   ${decisions(p, s)}
   <blockquote class="fold" data-enter>“Even the folded corner of tissue should feel like <em>a quiet keepsake.</em>”</blockquote>
   ${proofSection(p, s)}
   <section class="chapter panes">
    <div class="running folio"><span>Petal</span><span>Tabletop view</span></div>
    <h2>${s.object}</h2>
    ${photoUse(p, s)}
    <div><p>${s.application}</p><p>${s.lesson}</p></div>
   </section>
   ${fieldNotes(p)}`
  },
}

function studioVisit() {
  return `<section class="ink-story">
    <div class="running folio"><span>Desk log</span><span>Ink calibration</span><span>Khagrachari, BD</span></div>
    <div class="press">
      <h2 class="flag">Pressing dry ink</h2>
      <p class="copy">What shows up once the brayer fades out? We always keep the final faded pull beside the master swatch.</p>
      ${photo('ink', 'Cobalt ink calibration pull across uncoated archival stock.', '01 / Worktable', 'ink-roller')}
      <div><p class="copy">One roll across wet pigment, then strip after strip pulled until the rubber runs bare. The opening band lands dense and flat. By pull three, cotton tooth begins breaking straight through the blue.</p>
      <p class="copy">Pinning those pale ghost sheets above the worktable reminds us to let paper grain do half the work.</p></div>
    </div>
  </section>`
}
function interview() {
  return `<section class="conversation">
    <div class="running folio"><span>Studio Q&amp;A</span><span>Three notes</span><span>Studio Dynasty</span></div>
    <h2 data-enter>How we shape work</h2>
    <div class="answers">
     <h3>Where does every identity begin?</h3>
     <p class="copy">At the hardest physical edge of the brief—a curved aluminum can, a stitched book gutter, or a creased cotton bag. Solve that object first and the digital system falls right into place.</p>
     <h3>Why stick to bold modular palettes?</h3>
     <p class="copy">Restraint frees up rhythm. Two calibrated inks plus honest paper weight outperform twenty gradients every time.</p>
    </div>
    <blockquote data-enter>“Make the layout hold up at arm’s length and across the street.”</blockquote>
    <div class="answers"><h3>How do you break through a stall?</h3>
     <p class="copy">Flip the physical scale. Shrink poster thumbnails to postage stamps, or zoom one detail curve to fill an entire wall sheet. Any imbalance jumps right off the table.</p>
    </div>
  </section>`
}
function sunday() {
  return `<section class="sunday">
   <div class="running folio"><span>Studio reel</span><span>Khagrachari, BD</span><span>Off hours</span></div>
   <h2 class="steps" data-enter><span>Slow</span> <span>sharp</span> <span>rituals</span></h2>
   <div class="diary">
     ${photo('bagel', 'Morning desk ritual graphic plate.', '09:12 / Morning desk', 'breakfast')}
     <p class="copy">Strong coffee, fresh contact sheets spread under morning glare, and quiet walks with a compact lens collecting vernacular lettering.</p>
     ${photo('walk', 'Street lettering archive plate.', '10:36 / Street archive', 'outside')}
     ${photo('records', 'Studio reference library plate.', '15:08 / Reference shelf', 'vinyl')}
     <div><p class="copy">Back in the flat file, archival sleeves and test pulls keep ideas tactile—ready to anchor the next brief.</p>
     <a href="#case/dynasty" class="action">Open Studio Dynasty ${jump}</a></div>
   </div>
 </section>`
}
