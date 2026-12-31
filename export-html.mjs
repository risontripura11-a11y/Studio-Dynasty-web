import { readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'

const root = process.cwd()

const cssFiles = ['style.css', 'spreads.css', 'proofs.css', 'editorial.css', 'grids.css']
const jsFiles = [
  'letters.js',
  'grids.js',
  'editorial.js',
  'projects.js',
  'proofs.js',
  'spreads.js',
  'portfolio.js',
]

const imageMap = [
  ['/src/assets/images/dynasty_spread_1797708346722.jpg', 'src/assets/images/dynasty_spread_1797708346722.jpg'],
  ['/src/assets/images/aura_cover_1797709359509.jpg', 'src/assets/images/aura_cover_1797709359509.jpg'],
  ['/src/assets/images/solstice_cover_1797708345904.jpg', 'src/assets/images/solstice_cover_1797708345904.jpg'],
  ['/src/assets/images/heritage_cover_1797709357943.jpg', 'src/assets/images/heritage_cover_1797709357943.jpg'],
  ['/src/assets/images/petal_cover_1797708347318.jpg', 'src/assets/images/petal_cover_1797708347318.jpg'],
  ['/assets/aistudio/Person_seated_at_desk_a1668d16_2K_66b73085.jpg', 'public/assets/aistudio/Person_seated_at_desk_a1668d16_2K_66b73085.jpg'],
]

const markRaw = await readFile(join(root, 'mark.svg'), 'utf8')
const markDataUri = 'data:image/svg+xml,' + encodeURIComponent(markRaw)

const imageDataUris = {}
for (const [urlKey, filePath] of imageMap) {
  const buf = await readFile(join(root, filePath))
  imageDataUris[urlKey] = 'data:image/jpeg;base64,' + buf.toString('base64')
}

const cssBundle = (
  await Promise.all(cssFiles.map((f) => readFile(join(root, f), 'utf8')))
).join('\n\n')

let jsBundle = (
  await Promise.all(jsFiles.map((f) => readFile(join(root, f), 'utf8')))
).join('\n\n')

// Inline mark.svg references inside JS (e.g., About sticker and header icon reset)
jsBundle = jsBundle.replace(/src="mark\.svg"/g, `src="${markDataUri}"`)
jsBundle = jsBundle.replace(/icon\.src = 'mark\.svg'/g, `icon.src = ${JSON.stringify(markDataUri)}`)

// Inline all active JPEG image URLs inside JS
for (const [urlKey, dataUri] of Object.entries(imageDataUris)) {
  jsBundle = jsBundle.split(urlKey).join(dataUri)
}

// Escape any closing </script> sequences safely inside inline JS
jsBundle = jsBundle.replace(/<a href="\/download-(?:html|zip)"[^>]*>Download (?:HTML|ZIP)<\/a>\s*/g, '')
jsBundle = jsBundle.replace(/<\/script/gi, '<\\/script')

let html = await readFile(join(root, 'index.html'), 'utf8')

// Replace external CSS links and deferred JS tags with single inlined blocks
html = html.replace(/<meta property="og:image" content="[^"]*" \/>/, '')
html = html.replace(/<link rel="icon" href="mark\.svg" \/>/, `<link rel="icon" href="${markDataUri}" />`)
html = html.replace(/<link rel="stylesheet" href="(?:style|spreads|proofs|editorial|grids)\.css" \/>\s*/g, '')
html = html.replace(/<script>\s*const ASSET_BASE = [^<]*<\/script>\s*/, '')
html = html.replace(/<script defer src="(?:letters|grids|editorial|projects|proofs|spreads|portfolio)\.js"><\/script>\s*/g, '')
html = html.replace(/<img src="mark\.svg"/g, `<img src="${markDataUri}"`)

// Inject bundled CSS right before </head>
html = html.replace('</head>', `  <style>\n${cssBundle}\n  </style>\n  </head>`)

// Inject bundled JS right before </body> so DOM elements exist immediately
html = html.replace('</body>', `  <script>\nconst ASSET_BASE = ''\n${jsBundle}\n  </script>\n  </body>`)

const outPath = join(root, 'studio-dynasty-portfolio.html')
await writeFile(outPath, html, 'utf8')
console.log(`Generated standalone HTML: studio-dynasty-portfolio.html (${(Buffer.byteLength(html, 'utf8') / 1024 / 1024).toFixed(2)} MB)`)
