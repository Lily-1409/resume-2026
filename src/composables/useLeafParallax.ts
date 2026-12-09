interface Leaf {
  x: number
  baseY: number
  size: number
  color: string
  rotation: number
  depth: number
  swayPhase: number
  swayAmp: number
  swaySpeed: number
  opacity: number
}

const leafPalette = [
  '#9caf88', '#7a9466', '#8ba878', '#a8b89a', '#6d8a5c', '#b5c4a1',
  '#c4a87a', '#d4956b', '#c9885a', '#b8a070', '#8b9e6e', '#a3b58a'
]

const NUM_LEAVES = 150

export function useLeafParallax() {
  let canvas: HTMLCanvasElement | null = null
  let ctx: CanvasRenderingContext2D | null = null
  let seed = 77
  let rafId: number | null = null
  let animationId: number | null = null
  const leaves: Leaf[] = []

  function random(): number {
    seed = (seed * 16807) % 2147483647
    return (seed - 1) / 2147483646
  }

  function generateLeaves() {
    seed = 77
    leaves.length = 0
    const docH = document.documentElement.scrollHeight
    const vw = window.innerWidth

    for (let i = 0; i < NUM_LEAVES; i++) {
      const depth = 0.15 + random() * 0.85
      leaves.push({
        x: random() * (vw + 100) - 50,
        baseY: random() * (docH + 200) - 100,
        size: 4 + random() * 10 + depth * 4,
        color: leafPalette[Math.floor(random() * leafPalette.length)],
        rotation: random() * Math.PI * 2,
        depth,
        swayPhase: random() * Math.PI * 2,
        swayAmp: 0.4 + random() * 1.8,
        swaySpeed: 0.3 + random() * 0.4,
        opacity: 0.12 + random() * 0.28 + depth * 0.08,
      })
    }
    leaves.sort((a, b) => a.depth - b.depth)
  }

  function drawLeafShape(x: number, y: number, size: number, color: string, rotation: number, opacity: number) {
    if (!ctx) return
    ctx.save()
    ctx.translate(x, y)
    ctx.rotate(rotation)

    ctx.beginPath()
    ctx.moveTo(0, -size)
    ctx.bezierCurveTo(size * 0.6, -size * 0.7, size * 0.7, -size * 0.1, size * 0.3, size * 0.4)
    ctx.bezierCurveTo(size * 0.1, size * 0.8, 0, size, 0, size)
    ctx.bezierCurveTo(0, size, -size * 0.1, size * 0.8, -size * 0.3, size * 0.4)
    ctx.bezierCurveTo(-size * 0.7, -size * 0.1, -size * 0.6, -size * 0.7, 0, -size)
    ctx.fillStyle = color
    ctx.globalAlpha = opacity
    ctx.fill()

    ctx.beginPath()
    ctx.moveTo(0, -size * 0.75)
    ctx.lineTo(0, size * 0.75)
    ctx.strokeStyle = color
    ctx.lineWidth = 0.3
    ctx.globalAlpha = opacity * 0.4
    ctx.stroke()

    ctx.restore()
    ctx.globalAlpha = 1
  }

  function resizeCanvas() {
    if (!canvas) return
    const dpr = window.devicePixelRatio || 1
    canvas.width = window.innerWidth * dpr
    canvas.height = window.innerHeight * dpr
    canvas.style.width = window.innerWidth + 'px'
    canvas.style.height = window.innerHeight + 'px'
    if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  }

  function drawLeaves() {
    if (!ctx || !canvas) return
    resizeCanvas()
    const vw = window.innerWidth
    const vh = window.innerHeight
    const scrollY = window.scrollY
    const time = performance.now() * 0.001

    ctx.clearRect(0, 0, vw, vh)

    for (const leaf of leaves) {
      const parallaxY = leaf.baseY - scrollY * (0.2 + leaf.depth * 0.6)

      if (parallaxY < -40 || parallaxY > vh + 40) continue
      if (leaf.x < -40 || leaf.x > vw + 40) continue

      const swayX = Math.sin(time * leaf.swaySpeed + leaf.swayPhase) * leaf.swayAmp
      const swayY = Math.cos(time * leaf.swaySpeed * 0.7 + leaf.swayPhase) * leaf.swayAmp * 0.4
      const swayRot = Math.sin(time * leaf.swaySpeed * 0.5 + leaf.swayPhase + 1) * 0.06

      drawLeafShape(
        leaf.x + swayX,
        parallaxY + swayY,
        leaf.size,
        leaf.color,
        leaf.rotation + swayRot,
        leaf.opacity
      )
    }
  }

  function onScroll() {
    if (rafId) return
    rafId = requestAnimationFrame(() => {
      drawLeaves()
      rafId = null
    })
  }

  function animate() {
    drawLeaves()
    animationId = requestAnimationFrame(animate)
  }

  function init() {
    canvas = document.getElementById('leaf-canvas') as HTMLCanvasElement
    if (!canvas) return
    ctx = canvas.getContext('2d')
    generateLeaves()
    drawLeaves()
    animate()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', () => {
      generateLeaves()
      drawLeaves()
    })
  }

  function destroy() {
    window.removeEventListener('scroll', onScroll)
    if (animationId) cancelAnimationFrame(animationId)
    if (rafId) cancelAnimationFrame(rafId)
  }

  return { init, destroy }
}
