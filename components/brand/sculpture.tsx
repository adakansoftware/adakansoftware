'use client'

import { useEffect, useRef, useId } from 'react'
import { outline } from './geometry'

export function Sculpture() {
  const holder = useRef<HTMLDivElement>(null)
  const key = useId()
  useEffect(() => {
    const host = holder.current!
    let cancelled = false
    let stop: (() => void) | undefined
    // Allow input and layout between the expensive WebGL setup steps.
    const yieldToPage = () => new Promise<void>(resolve => setTimeout(resolve, 0))
    async function start() {
      const canvas = document.createElement('canvas')
      if (!canvas.getContext('webgl2', { alpha: true, antialias: true })) return
      const [T, { SVGLoader }, { RoomEnvironment }, { toCreasedNormals }] = await Promise.all([
        import('three'), import('three/examples/jsm/loaders/SVGLoader.js'),
        import('three/examples/jsm/environments/RoomEnvironment.js'),
        import('three/examples/jsm/utils/BufferGeometryUtils.js'),
      ])
      if (cancelled) return
      await yieldToPage()
      if (cancelled) return
      const renderer = new T.WebGLRenderer({ canvas, alpha: true, antialias: true })
      stop = () => renderer.dispose()
      renderer.setSize(820, 820, false)
      canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%'
      const scene = new T.Scene()
      const camera = new T.PerspectiveCamera(31, 1, 1, 9000)
      camera.position.z = 2630
      const room = new RoomEnvironment()
      const pmrem = new T.PMREMGenerator(renderer)
      const env = pmrem.fromScene(room, 0.025)
      scene.environment = env.texture
      room.dispose()
      pmrem.dispose()
      stop = () => { env.dispose(); renderer.dispose() }
      await yieldToPage()
      if (cancelled) return
      const path = new SVGLoader().parse('<svg xmlns="http://www.w3.org/2000/svg"><path d="' + outline + '"/></svg>').paths[0]
      const shapes = path.toShapes()
      // Both pieces share the artwork origin so the rim follows the open counter.
      function shell(depth: number, radius: number, z: number) {
        const raw = new T.ExtrudeGeometry(shapes, {
          depth, bevelEnabled: true, bevelSegments: 10, bevelThickness: radius,
          bevelSize: radius, curveSegments: 48,
        })
        raw.translate(-512, -512, z)
        const geometry = toCreasedNormals(raw, Math.PI / 4)
        if (geometry !== raw) raw.dispose()
        const uv = geometry.getAttribute('uv')
        const pos = geometry.getAttribute('position')
        for (let i = 0; i < pos.count; i++) {
          uv.setXY(i, pos.getX(i) / 1024 + .5, pos.getY(i) / 1024 + .5)
        }
        return geometry
      }
      const body = shell(124, 17, -78)
      stop = () => { body.dispose(); env.dispose(); renderer.dispose() }
      await yieldToPage()
      if (cancelled) return
      const enamel = shell(12, 8, 62)
      stop = () => { body.dispose(); enamel.dispose(); env.dispose(); renderer.dispose() }
      const artwork = '/adakan-logo-v4.png'
      const logo = document.querySelector<HTMLImageElement>(`img[src="${artwork}"]`)
      const texture = logo?.complete && logo.naturalWidth
        ? new T.Texture(logo)
        : await new T.TextureLoader().loadAsync(artwork)
      if (cancelled) { texture.dispose(); return }
      texture.needsUpdate = true
      texture.colorSpace = T.SRGBColorSpace
      texture.flipY = false
      // Preserve the artwork under a satin clear coat, with a broad studio reflection.
      const face = new T.MeshPhysicalMaterial({
        emissive: 0xffffff, emissiveMap: texture, emissiveIntensity: .96,
        color: 0x011321, metalness: .58, roughness: .34, envMapIntensity: .32,
        clearcoat: .24, clearcoatRoughness: .26,
      })
      face.onBeforeCompile = shader => {
        shader.fragmentShader = shader.fragmentShader.replace('#include <emissivemap_fragment>', `
          #include <emissivemap_fragment>
          vec2 st = vEmissiveMapUv;
          float axis = st.x + 0.36 * st.y + normal.x * 0.7;
          float strip = exp(-pow(abs(axis - .35) * 5.0, 2.0));
          float edge = exp(-pow(abs(axis - .14) * 19.0, 2.0));
          totalEmissiveRadiance *= 1.04 - .22 * st.y;
          totalEmissiveRadiance += vec3(.75,.9,1.) * (.105 * strip + .038 * edge);
        `)
      }
      const trim = new T.MeshStandardMaterial({
        color: 0x1275c2, metalness: .62, roughness: .24, envMapIntensity: 1.25,
      })
      const metal = new T.MeshStandardMaterial({
        color: 0x526478, metalness: .92, roughness: .3, envMapIntensity: 1.12,
      })
      const rim = new T.MeshStandardMaterial({
        color: 0xabbac9, metalness: .87, roughness: .24, envMapIntensity: 1.05,
      })
      const mesh = new T.Group()
      mesh.add(new T.Mesh(body,[rim,metal]),new T.Mesh(enamel,[face,trim]))
      mesh.scale.y = -1
      scene.add(mesh)

      // The dark polished floor only catches the lower silhouette.
      const reflected = new T.MeshBasicMaterial({
        color: 0x4189bb, transparent: true, depthWrite: false,
      })
      reflected.onBeforeCompile = shader => {
        shader.vertexShader = 'varying float heightAboveFloor;\n' + shader.vertexShader.replace(
          '#include <project_vertex>',
          '#include <project_vertex>\nheightAboveFloor = -mvPosition.y - 510.0;',
        )
        shader.fragmentShader = 'varying float heightAboveFloor;\n' + shader.fragmentShader.replace(
          '#include <opaque_fragment>',
          'diffuseColor.a *= .23 * (1.0 - smoothstep(0.0, 152.0, heightAboveFloor));\n#include <opaque_fragment>',
        )
      }
      const floor = new T.Group()
      floor.position.y = -1020
      floor.scale.y = -1
      const reflection = new T.Mesh(body, reflected)
      reflection.scale.copy(mesh.scale)
      floor.add(reflection)
      scene.add(floor)

      function light(x:number,y:number,z:number,color:number,power:number) {
        const l = new T.DirectionalLight(color,power)
        l.position.set(x,y,z)
        scene.add(l)
      }
      light(-3,4,5,0xffffff,2.2)
      light(3,1,-2,0xc3e4ff,3.2)
      light(-4,-2,0,0x338aff,1.2)
      let frame = 0
      const motion = matchMedia('(prefers-reduced-motion: reduce)')
      function draw(ms:number) {
        const t = motion.matches ? 0 : ms / 1000
        mesh.rotation.set(0.085+0.022*Math.sin(t*0.32),-0.46+0.13*Math.sin(t*0.4),0.008)
        mesh.position.y = 22 + 5 * Math.sin(t * 0.35)
        reflection.rotation.copy(mesh.rotation)
        reflection.position.copy(mesh.position)
        renderer.render(scene,camera)
        if (!motion.matches) frame = requestAnimationFrame(draw)
      }
      let visible = false
      function update() {
        cancelAnimationFrame(frame)
        if (visible && !document.hidden) draw(performance.now())
      }
      const observer = new IntersectionObserver(([entry]) => {visible=entry.isIntersecting;update()})
      stop = () => {
        observer.disconnect()
        motion.removeEventListener('change',update)
        document.removeEventListener('visibilitychange',update)
        cancelAnimationFrame(frame)
        canvas.remove()
        host.querySelector('svg')?.removeAttribute('hidden')
        for (const resource of [body,enamel,texture,metal,rim,face,trim,reflected,env,renderer]) resource.dispose()
      }
      if (cancelled) return stop()
      draw(0)
      cancelAnimationFrame(frame)
      host.append(canvas)
      host.querySelector('svg')?.setAttribute('hidden','')
      observer.observe(host)
      motion.addEventListener('change',update)
      document.addEventListener('visibilitychange',update)
    }
    void start().catch(() => stop?.())
    return () => {cancelled=true;stop?.()}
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








