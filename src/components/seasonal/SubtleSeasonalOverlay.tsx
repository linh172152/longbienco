'use client'

import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { apiClient } from '@/client/api-client'
import {
  SEASONAL_PALETTE,
  SEASONAL_STORAGE_SYNC_KEY,
  SEASONAL_TET_COUPLETS,
} from '@/shared/constants/seasonal-theme'
import type { ActiveSeasonalEffect } from '@/shared/types'

/* -------------------------------------------------------------------------- */
/* 1. High-FPS HTML5 Canvas Engine (Falling snow & fluttering Mai/Dao petals) */
/* -------------------------------------------------------------------------- */

interface SnowFlake {
  x: number
  y: number
  r: number
  speedY: number
  speedX: number
  phase: number
  freq: number
  alpha: number
}

interface BlossomParticle {
  x: number
  y: number
  size: number
  speedY: number
  speedX: number
  phase: number
  freq: number
  rot: number
  rotSpeed: number
  tilt: number
  tiltSpeed: number
  kind: 'mai' | 'dao' | 'petal-gold' | 'petal-pink'
  alpha: number
}

function drawFivePetalFlower(
  ctx: CanvasRenderingContext2D,
  size: number,
  fill: string,
  center: string,
) {
  ctx.fillStyle = fill
  for (let i = 0; i < 5; i++) {
    ctx.save()
    ctx.rotate((i * Math.PI * 2) / 5)
    ctx.beginPath()
    ctx.ellipse(0, -size * 0.45, size * 0.3, size * 0.46, 0, 0, Math.PI * 2)
    ctx.fill()
    ctx.restore()
  }
  ctx.fillStyle = center
  ctx.beginPath()
  ctx.arc(0, 0, size * 0.2, 0, Math.PI * 2)
  ctx.fill()
}

function drawSinglePetal(ctx: CanvasRenderingContext2D, size: number, fill: string) {
  ctx.fillStyle = fill
  ctx.beginPath()
  ctx.moveTo(0, -size)
  ctx.bezierCurveTo(size * 0.75, -size * 0.55, size * 0.65, size * 0.55, 0, size)
  ctx.bezierCurveTo(-size * 0.65, size * 0.55, -size * 0.75, -size * 0.55, 0, -size)
  ctx.fill()
}

function createOffscreenSprite(
  size: number,
  draw: (ctx: CanvasRenderingContext2D, center: number) => void,
): HTMLCanvasElement {
  const sprite = document.createElement('canvas')
  sprite.width = size
  sprite.height = size
  const sctx = sprite.getContext('2d')
  if (sctx) {
    draw(sctx, size / 2)
  }
  return sprite
}

function SeasonalParticleCanvas({
  mode,
  topOffset,
}: {
  mode: 'christmas' | 'tet'
  topOffset: number
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const palette = SEASONAL_PALETTE.canvas
    let width = window.innerWidth
    let height = window.innerHeight
    const dpr = Math.min(window.devicePixelRatio || 1, 2)

    const resize = () => {
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    window.addEventListener('resize', resize)

    // Pre-render offscreen sprites once to avoid per-frame shadowBlur/gradient allocations
    const snowSprite =
      mode === 'christmas'
        ? createOffscreenSprite(32, (sctx, c) => {
            const r = 10
            sctx.shadowColor = palette.snowShadow
            sctx.shadowBlur = 4
            const grad = sctx.createRadialGradient(c, c, 0, c, c, r)
            grad.addColorStop(0, palette.snowCore)
            grad.addColorStop(0.55, palette.snowMid)
            grad.addColorStop(0.85, palette.snowOuter)
            grad.addColorStop(1, palette.snowFade)
            sctx.fillStyle = grad
            sctx.beginPath()
            sctx.arc(c, c, r, 0, Math.PI * 2)
            sctx.fill()
          })
        : null

    const blossomSprites =
      mode === 'tet'
        ? {
            mai: createOffscreenSprite(36, (sctx, c) => {
              sctx.translate(c, c)
              sctx.shadowColor = palette.maiShadow
              sctx.shadowBlur = 4
              drawFivePetalFlower(sctx, 11, palette.maiFill, palette.maiCenter)
            }),
            dao: createOffscreenSprite(36, (sctx, c) => {
              sctx.translate(c, c)
              sctx.shadowColor = palette.daoShadow
              sctx.shadowBlur = 4
              drawFivePetalFlower(sctx, 11, palette.daoFill, palette.daoCenter)
            }),
            'petal-gold': createOffscreenSprite(28, (sctx, c) => {
              sctx.translate(c, c)
              drawSinglePetal(sctx, 9, palette.petalGold)
            }),
            'petal-pink': createOffscreenSprite(28, (sctx, c) => {
              sctx.translate(c, c)
              drawSinglePetal(sctx, 9, palette.petalPink)
            }),
          }
        : null

    const flakes: SnowFlake[] =
      mode === 'christmas'
        ? Array.from({ length: 52 }, (_, i) => {
            const depth = (i % 3) + 1
            return {
              x: Math.random() * width,
              y: Math.random() * height,
              r:
                depth === 1
                  ? 1.7 + Math.random() * 1.1
                  : depth === 2
                    ? 2.7 + Math.random() * 1.3
                    : 3.8 + Math.random() * 1.5,
              speedY:
                depth === 1
                  ? 0.45 + Math.random() * 0.32
                  : depth === 2
                    ? 0.8 + Math.random() * 0.45
                    : 1.18 + Math.random() * 0.55,
              speedX: (Math.random() - 0.35) * 0.4,
              phase: Math.random() * Math.PI * 2,
              freq: 0.008 + Math.random() * 0.014,
              alpha: depth === 1 ? 0.48 : depth === 2 ? 0.68 : 0.86,
            }
          })
        : []

    const blossoms: BlossomParticle[] =
      mode === 'tet'
        ? Array.from({ length: 38 }, (_, i) => {
            const kinds: BlossomParticle['kind'][] = [
              'mai',
              'dao',
              'petal-gold',
              'petal-pink',
              'petal-gold',
            ]
            const kind = kinds[i % kinds.length]
            const isFull = kind === 'mai' || kind === 'dao'
            return {
              x: Math.random() * width,
              y: Math.random() * height,
              size: isFull ? 6.5 + Math.random() * 4.5 : 5 + Math.random() * 3.5,
              speedY: 0.65 + Math.random() * 0.85,
              speedX: 0.2 + Math.random() * 0.55,
              phase: Math.random() * Math.PI * 2,
              freq: 0.01 + Math.random() * 0.015,
              rot: Math.random() * Math.PI * 2,
              rotSpeed: (Math.random() - 0.5) * 0.028,
              tilt: Math.random() * Math.PI * 2,
              tiltSpeed: 0.02 + Math.random() * 0.025,
              kind,
              alpha: isFull ? 0.9 : 0.8,
            }
          })
        : []

    let rafId = 0
    let frame = 0
    let running = !document.hidden

    const tick = () => {
      if (!running) return
      frame += 1
      ctx.clearRect(0, 0, width, height)

      if (mode === 'christmas' && snowSprite) {
        for (const f of flakes) {
          f.y += f.speedY
          f.x += f.speedX + Math.sin(frame * f.freq + f.phase) * 0.65

          if (f.y > height + 16) {
            f.y = -14
            f.x = Math.random() * width
          }
          if (f.x > width + 16) f.x = -12
          if (f.x < -16) f.x = width + 12

          const drawSize = f.r * 3.2
          ctx.globalAlpha = f.alpha
          ctx.drawImage(snowSprite, f.x - drawSize / 2, f.y - drawSize / 2, drawSize, drawSize)
        }
        ctx.globalAlpha = 1
      } else if (blossomSprites) {
        for (const b of blossoms) {
          b.y += b.speedY
          b.x += b.speedX + Math.sin(frame * b.freq + b.phase) * 0.8
          b.rot += b.rotSpeed
          b.tilt += b.tiltSpeed

          if (b.y > height + 20) {
            b.y = -18
            b.x = Math.random() * width
          }
          if (b.x > width + 20) b.x = -14
          if (b.x < -20) b.x = width + 14

          const sprite = blossomSprites[b.kind]
          const isFull = b.kind === 'mai' || b.kind === 'dao'
          const drawSize = isFull ? b.size * 3.2 : b.size * 3.0

          ctx.save()
          ctx.translate(b.x, b.y)
          ctx.rotate(b.rot)
          ctx.scale(1, 0.48 + Math.abs(Math.cos(b.tilt)) * 0.52)
          ctx.globalAlpha = b.alpha
          ctx.drawImage(sprite, -drawSize / 2, -drawSize / 2, drawSize, drawSize)
          ctx.restore()
        }
      }

      rafId = window.requestAnimationFrame(tick)
    }

    const onVisibility = () => {
      running = !document.hidden
      if (running && !rafId) {
        rafId = window.requestAnimationFrame(tick)
      } else if (!running && rafId) {
        window.cancelAnimationFrame(rafId)
        rafId = 0
      }
    }

    if (running) rafId = window.requestAnimationFrame(tick)
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [mode])

  return (
    <div
      className="pointer-events-none fixed inset-x-0 bottom-0 z-30 overflow-hidden"
      style={{ top: `${topOffset}px` }}
      aria-hidden="true"
    >
      <canvas ref={canvasRef} className="pointer-events-none block h-full w-full" />
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/* 2. Christmas Corner Garlands, Swaying Snowman & Sparkling Pine Tree        */
/* -------------------------------------------------------------------------- */

function CornerPineGarland({ side, topOffset }: { side: 'left' | 'right'; topOffset: number }) {
  const isRight = side === 'right'
  const c = SEASONAL_PALETTE.garland

  return (
    <div
      className={`pointer-events-none absolute z-[45] hidden 2xl:block ${isRight ? 'right-0' : 'left-0'}`}
      style={{ top: `${topOffset}px` }}
      aria-hidden="true"
    >
      <svg
        className="h-[98px] w-[118px] min-[1720px]:h-[130px] min-[1720px]:w-[156px]"
        viewBox="0 0 235 195"
        fill="none"
        style={isRight ? { transform: 'scaleX(-1)' } : undefined}
      >
        <defs>
          <radialGradient id={`baubleRed-${side}`} cx="32%" cy="28%" r="70%">
            <stop offset="0%" stopColor={c.baubleRedLight} />
            <stop offset="40%" stopColor={c.baubleRedMid} />
            <stop offset="100%" stopColor={c.baubleRedDark} />
          </radialGradient>
          <radialGradient id={`baubleGold-${side}`} cx="32%" cy="28%" r="70%">
            <stop offset="0%" stopColor={c.baubleGoldLight} />
            <stop offset="45%" stopColor={c.baubleGoldMid} />
            <stop offset="100%" stopColor={c.baubleGoldDark} />
          </radialGradient>
          <radialGradient id={`baubleNavy-${side}`} cx="32%" cy="28%" r="70%">
            <stop offset="0%" stopColor={c.baubleDarkLight} />
            <stop offset="45%" stopColor={c.baubleDarkMid} />
            <stop offset="100%" stopColor={c.baubleDarkDeep} />
          </radialGradient>
          <linearGradient id={`pineGrad-${side}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={c.pineDark} />
            <stop offset="55%" stopColor={c.pineMid} />
            <stop offset="100%" stopColor={c.pineLight} />
          </linearGradient>
        </defs>

        <path d="M-8 -6 Q78 8 158 0 Q108 38 42 58 Q18 96 -6 142 Z" fill={c.pineDark} />
        <path
          d="M-6 -4 Q92 14 218 -2 Q165 30 98 44 Q46 72 6 122 L-8 118 Z"
          fill={`url(#pineGrad-${side})`}
        />

        <g stroke={c.needle} strokeWidth="3.2" strokeLinecap="round">
          <path d="M18 14L52 28M44 10L86 24M78 8L124 22M112 6L160 18M152 4L198 12" />
          <path d="M12 34L44 54M8 58L32 82M4 84L22 112" />
        </g>
        <g stroke={c.frost} strokeWidth="2.2" strokeLinecap="round" opacity="0.72">
          <path d="M36 22L54 29M74 18L92 24M116 14L134 20M164 8L182 13M22 46L36 56" />
        </g>

        <circle cx="48" cy="24" r="3.4" fill={c.lightWarm} className="seasonal-twinkle" />
        <circle
          cx="96"
          cy="18"
          r="3"
          fill={c.lightGold}
          className="seasonal-twinkle"
          style={{ animationDelay: '-0.7s' }}
        />
        <circle
          cx="146"
          cy="12"
          r="3.2"
          fill={c.lightWarm}
          className="seasonal-twinkle"
          style={{ animationDelay: '-1.4s' }}
        />
        <circle
          cx="24"
          cy="64"
          r="3"
          fill={c.lightGold}
          className="seasonal-twinkle"
          style={{ animationDelay: '-1.1s' }}
        />

        <g className="seasonal-pendulum" style={{ transformOrigin: '62px 34px' }}>
          <line x1="62" y1="34" x2="62" y2="82" stroke={c.cord} strokeWidth="1.8" />
          <rect x="57" y="79" width="10" height="6" rx="1.5" fill={c.capGold} />
          <circle cx="62" cy="100" r="17" fill={`url(#baubleRed-${side})`} />
          <path d="M47 100c5 4 25 4 30 0" stroke={c.ribbonAccent} strokeWidth="1.5" opacity="0.7" />
        </g>

        <g
          className="seasonal-pendulum-slow"
          style={{ transformOrigin: '122px 22px', animationDelay: '-1.3s' }}
        >
          <line x1="122" y1="22" x2="122" y2="96" stroke={c.cord} strokeWidth="1.8" />
          <rect x="116" y="93" width="12" height="6" rx="1.5" fill={c.capBrass} />
          <circle cx="122" cy="117" r="20" fill={`url(#baubleGold-${side})`} />
          <polygon
            points="122,107 124.5,114 132,114 126,118.5 128,125.5 122,121 116,125.5 118,118.5 112,114 119.5,114"
            fill={c.frost}
            opacity="0.72"
          />
        </g>

        <g
          className="seasonal-pendulum"
          style={{ transformOrigin: '176px 12px', animationDelay: '-2.2s' }}
        >
          <line x1="176" y1="12" x2="176" y2="56" stroke={c.cord} strokeWidth="1.6" />
          <rect x="172" y="53" width="8" height="5" rx="1.2" fill={c.capGold} />
          <circle cx="176" cy="70" r="13" fill={`url(#baubleNavy-${side})`} />
          <circle cx="172" cy="66" r="3" fill={c.frost} opacity="0.4" />
        </g>

        <g transform="translate(8, 6)">
          <path d="M22 22L8 56L20 50L26 26Z" fill={c.bowDark} />
          <path d="M26 22L42 54L30 49L23 26Z" fill={c.bowMid} />
          <path d="M24 20C4 4 -2 28 20 26Z" fill={c.bowMain} stroke={c.bowDark} strokeWidth="1.2" />
          <path d="M24 20C44 4 50 28 28 26Z" fill={c.bowMain} stroke={c.bowDark} strokeWidth="1.2" />
          <circle cx="24" cy="22" r="6" fill={c.bowMid} stroke={c.bowRing} strokeWidth="1.4" />
        </g>
      </svg>
    </div>
  )
}

function ChristmasDecorations({
  canvasTopOffset,
  headerDocTop,
}: {
  canvasTopOffset: number
  headerDocTop: number
}) {
  const sm = SEASONAL_PALETTE.snowman
  const pt = SEASONAL_PALETTE.pineTree

  return (
    <>
      <SeasonalParticleCanvas mode="christmas" topOffset={canvasTopOffset} />
      <CornerPineGarland side="left" topOffset={headerDocTop} />
      <CornerPineGarland side="right" topOffset={headerDocTop} />

      {/* Bottom-left: Anchored snowbank + gently swaying Snowman */}
      <div
        className="pointer-events-none fixed bottom-0 left-0 z-20 hidden 2xl:block"
        aria-hidden="true"
      >
        <svg
          className="h-[164px] w-[140px] min-[1720px]:h-[198px] min-[1720px]:w-[168px]"
          viewBox="0 0 195 230"
          fill="none"
        >
          <defs>
            <radialGradient id="snowBody" cx="38%" cy="30%" r="70%">
              <stop offset="0%" stopColor={sm.snowHighlight} />
              <stop offset="68%" stopColor={sm.snowMid} />
              <stop offset="100%" stopColor={sm.snowShade} />
            </radialGradient>
            <linearGradient id="snowDriftL" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={sm.driftTop} />
              <stop offset="100%" stopColor={sm.driftBottom} />
            </linearGradient>
            <linearGradient id="scarfGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor={sm.scarfTop} />
              <stop offset="100%" stopColor={sm.scarfBottom} />
            </linearGradient>
          </defs>

          <g className="seasonal-rock-base" style={{ transformOrigin: '86px 206px' }}>
            <ellipse cx="86" cy="204" rx="46" ry="9" fill={sm.shadow} opacity="0.55" />

            <path
              d="M44 134L14 114M24 121L18 108M24 121L10 124"
              stroke={sm.branch}
              strokeWidth="4"
              strokeLinecap="round"
            />

            <g className="seasonal-wave-arm">
              <path
                d="M126 134L160 106M148 116L150 101M148 116L166 116"
                stroke={sm.branch}
                strokeWidth="4"
                strokeLinecap="round"
              />
            </g>

            <circle cx="86" cy="164" r="42" fill="url(#snowBody)" stroke={sm.driftStroke} strokeWidth="1.5" />
            <circle cx="86" cy="116" r="30" fill="url(#snowBody)" stroke={sm.driftStroke} strokeWidth="1.5" />
            <circle cx="86" cy="72" r="23" fill="url(#snowBody)" stroke={sm.driftStroke} strokeWidth="1.5" />

            <ellipse cx="73" cy="77" rx="4.5" ry="2.8" fill={sm.cheek} opacity="0.6" />
            <ellipse cx="99" cy="77" rx="4.5" ry="2.8" fill={sm.cheek} opacity="0.6" />

            <circle cx="77" cy="67" r="3" fill={sm.charcoal} />
            <circle cx="76" cy="66" r="1" fill={sm.driftTop} />
            <circle cx="95" cy="67" r="3" fill={sm.charcoal} />
            <circle cx="94" cy="66" r="1" fill={sm.driftTop} />

            <path d="M86 71L108 75L86 79Z" fill={sm.carrotMain} />
            <path d="M88 73L104 75L88 76Z" fill={sm.carrotLight} />

            <g fill={sm.charcoal}>
              <circle cx="76" cy="82" r="1.5" />
              <circle cx="81" cy="85" r="1.6" />
              <circle cx="86" cy="86" r="1.6" />
              <circle cx="91" cy="85" r="1.6" />
              <circle cx="96" cy="82" r="1.5" />
            </g>

            <rect x="62" y="89" width="48" height="12" rx="6" fill="url(#scarfGrad)" />
            <path d="M98 96l11 32-13 4-9-33z" fill="url(#scarfGrad)" />
            <line x1="99" y1="118" x2="108" y2="115" stroke={sm.scarfStripe} strokeWidth="2.5" />
            <line x1="101" y1="124" x2="110" y2="121" stroke={sm.scarfStripe} strokeWidth="2.5" />

            <circle cx="86" cy="116" r="3.6" fill={sm.charcoal} />
            <circle cx="86" cy="131" r="3.6" fill={sm.charcoal} />
            <circle cx="86" cy="152" r="4" fill={sm.charcoal} />
            <circle cx="86" cy="170" r="4" fill={sm.charcoal} />

            <g transform="rotate(-7 86 50)">
              <rect x="57" y="47" width="58" height="7.5" rx="3.5" fill={sm.charcoalDeep} />
              <path d="M66 47L69 18Q86 15 103 18L106 47Z" fill={sm.charcoal} />
              <path d="M67 40h38v7H67z" fill={sm.scarfTop} />
              <ellipse cx="98" cy="40" rx="7" ry="3.5" transform="rotate(-25 98 40)" fill={sm.hollyDark} />
              <ellipse cx="103" cy="43" rx="6.5" ry="3" transform="rotate(15 103 43)" fill={sm.hollyLight} />
              <circle cx="95" cy="43" r="2.4" fill={sm.berryLight} />
              <circle cx="99" cy="44" r="2.2" fill={sm.berryDark} />
            </g>
          </g>

          <path
            d="M0 202 Q48 188 104 202 Q152 214 192 230 L0 230 Z"
            fill="url(#snowDriftL)"
            stroke={sm.driftStroke}
            strokeWidth="1.2"
          />
          <path d="M0 214 Q62 204 128 220 L158 230 L0 230 Z" fill={sm.driftTop} opacity="0.85" />
        </svg>
      </div>

      {/* Bottom-right: Snow mound + swaying Pine Tree + Gifts resting directly on top of FloatingSupport */}
      <div
        className="pointer-events-none fixed bottom-[66px] right-[30px] z-20 hidden lg:block"
        aria-hidden="true"
      >
        <svg
          className="h-[166px] w-[132px] 2xl:h-[202px] 2xl:w-[160px]"
          viewBox="0 0 200 252"
          fill="none"
        >
          <defs>
            <linearGradient id="treeTier1" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor={pt.tier1Light} />
              <stop offset="100%" stopColor={pt.tier1Dark} />
            </linearGradient>
            <linearGradient id="treeTier2" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor={pt.tier2Light} />
              <stop offset="100%" stopColor={pt.tier2Dark} />
            </linearGradient>
            <radialGradient id="starAura" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor={pt.starAuraCenter} stopOpacity="0.85" />
              <stop offset="100%" stopColor={pt.starAuraEdge} stopOpacity="0" />
            </radialGradient>
            <linearGradient id="snowMoundR" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={sm.driftTop} />
              <stop offset="100%" stopColor={sm.driftBottom} />
            </linearGradient>
          </defs>

          <path
            d="M14 252 Q46 224 106 226 Q166 224 196 252 Z"
            fill="url(#snowMoundR)"
            stroke={sm.driftStroke}
            strokeWidth="1.2"
          />

          <g className="seasonal-tree-sway" style={{ transformOrigin: '108px 232px' }}>
            <rect x="96" y="198" width="24" height="36" rx="2" fill={pt.trunk} />
            <rect x="96" y="198" width="8" height="36" fill={pt.trunkHighlight} opacity="0.55" />

            <path d="M108 118 L34 206 Q108 218 182 206 Z" fill="url(#treeTier2)" />
            <path d="M108 86 L44 168 Q108 179 172 168 Z" fill="url(#treeTier1)" />
            <path d="M108 56 L56 128 Q108 138 160 128 Z" fill="url(#treeTier2)" />
            <path d="M108 32 L72 90 Q108 98 144 90 Z" fill="url(#treeTier1)" />

            <path
              d="M72 90 Q90 95 108 92 Q126 95 144 90"
              stroke={pt.frost}
              strokeWidth="2.6"
              strokeLinecap="round"
              opacity="0.72"
            />
            <path
              d="M56 128 Q82 135 108 131 Q134 135 160 128"
              stroke={pt.frost}
              strokeWidth="2.8"
              strokeLinecap="round"
              opacity="0.72"
            />
            <path
              d="M44 168 Q76 176 108 172 Q140 176 172 168"
              stroke={pt.frost}
              strokeWidth="3"
              strokeLinecap="round"
              opacity="0.72"
            />

            <path d="M80 78 Q108 92 136 78" stroke={pt.garland} strokeWidth="2.2" strokeDasharray="4 3" fill="none" />
            <path d="M64 118 Q108 138 152 118" stroke={pt.garland} strokeWidth="2.4" strokeDasharray="4 3" fill="none" />
            <path d="M50 160 Q108 184 166 160" stroke={pt.garland} strokeWidth="2.6" strokeDasharray="4 3" fill="none" />

            <circle cx="108" cy="24" r="22" fill="url(#starAura)" className="seasonal-twinkle" />
            <polygon
              points="108,5 113,18 127,18 116,26 120,39 108,31 96,39 100,26 89,18 103,18"
              fill={pt.starFill}
              stroke={pt.starStroke}
              strokeWidth="1.2"
              className="seasonal-glow"
            />

            <circle cx="96" cy="70" r="5" fill={pt.ornamentRed} />
            <circle cx="122" cy="76" r="4.5" fill={pt.ornamentGold} />
            <circle cx="84" cy="108" r="5.5" fill={pt.ornamentBrass} />
            <circle cx="114" cy="112" r="5.5" fill={pt.ornamentRed} />
            <circle cx="136" cy="106" r="5" fill={pt.ornamentChampagne} />
            <circle cx="72" cy="148" r="6" fill={pt.ornamentRed} />
            <circle cx="104" cy="154" r="5.5" fill={pt.ornamentGold} />
            <circle cx="134" cy="150" r="6" fill={pt.ornamentRed} />
            <circle cx="62" cy="190" r="6" fill={pt.ornamentBrass} />
            <circle cx="94" cy="194" r="6" fill={pt.ornamentChampagne} />
            <circle cx="126" cy="194" r="6" fill={pt.ornamentRed} />
            <circle cx="154" cy="188" r="5.5" fill={pt.ornamentGold} />

            <circle cx="108" cy="60" r="2.8" fill={pt.lightWarm} className="seasonal-twinkle" />
            <circle cx="76" cy="96" r="2.6" fill={pt.lightCream} className="seasonal-twinkle" style={{ animationDelay: '-0.6s' }} />
            <circle cx="128" cy="94" r="2.8" fill={pt.lightWarm} className="seasonal-twinkle" style={{ animationDelay: '-1.2s' }} />
            <circle cx="92" cy="136" r="2.8" fill={pt.lightCream} className="seasonal-twinkle" style={{ animationDelay: '-0.9s' }} />
            <circle cx="144" cy="138" r="2.6" fill={pt.lightWarm} className="seasonal-twinkle" style={{ animationDelay: '-1.6s' }} />
            <circle cx="80" cy="176" r="2.8" fill={pt.lightCream} className="seasonal-twinkle" style={{ animationDelay: '-0.4s' }} />
            <circle cx="142" cy="178" r="2.8" fill={pt.lightWarm} className="seasonal-twinkle" style={{ animationDelay: '-1.4s' }} />
          </g>

          <g transform="translate(46, 212)">
            <rect x="0" y="6" width="32" height="24" rx="2" fill={pt.ornamentRed} />
            <rect x="13" y="6" width="6" height="24" fill={pt.ornamentGold} />
            <rect x="0" y="15" width="32" height="5" fill={pt.ornamentGold} />
            <path d="M16 6C10 0 6 4 12 6M16 6C22 0 26 4 20 6" stroke={pt.ornamentGold} strokeWidth="2.2" fill="none" />
          </g>
          <g transform="translate(136, 218)">
            <rect x="0" y="5" width="26" height="20" rx="2" fill={pt.giftDark} />
            <rect x="10.5" y="5" width="5" height="20" fill={pt.ornamentBrass} />
            <rect x="0" y="12.5" width="26" height="4.5" fill={pt.ornamentBrass} />
            <path d="M13 5C8 0 5 3.5 10 5M13 5C18 0 21 3.5 16 5" stroke={pt.ornamentBrass} strokeWidth="2" fill="none" />
          </g>
        </svg>
      </div>
    </>
  )
}

/* -------------------------------------------------------------------------- */
/* 3. Tet Corner Blossom Branches, Palace Lanterns, Couplets & Bonsai Pots    */
/* -------------------------------------------------------------------------- */

function TetFlowerIcon({
  cx,
  cy,
  scale = 1,
  isApricot,
}: {
  cx: number
  cy: number
  scale?: number
  isApricot: boolean
}) {
  const t = SEASONAL_PALETTE.tet
  const petal = isApricot ? t.apricotPetal : t.peachPetal
  const highlight = isApricot ? t.apricotHighlight : t.peachHighlight
  const center = isApricot ? t.apricotCenter : t.peachCenter

  return (
    <g transform={`translate(${cx} ${cy}) scale(${scale})`}>
      <circle cx="0" cy="-7" r="4.8" fill={petal} />
      <circle cx="6.7" cy="-2.2" r="4.8" fill={petal} />
      <circle cx="4.1" cy="5.7" r="4.8" fill={petal} />
      <circle cx="-4.1" cy="5.7" r="4.8" fill={petal} />
      <circle cx="-6.7" cy="-2.2" r="4.8" fill={petal} />
      <circle cx="0" cy="-6" r="2.2" fill={highlight} opacity="0.7" />
      <circle cx="0" cy="0" r="3" fill={center} />
    </g>
  )
}

function TetCornerBranchAndCouplet({
  side,
  words,
  topOffset,
}: {
  side: 'left' | 'right'
  words: readonly string[]
  topOffset: number
}) {
  const isRight = side === 'right'
  const isApricot = side === 'left'
  const t = SEASONAL_PALETTE.tet

  return (
    <div
      className={`pointer-events-none absolute z-[45] hidden 2xl:block ${
        isRight
          ? 'right-0 origin-top-right scale-[0.78] min-[1720px]:scale-100'
          : 'left-0 origin-top-left scale-[0.78] min-[1720px]:scale-100'
      }`}
      style={{ top: `${topOffset}px` }}
      aria-hidden="true"
    >
      <svg
        width="160"
        height="105"
        viewBox="0 0 230 150"
        fill="none"
        style={isRight ? { transform: 'scaleX(-1)' } : undefined}
      >
        <path
          d="M-6 -4 C42 20, 92 26, 174 16 M48 22 C82 44, 108 60, 152 66 M26 12 C28 52, 22 84, 8 118"
          stroke={t.branchDark}
          strokeWidth="6.5"
          strokeLinecap="round"
        />
        <path
          d="M96 24 C122 14, 148 6, 198 4 M78 38 C98 54, 110 74, 124 94"
          stroke={t.branchMid}
          strokeWidth="3.8"
          strokeLinecap="round"
        />
        <ellipse cx="64" cy="14" rx="7" ry="3.2" transform="rotate(-24 64 14)" fill={t.leafLight} />
        <ellipse cx="144" cy="24" rx="7" ry="3" transform="rotate(18 144 24)" fill={t.leafDark} />
        <ellipse cx="102" cy="56" rx="6.5" ry="3" transform="rotate(-18 102 56)" fill={t.leafLight} />
        <ellipse cx="22" cy="76" rx="6.5" ry="3" transform="rotate(35 22 76)" fill={t.leafDark} />

        <TetFlowerIcon cx={26} cy={22} scale={1.15} isApricot={isApricot} />
        <TetFlowerIcon cx={78} cy={26} scale={1.05} isApricot={isApricot} />
        <TetFlowerIcon cx={130} cy={18} scale={1.1} isApricot={isApricot} />
        <TetFlowerIcon cx={178} cy={14} scale={0.95} isApricot={isApricot} />
        <TetFlowerIcon cx={116} cy={58} scale={1.05} isApricot={isApricot} />
        <TetFlowerIcon cx={154} cy={66} scale={0.9} isApricot={isApricot} />
        <TetFlowerIcon cx={18} cy={98} scale={0.95} isApricot={isApricot} />
      </svg>

      <div
        className={`seasonal-pendulum-slow absolute top-[24px] flex flex-col items-center ${
          isRight ? 'right-[32px]' : 'left-[32px]'
        }`}
        style={{ animationDelay: isRight ? '-2.1s' : '0s' }}
      >
        <svg width="78" height="106" viewBox="0 0 78 106" fill="none">
          <defs>
            <radialGradient id={`lanternGlow-${side}`} cx="40%" cy="35%" r="65%">
              <stop offset="0%" stopColor={t.lanternGlowLight} />
              <stop offset="48%" stopColor={t.lanternGlowMid} />
              <stop offset="100%" stopColor={t.lanternGlowDark} />
            </radialGradient>
          </defs>
          <line x1="39" y1="0" x2="39" y2="18" stroke={t.cord} strokeWidth="2.5" />
          <rect x="25" y="16" width="28" height="7" rx="2" fill={t.goldTrim} stroke={t.goldDark} strokeWidth="1" />
          <ellipse cx="39" cy="48" rx="27" ry="25" fill={`url(#lanternGlow-${side})`} stroke={t.goldTrim} strokeWidth="2" />
          <ellipse cx="39" cy="48" rx="15" ry="25" fill="none" stroke={t.goldRib} strokeWidth="1.3" opacity="0.65" />
          <line x1="39" y1="23" x2="39" y2="73" stroke={t.goldRib} strokeWidth="1.3" opacity="0.65" />
          <rect x="25" y="71" width="28" height="7" rx="2" fill={t.goldTrim} stroke={t.goldDark} strokeWidth="1" />
          <circle cx="39" cy="82" r="3.5" fill={t.goldAccent} />
          <path d="M33 85v16M39 85v20M45 85v16" stroke={t.crimson} strokeWidth="2.4" strokeLinecap="round" />
        </svg>

        <div className="seasonal-couplet-cord h-3 w-0.5" />
        <div className="seasonal-couplet-card relative flex flex-col items-center rounded-xs px-3 py-3.5">
          <div className="seasonal-couplet-bar mb-2 h-1.5 w-8 rounded-full" />
          <div className="seasonal-couplet-text flex flex-col items-center gap-2 text-center font-extrabold tracking-widest">
            {words.map((word) => (
              <span key={word} className="text-[12px] leading-none drop-shadow-xs">
                {word}
              </span>
            ))}
          </div>
          <div className="seasonal-couplet-bar mt-2 h-1.5 w-8 rounded-full" />
        </div>
        <div className="seasonal-couplet-tassel h-5 w-1 rounded-b-full" />
      </div>
    </div>
  )
}

function TetDecorations({
  canvasTopOffset,
  headerDocTop,
}: {
  canvasTopOffset: number
  headerDocTop: number
}) {
  const t = SEASONAL_PALETTE.tet

  return (
    <>
      <SeasonalParticleCanvas mode="tet" topOffset={canvasTopOffset} />
      <TetCornerBranchAndCouplet
        side="left"
        words={SEASONAL_TET_COUPLETS.left}
        topOffset={headerDocTop}
      />
      <TetCornerBranchAndCouplet
        side="right"
        words={SEASONAL_TET_COUPLETS.right}
        topOffset={headerDocTop}
      />

      {/* Bottom-left: Anchored Potted Hoa Mai Vang Bonsai + Li Xi */}
      <div
        className="pointer-events-none fixed bottom-0 left-0 z-20 hidden 2xl:block"
        aria-hidden="true"
      >
        <svg
          className="h-[154px] w-[138px] min-[1720px]:h-[184px] min-[1720px]:w-[166px]"
          viewBox="0 0 190 210"
          fill="none"
        >
          <defs>
            <linearGradient id="tetPot" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor={t.potRedTop} />
              <stop offset="100%" stopColor={t.potRedBottom} />
            </linearGradient>
          </defs>

          <g className="seasonal-tree-sway" style={{ transformOrigin: '86px 156px' }}>
            <path
              d="M86 158 C84 128, 72 104, 52 74 M84 134 C108 112, 130 92, 152 66 M78 106 C86 80, 96 58, 108 32 M64 90 C44 86, 30 78, 18 68"
              stroke={t.branchBonsai}
              strokeWidth="6.5"
              strokeLinecap="round"
            />
            <ellipse cx="64" cy="112" rx="7" ry="3.2" transform="rotate(-35 64 112)" fill={t.leafLight} />
            <ellipse cx="118" cy="100" rx="7" ry="3.2" transform="rotate(20 118 100)" fill={t.leafDark} />
            <ellipse cx="96" cy="58" rx="6.5" ry="3" transform="rotate(-20 96 58)" fill={t.leafLight} />

            <TetFlowerIcon cx={48} cy={70} scale={1.2} isApricot />
            <TetFlowerIcon cx={22} cy={66} scale={1.0} isApricot />
            <TetFlowerIcon cx={82} cy={52} scale={1.1} isApricot />
            <TetFlowerIcon cx={112} cy={34} scale={1.25} isApricot />
            <TetFlowerIcon cx={146} cy={68} scale={1.2} isApricot />
            <TetFlowerIcon cx={126} cy={92} scale={1.05} isApricot />
            <TetFlowerIcon cx={68} cy={94} scale={0.95} isApricot />
            <TetFlowerIcon cx={102} cy={82} scale={1.0} isApricot />

            <g transform="translate(128, 96) rotate(8)">
              <rect x="0" y="0" width="18" height="26" rx="2" fill={t.crimson} stroke={t.goldAccent} strokeWidth="1.2" />
              <circle cx="9" cy="12" r="4.5" fill={t.goldAccent} />
            </g>
          </g>

          <path d="M46 154 H126 L116 206 H56 Z" fill="url(#tetPot)" stroke={t.goldTrim} strokeWidth="2" />
          <rect x="40" y="148" width="92" height="10" rx="3" fill={t.potRedRim} stroke={t.goldAccent} strokeWidth="1.8" />
          <circle cx="86" cy="180" r="13" fill="none" stroke={t.goldAccent} strokeWidth="1.8" />
          <polygon points="86,171 94,180 86,189 78,180" fill={t.goldAccent} opacity="0.85" />
        </svg>
      </div>

      {/* Bottom-right: Potted Hoa Dao Bonsai resting directly on top of FloatingSupport */}
      <div
        className="pointer-events-none fixed bottom-[64px] right-[32px] z-20 hidden lg:block"
        aria-hidden="true"
      >
        <svg
          className="h-[140px] w-[130px] 2xl:h-[168px] 2xl:w-[156px]"
          viewBox="0 0 186 200"
          fill="none"
        >
          <g
            className="seasonal-tree-sway"
            style={{ transformOrigin: '104px 148px', animationDelay: '-1.5s' }}
          >
            <path
              d="M104 150 C106 122, 118 98, 138 70 M106 126 C82 104, 60 86, 38 62 M112 98 C102 74, 92 52, 80 28"
              stroke={t.branchBonsai}
              strokeWidth="6"
              strokeLinecap="round"
            />
            <ellipse cx="122" cy="108" rx="7" ry="3.2" transform="rotate(30 122 108)" fill={t.leafLight} />
            <ellipse cx="72" cy="94" rx="7" ry="3.2" transform="rotate(-22 72 94)" fill={t.leafDark} />

            <TetFlowerIcon cx={138} cy={68} scale={1.15} isApricot={false} />
            <TetFlowerIcon cx={154} cy={88} scale={0.95} isApricot={false} />
            <TetFlowerIcon cx={80} cy={30} scale={1.2} isApricot={false} />
            <TetFlowerIcon cx={106} cy={56} scale={1.05} isApricot={false} />
            <TetFlowerIcon cx={40} cy={62} scale={1.15} isApricot={false} />
            <TetFlowerIcon cx={68} cy={86} scale={1.0} isApricot={false} />
            <TetFlowerIcon cx={92} cy={88} scale={0.95} isApricot={false} />
          </g>

          <path d="M64 146 H144 L134 196 H74 Z" fill={t.potDarkBody} stroke={t.goldTrim} strokeWidth="2" />
          <rect x="58" y="140" width="92" height="10" rx="3" fill={t.potDarkRim} stroke={t.goldAccent} strokeWidth="1.8" />
          <circle cx="104" cy="171" r="12" fill="none" stroke={t.goldAccent} strokeWidth="1.8" />
          <polygon points="104,163 111,171 104,179 97,171" fill={t.goldAccent} opacity="0.85" />
        </svg>
      </div>
    </>
  )
}

/* -------------------------------------------------------------------------- */
/* 4. Public Overlay Loader with Live Cross-Tab & Header Geometry Sync        */
/* -------------------------------------------------------------------------- */

const SEASONAL_EFFECT_CACHE_KEY = `${SEASONAL_STORAGE_SYNC_KEY}:effect`

function isActiveSeasonalEffect(value: unknown): value is ActiveSeasonalEffect {
  return value === 'none' || value === 'christmas' || value === 'tet'
}

function readCachedEffect(): ActiveSeasonalEffect | null {
  try {
    const raw = window.sessionStorage.getItem(SEASONAL_EFFECT_CACHE_KEY)
    return isActiveSeasonalEffect(raw) ? raw : null
  } catch {
    return null
  }
}

function writeCachedEffect(effect: ActiveSeasonalEffect) {
  try {
    window.sessionStorage.setItem(SEASONAL_EFFECT_CACHE_KEY, effect)
  } catch {
    // ignore storage quota / privacy mode errors
  }
}

export function SubtleSeasonalOverlay() {
  const pathname = usePathname() || ''
  const isAdminRoute = pathname.startsWith('/admin')
  const [effect, setEffect] = useState<ActiveSeasonalEffect>('none')
  const [canvasTopOffset, setCanvasTopOffset] = useState(125)
  const [headerDocTop, setHeaderDocTop] = useState(41)

  useEffect(() => {
    let active = true

    const cached = readCachedEffect()
    if (cached && cached !== 'none') {
      setEffect(cached)
    }

    const fetchSeasonal = async () => {
      const res = await apiClient.fetchSeasonalStatus()
      if (active && res.ok) {
        setEffect(res.activeEffect)
        writeCachedEffect(res.activeEffect)
      }
    }

    void fetchSeasonal()

    const onStorage = (event: StorageEvent) => {
      if (event.key === SEASONAL_STORAGE_SYNC_KEY) {
        void fetchSeasonal()
      }
    }

    const onLocalSync = (event: Event) => {
      const detail = (event as CustomEvent<unknown>).detail
      if (isActiveSeasonalEffect(detail)) {
        setEffect(detail)
        writeCachedEffect(detail)
        return
      }
      void fetchSeasonal()
    }

    const onVisibilityChange = () => {
      if (!document.hidden) {
        void fetchSeasonal()
      }
    }

    window.addEventListener('storage', onStorage)
    window.addEventListener(SEASONAL_STORAGE_SYNC_KEY, onLocalSync)
    document.addEventListener('visibilitychange', onVisibilityChange)
    return () => {
      active = false
      window.removeEventListener('storage', onStorage)
      window.removeEventListener(SEASONAL_STORAGE_SYNC_KEY, onLocalSync)
      document.removeEventListener('visibilitychange', onVisibilityChange)
    }
  }, [])

  useEffect(() => {
    if (effect === 'none' || isAdminRoute) return

    let raf = 0
    const syncOffsets = () => {
      raf = 0
      const header = document.querySelector('header')
      if (!header) return
      const topStrip = header.previousElementSibling as HTMLElement | null
      const rect = header.getBoundingClientRect()
      const nextCanvas = Math.max(0, Math.round(rect.bottom))
      const nextHeaderTop = topStrip ? Math.max(0, Math.round(topStrip.offsetHeight)) : 0
      setCanvasTopOffset((prev) => (prev === nextCanvas ? prev : nextCanvas))
      setHeaderDocTop((prev) => (prev === nextHeaderTop ? prev : nextHeaderTop))
    }

    const scheduleSync = () => {
      if (!raf) raf = window.requestAnimationFrame(syncOffsets)
    }

    scheduleSync()
    window.addEventListener('scroll', scheduleSync, { passive: true })
    window.addEventListener('resize', scheduleSync, { passive: true })

    const headerEl = document.querySelector('header')
    const topStripEl = headerEl?.previousElementSibling ?? null
    headerEl?.addEventListener('transitionend', scheduleSync)
    const ro =
      typeof ResizeObserver !== 'undefined' && headerEl ? new ResizeObserver(scheduleSync) : null
    if (ro && headerEl) {
      ro.observe(headerEl)
      if (topStripEl) ro.observe(topStripEl)
    }

    return () => {
      if (raf) window.cancelAnimationFrame(raf)
      window.removeEventListener('scroll', scheduleSync)
      window.removeEventListener('resize', scheduleSync)
      headerEl?.removeEventListener('transitionend', scheduleSync)
      ro?.disconnect()
    }
  }, [effect, isAdminRoute, pathname])

  if (isAdminRoute) {
    return null
  }
  if (effect === 'christmas') {
    return <ChristmasDecorations canvasTopOffset={canvasTopOffset} headerDocTop={headerDocTop} />
  }
  if (effect === 'tet') {
    return <TetDecorations canvasTopOffset={canvasTopOffset} headerDocTop={headerDocTop} />
  }
  return null
}
