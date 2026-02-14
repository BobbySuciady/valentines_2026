/** Shared canvas drawing functions for hearts and sparkles */

export function drawHeart(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  rotation: number,
) {
  ctx.save()
  ctx.translate(x, y)
  ctx.rotate(rotation)
  ctx.beginPath()
  const s = size * 0.5
  ctx.moveTo(0, s * 0.4)
  ctx.bezierCurveTo(-s, -s * 0.5, -s * 0.5, -s * 1.2, 0, -s * 0.4)
  ctx.bezierCurveTo(s * 0.5, -s * 1.2, s, -s * 0.5, 0, s * 0.4)
  ctx.fill()
  ctx.restore()
}

export function drawSparkle(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  rotation: number,
) {
  ctx.save()
  ctx.translate(x, y)
  ctx.rotate(rotation)
  ctx.beginPath()
  // 4-pointed star with curved sides
  ctx.moveTo(0, -size)
  ctx.quadraticCurveTo(size * 0.15, -size * 0.15, size * 0.4, 0)
  ctx.quadraticCurveTo(size * 0.15, size * 0.15, 0, size)
  ctx.quadraticCurveTo(-size * 0.15, size * 0.15, -size * 0.4, 0)
  ctx.quadraticCurveTo(-size * 0.15, -size * 0.15, 0, -size)
  ctx.fill()
  ctx.restore()
}
