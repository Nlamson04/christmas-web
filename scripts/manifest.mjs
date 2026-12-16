import { readFile, readdir, writeFile, stat } from 'node:fs/promises'
import { createHash } from 'node:crypto'
import sharp from 'sharp'
const all = async (dir) =>
  (await readdir(dir, { recursive: true })).map((p) => dir + '/' + p.replaceAll('\\', '/')).sort()
const files = []
for (const path of [
  ...(await all('public/assets')),
  ...(await all('public/licenses')),
  ...(await all('blender')),
  ...(await all('references')),
]) {
  if (!(await stat(path)).isFile()) continue
  const buf = await readFile(path)
  const row = { path, bytes: buf.length, sha256: createHash('sha256').update(buf).digest('hex') }
  if (/\.(png|svg|webp)$/i.test(path)) {
    const { width, height, hasAlpha, exif } = await sharp(buf).metadata()
    Object.assign(row, { width, height, hasAlpha })
    if (path.includes('/photos/') && exif) throw Error('Found EXIF in ' + path)
  }
  if (path.includes('/photos/'))
    row.source = 'Personal photographs supplied by the owner, private use. Local WebP copy without EXIF.'
  else if (path.includes('/audio/'))
    row.source =
      'All I Want For Christmas Is You.mp3 supplied by the owner. Private use only. Public rights unverified.'
  else if (path.startsWith('blender/') || /gift-(bow|base|lid)/.test(path))
    row.source = 'Original CY26_Atelier model and render, Blender 5.3.1'
  else if (path.endsWith('.svg')) row.source = 'Project SVG artwork'
  else if (path.includes('/licenses/')) row.source = 'Local npm package license'
  else
    row.source = path.endsWith('.json')
      ? 'Image generation prompts'
      : 'ImageGen original Christmas artwork or local WebP conversion'
  files.push(row)
}
const info = {
  title: 'Christmas with You 2026',
  privacy: 'Local only. Never publish personal media without permission.',
  fonts: ['Be Vietnam Pro', 'Great Vibes', 'Cormorant Garamond'],
  fontSource: 'Local @fontsource subsets via Vite. See public/licenses.',
  scripts: ['scripts/images.mjs', 'scripts/symbols.mjs', 'scripts/personal.mjs', 'blender/gift.py'],
  files,
}
await writeFile('ASSET_MANIFEST.json', JSON.stringify(info, null, 2) + '\n')
console.log(files.length + ' files verified')
