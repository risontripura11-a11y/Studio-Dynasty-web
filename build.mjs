import { copyFile, mkdir, readdir, rm } from 'node:fs/promises'
import { join } from 'node:path'

const root = process.cwd()
const distDir = join(root, 'dist')

await rm(distDir, { recursive: true, force: true })
await mkdir(distDir, { recursive: true })

const entries = await readdir(root)
const staticFiles = entries.filter((name) =>
  /^(?:index\.html|mark\.svg|[\w-]+\.(?:css|js))$/.test(name),
)

await Promise.all(staticFiles.map((file) => copyFile(join(root, file), join(distDir, file))))

const imgSrcDir = join(root, 'src', 'assets', 'images')
const imgDistDir = join(distDir, 'src', 'assets', 'images')
let copiedImages = 0
try {
  const imageFiles = (await readdir(imgSrcDir)).filter((name) => /\.(?:jpg|jpeg|png|webp)$/i.test(name))
  if (imageFiles.length) {
    await mkdir(imgDistDir, { recursive: true })
    await Promise.all(
      imageFiles.map((file) => copyFile(join(imgSrcDir, file), join(imgDistDir, file))),
    )
    copiedImages = imageFiles.length
  }
} catch {
  // No local images directory present.
}

let copiedPublic = 0
const publicSrcDir = join(root, 'public', 'assets', 'aistudio')
const publicDistDir = join(distDir, 'assets', 'aistudio')
try {
  const pubFiles = (await readdir(publicSrcDir)).filter((name) => /\.(?:jpg|jpeg|png|webp)$/i.test(name))
  if (pubFiles.length) {
    await mkdir(publicDistDir, { recursive: true })
    await Promise.all(
      pubFiles.map((file) => copyFile(join(publicSrcDir, file), join(publicDistDir, file))),
    )
    copiedPublic = pubFiles.length
  }
} catch {
  // No public attachment assets present.
}

for (const exportFile of ['studio-dynasty-portfolio.html', 'studio-dynasty-portfolio.zip']) {
  try {
    await copyFile(join(root, exportFile), join(distDir, exportFile))
  } catch {
    // Export file not yet generated.
  }
}

console.log(`Built static site to dist/ (${staticFiles.length} root files, ${copiedImages + copiedPublic} images)`)
