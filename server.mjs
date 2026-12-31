import { createServer } from 'node:http'
import { access, readFile } from 'node:fs/promises'
import { extname, join } from 'node:path'

const contentTypes = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.woff2': 'font/woff2',
  '.zip': 'application/zip',
}

const allowedFilePattern =
  /^(?:index\.html|studio-dynasty-portfolio\.(?:html|zip)|mark\.svg|[\w-]+\.(?:css|js)|images\/[\w-]+\.(?:webp|jpg|jpeg|png)|src\/assets\/images\/[\w-]+\.(?:webp|jpg|jpeg|png)|assets\/aistudio\/[\w.-]+\.(?:webp|jpg|jpeg|png)|fonts\/[\w-]+\.woff2)$/

const rootDir = process.cwd()
const distDir = join(rootDir, 'dist')

async function resolveBaseDir() {
  if (process.env.NODE_ENV === 'production') {
    try {
      await access(join(distDir, 'index.html'))
      return distDir
    } catch {
      return rootDir
    }
  }
  return rootDir
}

const baseDir = await resolveBaseDir()
const port = Number(process.env.PORT || 3000)
const host = '0.0.0.0'

const server = createServer(async (req, res) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405, { Allow: 'GET, HEAD' })
    res.end()
    return
  }

  let pathname = '/'
  try {
    pathname = new URL(req.url || '/', 'http://localhost').pathname
  } catch {
    res.writeHead(400)
    res.end()
    return
  }

  const isHtmlDownload = pathname === '/download-html'
  const isZipDownload = pathname === '/download-zip'
  const file = isHtmlDownload
    ? 'studio-dynasty-portfolio.html'
    : isZipDownload
      ? 'studio-dynasty-portfolio.zip'
      : pathname === '/'
        ? 'index.html'
        : pathname.slice(1)
  if (!allowedFilePattern.test(file)) {
    res.writeHead(404)
    res.end()
    return
  }

  try {
    const filePath =
      file.startsWith('assets/aistudio/') && baseDir === rootDir
        ? join(rootDir, 'public', file)
        : join(baseDir, file)
    const data = await readFile(filePath)
    const headers = {
      'Content-Type': contentTypes[extname(file)] || 'application/octet-stream',
      'Content-Length': data.byteLength,
    }
    if (isHtmlDownload) {
      headers['Content-Disposition'] = 'attachment; filename="studio-dynasty-portfolio.html"'
    } else if (isZipDownload) {
      headers['Content-Disposition'] = 'attachment; filename="studio-dynasty-portfolio.zip"'
    }
    res.writeHead(200, headers)
    if (req.method === 'HEAD') {
      res.end()
    } else {
      res.end(data)
    }
  } catch {
    res.writeHead(404)
    res.end()
  }
})

server.listen(port, host, () => {
  console.log(`Server listening on http://${host}:${port}/`)
})
