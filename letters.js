// Hand-lettered display capitals. Each glyph is described on a 100-unit cap height.
const letters = {
  O: [
    145,
    'M27 0H118Q145 0 145 27V73Q145 100 118 100H27Q0 100 0 73V27Q0 0 27 0ZM49 26Q41 26 41 34V66Q41 74 49 74H96Q104 74 104 66V34Q104 26 96 26Z',
  ],
  F: [123, 'M0 0H123V26H41V41H117V66H41V100H0Z'],
  B: [
    141,
    'M0 0H114Q138 0 138 21V32Q138 45 125 48Q141 50 141 67V78Q141 100 117 100H0ZM41 23V39H92Q98 39 98 33V29Q98 23 92 23ZM41 60V77H94Q100 77 100 71V66Q100 60 94 60Z',
  ],
  E: [125, 'M0 0H125V25H41V38H120V61H41V75H125V100H0Z'],
  A: [159, 'M0 100L49 0H110L159 100H114L107 84H51L44 100ZM62 60H96L79 22Z'],
  T: [136, 'M0 0H136V28H89V100H47V28H0Z'],
  R: [
    145,
    'M0 0H114Q140 0 140 22V43Q140 63 120 64L148 100H99L76 68H41V100H0ZM41 25V45H92Q99 45 99 39V31Q99 25 92 25Z',
  ],
  L: [117, 'M0 0H41V72H117V100H0Z'],
  Y: [156, 'M0 0H50L78 38L107 0H156L99 64V100H57V64Z'],
  P: [137, 'M0 0H111Q137 0 137 24V47Q137 72 111 72H41V100H0ZM41 25V47H89Q96 47 96 41V31Q96 25 89 25Z'],
  U: [144, 'M0 0H41V65Q41 73 50 73H94Q103 73 103 65V0H144V73Q144 100 117 100H27Q0 100 0 73Z'],
  S: [
    139,
    'M0 66H41V70Q41 77 49 77H92Q99 77 99 71V69Q99 64 91 63L23 58Q0 56 0 37V22Q0 0 25 0H112Q137 0 137 22V31H97V29Q97 23 90 23H48Q40 23 40 28V30Q40 35 47 35L115 40Q139 42 139 62V77Q139 100 113 100H26Q0 100 0 78Z',
  ],
  I: [42, 'M0 0H42V100H0Z'],
  C: [
    144,
    'M144 56V73Q144 100 117 100H27Q0 100 0 73V27Q0 0 27 0H117Q144 0 144 27V43H103V34Q103 26 95 26H49Q41 26 41 34V66Q41 74 49 74H95Q103 74 103 66V56Z',
  ],
  M: [178, 'M0 100V0H61L89 60L117 0H178V100H139V27L105 100H73L39 27V100Z'],
  K: [150, 'M0 0H41V36H60L94 0H147L96 48L150 100H95L60 63H41V100H0Z'],
  H: [145, 'M0 0H41V36H104V0H145V100H104V64H41V100H0Z'],
  N: [151, 'M0 100V0H58L111 63V0H151V100H94L40 36V100Z'],
  G: [
    145,
    'M145 34H104V32Q104 25 97 25H49Q41 25 41 34V66Q41 75 49 75H97Q105 75 105 67V62H72V42H145V76Q145 100 118 100H27Q0 100 0 73V27Q0 0 27 0H118Q145 0 145 25Z',
  ],
  D: [144, 'M0 0H111Q144 0 144 29V71Q144 100 111 100H0ZM41 26V74H93Q103 74 103 64V36Q103 26 93 26Z'],
  '!': [42, 'M0 0H42L38 65H4ZM2 73H40V100H2Z'],
  ' ': [17, ''],
}

function lettering(title) {
  // New titles can use the full range of the installed typeface.
  if (Array.from(title.toUpperCase()).some((char) => !letters[char])) {
    const text = document.createElement('span')
    text.textContent = title.toUpperCase()
    return `<svg class="lettering" aria-hidden="true" viewBox="0 0 900 100" preserveAspectRatio="none" fill="currentColor"><text font-size="108" y="96" textLength="900" lengthAdjust="spacingAndGlyphs">${text.innerHTML}</text></svg><span class="sr">${text.innerHTML}</span>`
  }
  let x = 0
  const paths = Array.from(title.toUpperCase(), (char, i) => {
    const [width, d] = letters[char]
    if (['AT', 'LY', 'PA', 'TA'].includes(title.slice(i - 1, i + 1).toUpperCase())) x -= 22
    const path = `<g transform="translate(${x} 0)"><path style="--i:${i}" fill-rule="evenodd" d="${d}"/></g>`
    x += width + 5
    return path
  })
  return `<svg class="lettering" aria-hidden="true" viewBox="0 0 ${x - 5} 100" preserveAspectRatio="none" fill="currentColor">${paths.join('')}</svg><span class="sr">${title}</span>`
}
