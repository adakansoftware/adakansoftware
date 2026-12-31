import * as T from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { toCreasedNormals } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { outline } from './geometry'

export function createScene(canvas: HTMLCanvasElement | OffscreenCanvas, image: HTMLImageElement | ImageBitmap) {
  const renderer = new T.WebGLRenderer({ canvas, alpha: true, antialias: true })
  renderer.setSize(820, 820, false)
  const scene = new T.Scene()
  const camera = new T.PerspectiveCamera(31, 1, 1, 9000)
  camera.position.z = 2630
  const room = new RoomEnvironment()
  const pmrem = new T.PMREMGenerator(renderer)
  const env = pmrem.fromScene(room, 0.025)
  scene.environment = env.texture
  room.dispose()
  pmrem.dispose()
  // The brand outline uses only absolute move, line and cubic commands.
  const path = new T.ShapePath()
  const tokens = outline.split(/\s+/)
  let cursor = 0
  const n = () => Number(tokens[cursor++])
  while (cursor < tokens.length) {
    switch (tokens[cursor++]) {
      case 'M': path.moveTo(n(), n()); break
      case 'L': path.lineTo(n(), n()); break
      case 'C': path.bezierCurveTo(n(), n(), n(), n(), n(), n()); break
      case 'Z': path.currentPath?.closePath(); break
      default: throw new Error('Unsupported brand outline')
    }
  }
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
  const enamel = shell(12, 8, 62)
  const texture = new T.Texture(image)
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
  return {
    draw(t: number) {
      mesh.rotation.set(0.085+0.022*Math.sin(t*0.32),-0.46+0.13*Math.sin(t*0.4),0.008)
      mesh.position.y = 22 + 5 * Math.sin(t * 0.35)
      reflection.rotation.copy(mesh.rotation)
      reflection.position.copy(mesh.position)
      renderer.render(scene,camera)
    },
    dispose() {
      for (const resource of [body,enamel,texture,metal,rim,face,trim,reflected,env,renderer]) resource.dispose()
    },
  }
}
