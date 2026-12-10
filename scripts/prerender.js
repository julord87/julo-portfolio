// Inyecta el HTML renderizado en dist/index.html para que crawlers y previews vean el contenido sin JS.
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const { render } = await import(pathToFileURL(path.join(root, 'dist-ssr/entry-server.js')).href)

const indexPath = path.join(root, 'dist/index.html')
const template = fs.readFileSync(indexPath, 'utf-8')
const placeholder = '<div id="root"></div>'
if (!template.includes(placeholder)) throw new Error('Root placeholder not found in dist/index.html')

fs.writeFileSync(indexPath, template.replace(placeholder, `<div id="root">${render()}</div>`))
fs.rmSync(path.join(root, 'dist-ssr'), { recursive: true, force: true })
console.log('Prerendered dist/index.html')
