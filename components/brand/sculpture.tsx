'use client'

import { useEffect, useRef, useId } from 'react'
import { outline, sceneWorkerUrl } from './geometry'

export function Sculpture() {
  const holder = useRef<HTMLDivElement>(null)
  const key = useId()
  useEffect(() => {
    const host = holder.current!
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    let cancelled = false
    let visible = false
    let frame = 0
    let worker: Worker | undefined
    let scene: ReturnType<typeof import('./scene').createScene> | undefined
    let canvas = document.createElement('canvas')
    const svg = host.querySelector('svg')
    const artwork = '/adakan-logo-v4.png'
    const image = document.querySelector<HTMLImageElement>('img[src="' + artwork + '"]') ?? new Image()
    if (!image.src) image.src = artwork

    function draw(ms: number) {
      scene?.draw(motion.matches ? 0 : ms / 1000)
      if (!motion.matches) frame = requestAnimationFrame(draw)
    }
    function update() {
      cancelAnimationFrame(frame)
      const active = visible && !document.hidden
      if (worker) worker.postMessage({ active, reduced: motion.matches })
      else if (scene && active) draw(performance.now())
    }
    function display() {
      canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%'
      host.append(canvas)
      svg?.setAttribute('hidden', '')
      update()
    }
    async function fallback() {
      worker?.terminate()
      worker = undefined
      canvas.remove()
      svg?.removeAttribute('hidden')
      canvas = document.createElement('canvas')
      if (cancelled || !canvas.getContext('webgl2', { alpha: true, antialias: true })) return
      const { createScene } = await import('./scene')
      if (cancelled) return
      scene = createScene(canvas, image)
      scene.draw(0)
      display()
    }
    function recover() {
      void fallback().catch(() => scene?.dispose())
    }
    async function start() {
      await image.decode()
      if (cancelled) return
      if (!sceneWorkerUrl || !canvas.transferControlToOffscreen || !window.createImageBitmap) return recover()
      const bitmap = await createImageBitmap(image, { premultiplyAlpha: 'none', colorSpaceConversion: 'none' })
      if (cancelled) { bitmap.close(); return }
      const surface = canvas.transferControlToOffscreen()
      worker = new Worker(sceneWorkerUrl)
      worker.onerror = recover
      worker.onmessage = ({ data }) => {
        if (!cancelled && data === 'ready') display()
      }
      worker.postMessage({ surface, bitmap }, [surface, bitmap])
    }
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; update() })
    observer.observe(host)
    motion.addEventListener('change', update)
    document.addEventListener('visibilitychange', update)
    void start().catch(recover)
    return () => {
      cancelled = true
      observer.disconnect()
      motion.removeEventListener('change', update)
      document.removeEventListener('visibilitychange', update)
      cancelAnimationFrame(frame)
      worker?.terminate()
      scene?.dispose()
      canvas.remove()
      svg?.removeAttribute('hidden')
    }
  },[])
  return <div ref={holder} aria-hidden="true" className="absolute inset-0 m-auto aspect-square w-[81%] h-auto drop-shadow-[0_20px_20px_rgba(0,12,40,.5)]">
    <div className="absolute inset-x-[12%] top-[83%] h-[7%] rounded-[50%] bg-[radial-gradient(ellipse,#1877bf47,transparent_70%)] blur-sm" />
    <svg viewBox="-208 -208 1440 1440" className="size-full">
      <defs><path id={key} d={outline}/></defs>
      <g transform="translate(0 24) scale(.93 .96) skewY(-3)">
        {Array.from({length:67},(_,i)=><use key={i} href={'#'+key} x={67-i} y={(67-i)*.22} fill={i===0?'#74bfff':'#073b71'}/>)}
        <image href="/adakan-logo-v4.png" width="1024" height="1024"/>
      </g>
    </svg>
  </div>
}








