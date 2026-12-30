// Each line pairs a short statement with the question and the change it led to.
const notebook = {
  dynasty: {
    label: 'Studio notes',
    notes: [
      [
        'Grid',
        'We locked every release onto a shifting vermilion block.',
        'The origin',
        'Early tests used a rigid twelve-column template that flattened posters and monographs into identical layouts.',
        'The shift',
        'Treating color planes like movable wood type preserved instant recognition while giving each project its own rhythm.',
      ],
      [
        'Ink',
        'We matched the vermilion mix on uncoated stock first.',
        'The proof sheet',
        'Digital mockups glowed orange-red on calibrated monitors, yet turned muddy brick once soaked into cotton paper.',
        'The match',
        'Pulling physical press swatches under window daylight let us dial the hex value back from the real dried ink.',
      ],
      [
        'Binding',
        'We kept the spine tight for crisp flat spreads.',
        'The leaf',
        'Thick hardcover boards normally hide graphic details down inside the gutter whenever a monograph lies open.',
        'The adjustment',
        'Smyth-sewn sections let wide geometric plates carry seamlessly from left margin straight across to right.',
      ],
    ],
  },
  aura: {
    label: 'Storefront notes',
    wide: true,
    notes: [
      [
        'Clarity',
        'We cleared spec clutter away from the product frames.',
        'The brief',
        'Accessories feel far more inviting when buyers see clean silhouette and finish first.',
        'The lock',
        'Every product rests on a uniform cobalt plinth with concise typography placed cleanly above.',
      ],
      [
        'Contrast',
        'We reserved electric lime for action points only.',
        'The scan',
        'Sprinkling bright accents across every corner blurred which button mattered most.',
        'The rule',
        'Lime highlights price beats, tags, and the single call to explore.',
      ],
      [
        'Scale',
        'We built the system from mobile feed squares upward.',
        'The grid',
        'Desktop hero banners look effortless once the tightest square social card stays crisp.',
        'The sync',
        'Every ad creative links straight back into the same storefront aesthetic.',
      ],
    ],
  },
  solstice: {
    label: 'Packaging notes',
    notes: [
      [
        'Emblem',
        'We distilled the sun dial down to one clean ring.',
        'The sketch',
        'Complex botanical crests turned fuzzy inside aluminum condensation droplets from three steps back.',
        'The cut',
        'Pairing a bold vermilion halo with fine internal meridians kept both elegance and distance punch.',
      ],
      [
        'Finish',
        'We chose matte yellow over glossy varnish.',
        'The glare',
        'Overhead cooler bulbs produced harsh vertical streaks across polished aluminum.',
        'The coat',
        'A velvet matte coat absorbs stray reflections and highlights real cold beads of condensation.',
      ],
      [
        'Scale',
        'We wrapped paper bands on chilled cans before printing.',
        'The twist',
        'On screen, the circular mark appeared perfectly balanced straight ahead.',
        'The trim',
        'Tightening the outer stroke kept the dial complete even when rotated sharply behind cooler glass.',
      ],
    ],
  },
  heritage: {
    label: 'Channel notes',
    notes: [
      [
        'Pacing',
        'We paired sweeping hill vistas with intimate craft stories.',
        'The feed',
        'Loud, uniform thumbnails flattened thoughtful documentaries about Khagrachari life.',
        'The rhythm',
        'Alternating misty golden landscapes with crisp typographic title frames builds real curiosity.',
      ],
      [
        'Color',
        'We trusted honest morning tones over artificial saturation.',
        'The test',
        'Harsh filters stripped away the soft fog drifting across terraced valleys.',
        'The grade',
        'Subtle warmth keeps Tripura heritage visuals grounded and unmistakable.',
      ],
      [
        'Hooks',
        'We kept thumbnail copy short enough to read in a glance.',
        'The phone',
        'Long phrases vanish inside small mobile recommendation grids.',
        'The lock',
        'Two to four crisp words carry the story without competing with the photograph.',
      ],
    ],
  },
  petal: {
    label: 'Material notes',
    wide: true,
    notes: [
      [
        'Paper',
        'We tested three blush cotton weights with real stems.',
        'The fold',
        'Thin tissue tore easily along crisp edges whenever thick anthurium stalks pushed outward.',
        'The stock',
        'Heavy dyed cotton holds sculptural creases while protecting glossy petals inside.',
      ],
      [
        'Seal',
        'We replaced glossy stickers with pressed oxblood wax.',
        'The touch',
        'Standard round labels felt rushed alongside handmade deckle-edge enclosure cards.',
        'The stamp',
        'A deep burgundy botanical impression anchors the fold with genuine tactile weight.',
      ],
      [
        'Color',
        'We kept the blush muted so crimson stems lead.',
        'The check',
        'Bright bubblegum pinks competed aggressively against glossy red blooms.',
        'The tint',
        'Softening the bag hue allowed the living anthurium to hold full focal contrast.',
      ],
    ],
  },
}

function designNotes(p, metadata) {
  const { notes, label, wide } = notebook[p.id]
  return `<section class="notebook ${wide ? 'panorama' : 'rail'}" data-notes aria-label="${p.title} design notes">
   ${metadata}
   <div class="note-layout">
    <div class="note-margin">
     <h2 class="folio">${label}</h2>
     <div class="note-tabs" role="tablist" aria-label="${label}" aria-orientation="${compactNotes.matches ? 'horizontal' : 'vertical'}">
     ${notes
       .map(
         (
           [name],
           i,
         ) => `<button type="button" id="tab-${i}" role="tab" data-note="${i}" aria-selected="${!i}" aria-controls="note-${i}" tabindex="${i ? -1 : 0}">
       <span>${name}</span>${arr}
      </button>`,
       )
       .join('')}
     </div>
    </div>
    <div class="note-pages">
     ${notes
       .map(
         (
           [, line, title, body, sub, detail],
           i,
         ) => `<div class="note-page" role="tabpanel" id="note-${i}" aria-labelledby="tab-${i}" tabindex="0" ${i ? 'inert' : ''}>
      <h3>${line}</h3>
      <div class="note-copy">
       <div><h4 class="folio">${title}</h4><p>${body}</p></div>
       <div><h4 class="folio">${sub}</h4><p>${detail}</p></div>
      </div>
     </div>`,
       )
       .join('')}
    </div>
   </div>
  </section>`
}

// A photograph and its corresponding row both point to the same caption.
const fieldbook = {
  dynasty: {
    label: 'In production',
    title: 'From press sheet to shelf',
    frames: [
      [
        'Ink pull',
        'At the screen',
        'Silkscreen registration study in vermilion red and matte black.',
        'Pulling full-bleed test sheets side by side exposed slight shifts between paper grain and digital color proofs before the main run locked.',
      ],
      [
        'Proof clip',
        'Worktable',
        'Binder clips holding uncoated cotton swatch stacks beside steel rules.',
        'Grouping cover boards, endpapers, and text stocks together clarifies weight contrast before sending the dummy to the bindery.',
      ],
      [
        'Folio edge',
        'Exhibition',
        'Geometric modular grid test plates aligned under side daylight.',
        'Checking hard copy under oblique natural light ensures embossed rules and crisp ink edges stay legible across gallery conditions.',
      ],
    ],
  },
  aura: {
    label: 'On the storefront',
    title: 'Built for everyday essentials',
    frames: [
      [
        'Hero tile',
        'Landing view',
        'Cobalt and lime storefront product staging study.',
        'Keeping hardware cleanly centered against matte stone lets shoppers assess silhouette instantly.',
      ],
      [
        'Ad card',
        'Social feed',
        'Square promotional graphic alignment plate.',
        'Matching aspect ratios across carousel ads keeps every drop visually unified.',
      ],
      [
        'Action cue',
        'Checkout path',
        'Minimal lime CTA contrast check.',
        'Reserving lime solely for interactive touchpoints guides eyes smoothly toward product pages.',
      ],
    ],
  },
  solstice: {
    label: 'Ink checks',
    title: 'Fresh off the press',
    frames: [
      [
        'Board stock',
        'Raw edge',
        'Sunny yellow carton stock and structural fold swatch.',
        'Flexing corners repeatedly verified that yellow pigment held clean along sharp folds without exposing chalky white fibers.',
      ],
      [
        'Red mix',
        'Spot draw',
        'Vermilion red circular dial drawdown study.',
        'Pulling a thin vermilion smear over matte yellow prevented the red ring from turning heavy or overly dark under cooler LEDs.',
      ],
      [
        'Surface beads',
        'Cooler check',
        'Chilled matte yellow can finish test study.',
        'Fine matte texture turns condensation droplets into crisp highlights that amplify the tactile citrus feel.',
      ],
    ],
  },
  heritage: {
    label: 'Across the channel',
    title: 'Visual storytelling system',
    frames: [
      [
        'Thumbnail',
        'Mobile feed',
        'Khagrachari landscape framing grid study.',
        'Clear foreground-to-horizon layering keeps stories sharp even when shrunk to phone width.',
      ],
      [
        'Banner',
        'Channel top',
        'Wide horizon safe-area alignment plate.',
        'Keeping primary titles centered inside desktop and TV safe zones protects every crop.',
      ],
      [
        'End screen',
        'Next episode',
        'Calm editorial transition plate.',
        'Subtle matching type guides viewers smoothly toward the next Tripura heritage film.',
      ],
    ],
  },
  petal: {
    label: 'At the wrap bar',
    title: 'Paired with every stem',
    frames: [
      [
        'Note card',
        'For a message',
        'Deckle-edge cotton enclosure card study.',
        'Leaving generous quiet margins around the wax seal gives handwritten notes ample room without crowding the emblem.',
      ],
      [
        'Cotton cord',
        'For the carry',
        'Blush bag handle and natural twine tension study.',
        'Reinforced folded gussets keep thick stems upright inside the tote without bowing the front face.',
      ],
      [
        'Wax mark',
        'Finishing touch',
        'Deep oxblood botanical seal detail plate.',
        'Pressing the seal slightly off-center echoes the organic bend of a fresh cut stem.',
      ],
    ],
  },
}

function fieldNotes(p) {
  const { title, label, frames } = fieldbook[p.id]
  return `<section class="fieldbook" data-notes aria-label="${title}">
   <span class="field-label folio">${label}</span>
   <h2>${title}</h2>
   <div class="field-shots" role="group" aria-label="Select a photograph">
   ${frames.map(([name, , alt], i) => `<button type="button" data-note="${i}" aria-label="Read about ${name.toLowerCase()}" aria-pressed="${!i}" aria-controls="field-details">${img(p.id + '-field' + (i + 1), alt)}</button>`).join('')}
   </div>
   <div class="field-rows" role="group" aria-label="Select a detail">
   ${frames
     .map(
       (
         [name, place],
         i,
       ) => `<button type="button" data-note="${i}" aria-pressed="${!i}" aria-controls="field-details">
    <span>${name}</span><span>${place}</span>${arr}
    </button>`,
     )
     .join('')}
   </div>
   <div class="field-details" id="field-details" aria-live="polite" aria-atomic="true">
     ${frames.map(([name, , , note], i) => `<div class="field-caption" ${i ? 'inert' : ''}><h3>${name}</h3><p>${note}</p></div>`).join('')}
   </div>
 </section>`
}

function chooseNote(button) {
  const area = button.closest('[data-notes]')
  const index = Number(button.dataset.note)
  if (button.matches('[aria-pressed="true"],[aria-selected="true"]')) return
  for (const control of area.querySelectorAll('[data-note]')) {
    const active = Number(control.dataset.note) === index
    const tab = control.getAttribute('role') === 'tab'
    control.setAttribute(tab ? 'aria-selected' : 'aria-pressed', active)
    if (tab) control.tabIndex = active ? 0 : -1
  }
  const pages = area.querySelectorAll('.note-page,.field-caption')
  pages.forEach((p, i) => (p.inert = i !== index))
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const active = pages[index]
    active.getAnimations().forEach((anim) => anim.cancel())
    active.animate(
      [
        { opacity: 0.25, translate: '0 8px' },
        { opacity: 1, translate: 'none' },
      ],
      { duration: 320, easing: 'cubic-bezier(.18,.78,.16,1)' },
    )
  }
}
document.addEventListener('click', (event) => {
  const button = event.target.closest('button[data-note]')
  if (button) chooseNote(button)
})
document.addEventListener('keydown', (event) => {
  const button = event.target.closest('button[data-note]')
  if (!button || event.altKey || event.metaKey || event.ctrlKey) return
  const group = button.parentElement
  const buttons = Array.from(group.querySelectorAll('button'))
  const current = buttons.indexOf(button)
  const keys = {
    Home: 0,
    End: buttons.length - 1,
    ArrowRight: current + 1,
    ArrowLeft: current - 1,
    ArrowUp: current - 1,
    ArrowDown: current + 1,
  }
  if (!Object.hasOwn(keys, event.key)) return
  event.preventDefault()
  const next = buttons[(keys[event.key] + buttons.length) % buttons.length]
  next.focus({ preventScroll: true })
  chooseNote(next)
  const bounds = next.getBoundingClientRect()
  if (bounds.top < 70 || bounds.bottom > innerHeight - 4) next.scrollIntoView({ block: 'nearest' })
})

const compactNotes = matchMedia('(max-width:700px)')
compactNotes.addEventListener('change', (e) =>
  document
    .querySelector('.note-tabs')
    ?.setAttribute('aria-orientation', e.matches ? 'horizontal' : 'vertical'),
)
