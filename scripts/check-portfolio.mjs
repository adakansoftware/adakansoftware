/* global fetch, AbortSignal, console, URL */
import { readFile, writeFile } from 'node:fs/promises'
import { portfolioRevision } from './portfolio-revision.mjs'

async function readLive(path) {
  const response = await fetch('https://adakansoftware.com/' + path, {
    signal: AbortSignal.timeout(20000), redirect: 'error', cache: 'no-store',
  })
  if (!response.ok) throw new Error('Portfolio check failed: HTTP ' + response.status)
  return response
}

const deployed = (await (await readLive('portfolio-revision.txt')).text()).trim()
if (!/^[a-f0-9]{64}$/.test(deployed)) throw new Error('Invalid published revision')
const current = portfolioRevision(await (await readLive('api/public-content')).json())
if (current !== deployed) {
  const file = new URL('../portfolio-revision.json', import.meta.url)
  const previous = JSON.parse(await readFile(file, 'utf8'))
  // Do not queue the same failing deployment indefinitely. A later change
  // (including reverting a published edit) must still trigger another build.
  if (previous.requested === current && previous.deployed === deployed) {
    throw new Error('Previous portfolio publication is still pending. Check Workers Builds.')
  }
  await writeFile(file, JSON.stringify({ deployed, requested: current, date: new Date().toISOString().slice(0, 10) }, null, 2) + '\n')
  console.log('Public portfolio changed.')
} else {
  console.log('Public portfolio is current.')
}
