/* global process, fetch, AbortSignal */
import { build } from 'esbuild'
import { createRequire } from 'node:module'
import { resolve } from 'node:path'

import { validatePublicSnapshot } from './portfolio-revision.mjs'
export { validatePublicSnapshot }

export async function getBuildContentSnapshot(root, fixtures) {
  if (!fixtures && !process.env.DATABASE_URL) {
    const response = await fetch('https://adakansoftware.com/api/public-content', { signal: AbortSignal.timeout(30000) })
    if (!response.ok) throw new Error(`Public content snapshot unavailable (${response.status}); refusing to publish fallback content`)
    return validatePublicSnapshot(await response.json())
  }
  const source = fixtures ? { stdin: { contents: `import {getProjects,getLogoWorks} from './lib/site-data.ts'; export function GET(){return Response.json({projects:{tr:getProjects('tr'),en:getProjects('en')},logos:{tr:getLogoWorks('tr'),en:getLogoWorks('en')}})}`, resolveDir: root, loader: 'ts' } } : { entryPoints: [resolve(root, 'app/api/public-content/route.ts')] }
  const bundle = await build({ ...source, bundle: true, write: false, platform: 'node', format: 'cjs', packages: 'external',
    alias: { '@': root, 'next/cache': resolve(root, 'worker/runtime/cache.ts') },
  })
  const compiled = { exports: {} }
  new Function('require', 'module', 'exports', bundle.outputFiles[0].text)(createRequire(import.meta.url), compiled, compiled.exports)
  const response = await compiled.exports.GET()
  if (!response.ok) throw new Error('Cannot publish content after a database read failure')
  return validatePublicSnapshot(await response.json())
}
