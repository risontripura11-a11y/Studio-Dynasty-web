import { readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { deflateRawSync } from 'node:zlib'

const root = process.cwd()

// Precompute CRC-32 lookup table
const crcTable = new Uint32Array(256)
for (let i = 0; i < 256; i++) {
  let c = i
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1
  crcTable[i] = c >>> 0
}
function crc32(buf) {
  let crc = 0xffffffff
  for (let i = 0; i < buf.length; i++) {
    crc = crcTable[(crc ^ buf[i]) & 0xff] ^ (crc >>> 8)
  }
  return (crc ^ 0xffffffff) >>> 0
}

function buildZip(entries) {
  const localParts = []
  const centralParts = []
  let offset = 0

  for (const { name, data, compress = true } of entries) {
    const nameBuf = Buffer.from(name, 'utf8')
    const raw = Buffer.isBuffer(data) ? data : Buffer.from(data)
    const crc = crc32(raw)
    const useDeflate = compress && raw.length > 0
    const body = useDeflate ? deflateRawSync(raw, { level: 6 }) : raw
    const method = useDeflate ? 8 : 0

    // Local file header (30 bytes + filename)
    const lh = Buffer.alloc(30)
    lh.writeUInt32LE(0x04034b50, 0)
    lh.writeUInt16LE(20, 4) // version needed
    lh.writeUInt16LE(0x0800, 6) // UTF-8 filename flag
    lh.writeUInt16LE(method, 8)
    lh.writeUInt16LE(0, 10) // mod time
    lh.writeUInt16LE(0, 12) // mod date
    lh.writeUInt32LE(crc, 14)
    lh.writeUInt32LE(body.length, 18)
    lh.writeUInt32LE(raw.length, 22)
    lh.writeUInt16LE(nameBuf.length, 26)
    lh.writeUInt16LE(0, 28) // extra len

    localParts.push(lh, nameBuf, body)

    // Central directory header (46 bytes + filename)
    const ch = Buffer.alloc(46)
    ch.writeUInt32LE(0x02014b50, 0)
    ch.writeUInt16LE(20, 4) // version made by
    ch.writeUInt16LE(20, 6) // version needed
    ch.writeUInt16LE(0x0800, 8) // UTF-8 filename flag
    ch.writeUInt16LE(method, 10)
    ch.writeUInt16LE(0, 12)
    ch.writeUInt16LE(0, 14)
    ch.writeUInt32LE(crc, 16)
    ch.writeUInt32LE(body.length, 20)
    ch.writeUInt32LE(raw.length, 24)
    ch.writeUInt16LE(nameBuf.length, 28)
    ch.writeUInt16LE(0, 30) // extra len
    ch.writeUInt16LE(0, 32) // comment len
    ch.writeUInt16LE(0, 34) // disk start
    ch.writeUInt16LE(0, 36) // internal attrs
    ch.writeUInt32LE(0, 38) // external attrs
    ch.writeUInt32LE(offset, 42)

    centralParts.push(ch, nameBuf)
    offset += lh.length + nameBuf.length + body.length
  }

  const centralBuf = Buffer.concat(centralParts)
  const eocd = Buffer.alloc(22)
  eocd.writeUInt32LE(0x06054b50, 0)
  eocd.writeUInt16LE(0, 4)
  eocd.writeUInt16LE(0, 6)
  eocd.writeUInt16LE(entries.length, 8)
  eocd.writeUInt16LE(entries.length, 10)
  eocd.writeUInt32LE(centralBuf.length, 12)
  eocd.writeUInt32LE(offset, 16)
  eocd.writeUInt16LE(0, 20)

  return Buffer.concat([...localParts, centralBuf, eocd])
}

const prefix = 'studio-dynasty-portfolio/'
const files = [
  ['index.html', 'index.html', true],
  ['mark.svg', 'mark.svg', true],
  ['style.css', 'style.css', true],
  ['spreads.css', 'spreads.css', true],
  ['proofs.css', 'proofs.css', true],
  ['editorial.css', 'editorial.css', true],
  ['grids.css', 'grids.css', true],
  ['letters.js', 'letters.js', true],
  ['grids.js', 'grids.js', true],
  ['editorial.js', 'editorial.js', true],
  ['projects.js', 'projects.js', true],
  ['proofs.js', 'proofs.js', true],
  ['spreads.js', 'spreads.js', true],
  ['portfolio.js', 'portfolio.js', true],
  ['studio-dynasty-portfolio.html', 'studio-dynasty-portfolio.html', true],
  ['src/assets/images/dynasty_spread_1797708346722.jpg', 'src/assets/images/dynasty_spread_1797708346722.jpg', false],
  ['src/assets/images/aura_cover_1797709359509.jpg', 'src/assets/images/aura_cover_1797709359509.jpg', false],
  ['src/assets/images/solstice_cover_1797708345904.jpg', 'src/assets/images/solstice_cover_1797708345904.jpg', false],
  ['src/assets/images/heritage_cover_1797709357943.jpg', 'src/assets/images/heritage_cover_1797709357943.jpg', false],
  ['src/assets/images/petal_cover_1797708347318.jpg', 'src/assets/images/petal_cover_1797708347318.jpg', false],
  ['public/assets/aistudio/Person_seated_at_desk_a1668d16_2K_66b73085.jpg', 'assets/aistudio/Person_seated_at_desk_a1668d16_2K_66b73085.jpg', false],
]

const entries = []
for (const [src, dest, compress] of files) {
  let data = await readFile(join(root, src))
  // Strip server-only download links inside static copy of spreads.js
  if (src === 'spreads.js') {
    const text = data
      .toString('utf8')
      .replace(/^\s*<a href="\/download-(?:html|zip)"[^>]*>.*?<\/a>\r?\n/gm, '')
    data = Buffer.from(text, 'utf8')
  }
  entries.push({ name: prefix + dest, data, compress })
}

// Include favicon.ico if present
try {
  const fav = await readFile(join(root, 'favicon.ico'))
  entries.push({ name: prefix + 'favicon.ico', data: fav, compress: false })
} catch {
  // Optional favicon not present.
}

const readme = `Studio Dynasty — Portfolio Website
==================================
Official Website: https://studiodynastybd.homes
Founder: Shujan Bikash Tripura (Khagrachari, Bangladesh)
WhatsApp: +8801857777749
Email: shujantripura95@gmail.com

How to use:
1. Quick offline preview: Open "studio-dynasty-portfolio.html" directly in any browser.
2. Deploy to web hosting (cPanel, Netlify, Vercel, GitHub Pages, etc.): Upload the contents of this folder so "index.html" sits at the web root.
`
entries.push({ name: prefix + 'README.txt', data: Buffer.from(readme, 'utf8'), compress: true })

const zipBuf = buildZip(entries)
const outPath = join(root, 'studio-dynasty-portfolio.zip')
await writeFile(outPath, zipBuf)
console.log(`Generated ZIP archive: studio-dynasty-portfolio.zip (${(zipBuf.byteLength / 1024 / 1024).toFixed(2)} MB, ${entries.length} files)`)
