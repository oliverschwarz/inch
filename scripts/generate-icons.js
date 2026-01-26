/**
 * Generate PWA icons for Inch
 * Run with: node scripts/generate-icons.js
 * Requires: npm install canvas --save-dev (temporarily)
 */

import { createCanvas } from 'canvas'
import { writeFileSync, mkdirSync } from 'fs'
import { dirname, join } from 'path'
import { fileURLToPath } from 'url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const publicDir = join(__dirname, '..', 'public')

const MISTY_COLOR = '#578FAD'
const sizes = [192, 512]

function generateIcon(size) {
  const canvas = createCanvas(size, size)
  const ctx = canvas.getContext('2d')

  // Background with rounded corners
  const radius = size * 0.1875 // ~18.75% corner radius
  ctx.fillStyle = MISTY_COLOR
  ctx.beginPath()
  ctx.roundRect(0, 0, size, size, radius)
  ctx.fill()

  // Checkmark
  // Using proportional coordinates based on icon size
  const strokeWidth = size * 0.12 // Thick stroke for visibility at small sizes
  const checkPadding = size * 0.25 // Padding from edges

  ctx.strokeStyle = 'white'
  ctx.lineWidth = strokeWidth
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'

  // Checkmark path: starts from left, goes down to bottom, then up to right
  ctx.beginPath()
  // Start point (left)
  ctx.moveTo(checkPadding, size * 0.5)
  // Middle point (bottom of check)
  ctx.lineTo(size * 0.4, size - checkPadding)
  // End point (top right)
  ctx.lineTo(size - checkPadding, checkPadding)
  ctx.stroke()

  return canvas.toBuffer('image/png')
}

// Generate icons
for (const size of sizes) {
  const buffer = generateIcon(size)
  const filename = `pwa-${size}x${size}.png`
  writeFileSync(join(publicDir, filename), buffer)
  console.log(`Generated ${filename}`)
}

// Generate apple-touch-icon (180x180)
const appleIcon = generateIcon(180)
writeFileSync(join(publicDir, 'apple-touch-icon.png'), appleIcon)
console.log('Generated apple-touch-icon.png')

console.log('Done!')
