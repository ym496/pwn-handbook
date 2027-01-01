#!/usr/bin/env node
/**
 * Uploads only the slide images referenced in docs/**\/*.md to ImageKit
 * with exact custom folder/filenames (no random suffixes), then rewrites
 * every local /images/... reference in docs/**\/*.md to the live ImageKit URL.
 *
 * Usage:
 *   node scripts/upload-images-imagekit.mjs --dry-run
 *   node scripts/upload-images-imagekit.mjs
 */

import fs from 'node:fs'
import path from 'node:path'

const ROOT = process.cwd()
const DOCS_DIR = path.join(ROOT, 'docs')
const IMAGES_DIR = path.join(DOCS_DIR, 'public', 'images')
const DRY_RUN = process.argv.includes('--dry-run')

function loadEnvFile(envPath) {
  if (!fs.existsSync(envPath)) return
  const lines = fs.readFileSync(envPath, 'utf8').split(/\r?\n/)
  for (const raw of lines) {
    const line = raw.trim()
    if (!line || line.startsWith('#')) continue
    const eq = line.indexOf('=')
    if (eq === -1) continue
    const key = line.slice(0, eq).trim()
    let val = line.slice(eq + 1).trim()
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1)
    }
    if (!(key in process.env)) {
      process.env[key] = val
    }
  }
}

function walkMarkdown(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === '.vitepress' || entry.name === 'public' || entry.name === 'node_modules') continue
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) walkMarkdown(full, out)
    else if (entry.name.endsWith('.md')) out.push(full)
  }
  return out
}

loadEnvFile(path.join(ROOT, '.env'))

const privateKey = process.env.IMAGEKIT_PRIVATE_KEY
const baseFolder = (process.env.IMAGEKIT_FOLDER || '/pwn-handbook').replace(/\/+$/, '')

if (!DRY_RUN && !privateKey) {
  console.error('Error: IMAGEKIT_PRIVATE_KEY is missing. Copy .env.example to .env and paste your private key.')
  process.exit(1)
}

const mdFiles = walkMarkdown(DOCS_DIR)
const imgRefRe = /\/images\/([A-Za-z0-9_./-]+\.(?:png|jpe?g|webp|gif))/gi
const refs = new Set()

for (const file of mdFiles) {
  const content = fs.readFileSync(file, 'utf8')
  for (const m of content.matchAll(imgRefRe)) {
    refs.add(m[1])
  }
}

const sortedRefs = [...refs].sort()
if (sortedRefs.length === 0) {
  console.log('No local /images/... references found in docs/. Nothing to upload.')
  process.exit(0)
}

console.log(`Found ${sortedRefs.length} referenced image(s). Mode: ${DRY_RUN ? 'DRY RUN' : 'UPLOAD'}\n`)

const urlMap = new Map()
const authHeader = privateKey
  ? 'Basic ' + Buffer.from(`${privateKey}:`).toString('base64')
  : ''

for (const rel of sortedRefs) {
  const localPath = path.join(IMAGES_DIR, rel)
  if (!fs.existsSync(localPath)) {
    console.error(`Missing local file: ${localPath}`)
    process.exit(1)
  }

  const parsed = path.posix.parse(rel)
  const folder = parsed.dir ? `${baseFolder}/${parsed.dir}` : baseFolder
  const fileName = parsed.base

  if (DRY_RUN) {
    console.log(`[dry-run] ${localPath}  ->  ${folder}/${fileName}`)
    continue
  }

  const buffer = fs.readFileSync(localPath)
  const blob = new Blob([buffer], { type: 'image/png' })
  const form = new FormData()
  form.append('file', blob, fileName)
  form.append('fileName', fileName)
  form.append('folder', folder)
  form.append('useUniqueFileName', 'false')
  form.append('overwriteFile', 'true')

  const res = await fetch('https://upload.imagekit.io/api/v1/files/upload', {
    method: 'POST',
    headers: { Authorization: authHeader },
    body: form,
  })

  if (!res.ok) {
    const errText = await res.text()
    console.error(`Upload failed for ${rel} (${res.status}): ${errText}`)
    process.exit(1)
  }

  const data = await res.json()
  urlMap.set(`/images/${rel}`, data.url)
  console.log(`Uploaded: ${folder}/${fileName}  ->  ${data.url}`)
}

if (DRY_RUN) {
  console.log('\nDry run complete. No files uploaded or modified.')
  process.exit(0)
}

let filesUpdated = 0
let totalReplacements = 0

for (const file of mdFiles) {
  let content = fs.readFileSync(file, 'utf8')
  let changed = false
  for (const [localUrl, cdnUrl] of urlMap.entries()) {
    const parts = content.split(localUrl)
    if (parts.length > 1) {
      totalReplacements += parts.length - 1
      content = parts.join(cdnUrl)
      changed = true
    }
  }
  if (changed) {
    fs.writeFileSync(file, content, 'utf8')
    filesUpdated++
    console.log(`Updated: ${path.relative(ROOT, file)}`)
  }
}

console.log(`\nDone! Uploaded ${urlMap.size} images and updated ${totalReplacements} reference(s) across ${filesUpdated} file(s).`)
console.log('Next: run "npm run build" to verify the VitePress build.')
