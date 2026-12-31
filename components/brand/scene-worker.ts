import { createScene } from './scene'

let scene: ReturnType<typeof createScene> | undefined
let frame = 0
let reduced = false

function draw(ms: number) {
  scene?.draw(reduced ? 0 : ms / 1000)
  if (!reduced) frame = requestAnimationFrame(draw)
}

self.onmessage = ({ data }) => {
  if (data.surface) {
    scene = createScene(data.surface, data.bitmap)
    scene.draw(0)
    self.postMessage('ready')
    return
  }
  cancelAnimationFrame(frame)
  reduced = data.reduced
  if (data.active) draw(performance.now())
}
