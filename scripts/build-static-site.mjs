/* global process, console */
import { cp, mkdir, rm, symlink, writeFile, readFile, readdir, rename } from 'node:fs/promises'
import { dirname, resolve, relative, isAbsolute } from 'node:path'
import { fileURLToPath } from 'node:url'
import { spawnSync } from 'node:child_process'
import { build } from 'esbuild'
import { getBuildContentSnapshot } from './public-content-snapshot.mjs'
import { portfolioRevision } from './portfolio-revision.mjs'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const routeGeneration = spawnSync(process.execPath, ['scripts/generate-route-data.mjs'], { cwd: root, stdio: 'inherit' })
if (routeGeneration.status !== 0) process.exit(routeGeneration.status ?? 1)
const staging = resolve(root, '.static-build')
const assets = resolve(root, '.free-worker/assets')
const snapshot = await getBuildContentSnapshot(root, process.argv.includes('--fixtures'))
const revision = portfolioRevision(snapshot)
const requested = JSON.parse(await readFile(resolve(root, 'portfolio-revision.json'), 'utf8'))
const publicationDate = requested.requested === revision ? requested.date : ''
async function clearOwnedDirectory(target) {
  const inside = relative(root, target)
  if (!inside || inside.startsWith('..') || isAbsolute(inside)) throw new Error('Refusing to delete outside build workspace')
  await rm(target, { recursive: true, force: true })
}
await clearOwnedDirectory(staging)
await mkdir(staging, { recursive: true })
for (const name of ['app', 'components', 'hooks', 'lib', 'public', 'styles', 'package.json', 'tsconfig.json', 'next-env.d.ts', 'postcss.config.mjs', 'tailwind.config.ts', 'next.config.mjs']) {
  try {
    await cp(resolve(root, name), resolve(staging, name), {
      recursive: true,
      // Export complete HTML instead of streaming the main content behind a loading boundary.
      filter: (source) => !['app/api', 'app/og', 'app/loading.tsx', 'app/[locale]/loading.tsx'].includes(relative(root, source).replaceAll('\\', '/')),
    })
  } catch (error) {
    if (error.code !== 'ENOENT' || !['hooks', 'styles', 'next-env.d.ts'].includes(name)) throw error
  }
}
await symlink(resolve(root, 'node_modules'), resolve(staging, 'node_modules'), process.platform === 'win32' ? 'junction' : 'dir')
// Ship one self-contained worker. No dynamic imports or additional CSP origins.
const scene = await build({
  entryPoints: ['components/brand/scene-worker.ts'], bundle: true, minify: true,
  outdir: resolve(staging, 'public'), entryNames: 'sculpture-[hash]', metafile: true,
  format: 'iife', platform: 'browser', target: 'es2022',
})
const sceneUrl = '/' + relative(resolve(staging, 'public'), Object.keys(scene.metafile.outputs)[0])
if (!/^\/sculpture-[A-Z0-9]+\.js$/.test(sceneUrl)) throw new Error('Unexpected scene worker path')
const geometry = resolve(staging, 'components/brand/geometry.ts')
await writeFile(geometry, (await readFile(geometry, 'utf8')).replace("sceneWorkerUrl: string = ''", "sceneWorkerUrl: string = " + JSON.stringify(sceneUrl)))
const contentTemplate = await readFile(resolve(staging, 'lib/build-content.ts'), 'utf8')
await writeFile(resolve(staging, 'lib/build-content.ts'), contentTemplate.replace('null // BUILD_CONTENT_VALUE', JSON.stringify(snapshot) + ' // BUILD_CONTENT_VALUE'))
// A root layout cannot read child segment params. Separate locale roots keep
// HTML language and server-rendered footer content correct without request headers.
const layout = await readFile(resolve(staging, 'app/layout.tsx'), 'utf8')
await writeFile(resolve(staging, 'components/static-root-layout.tsx'), layout.replace('"./globals.css"', '"../app/globals.css"'))
await rm(resolve(staging, 'app/layout.tsx'))
await mkdir(resolve(staging, 'app/(tr)'), { recursive: true })
for (const entry of await readdir(resolve(staging, 'app'), { withFileTypes: true })) {
  if (['(tr)', '[locale]', 'robots.ts'].includes(entry.name) || entry.name.endsWith('.css')) continue
  await rename(resolve(staging, 'app', entry.name), resolve(staging, 'app/(tr)', entry.name))
}
await writeFile(resolve(staging, 'app/(tr)/layout.tsx'), `import RootLayout from '@/components/static-root-layout'\nexport { metadata, viewport } from '@/components/static-root-layout'\nexport default function Layout({children}: {children: React.ReactNode}) { return <RootLayout params={Promise.resolve({locale:'tr'})}>{children}</RootLayout> }\n`)
await writeFile(resolve(staging, 'app/[locale]/layout.tsx'), `import RootLayout from '@/components/static-root-layout'\nimport { getPrefixedLocaleStaticParams, getPrefixedRouteLocale } from '@/lib/route-locale'\nexport { metadata, viewport } from '@/components/static-root-layout'\nexport function generateStaticParams() { return getPrefixedLocaleStaticParams() }\nexport default async function Layout({children,params}: {children: React.ReactNode; params: Promise<{locale:string}>}) { const locale=await getPrefixedRouteLocale(params); return <RootLayout params={Promise.resolve({locale})}>{children}</RootLayout> }\n`)
await writeFile(resolve(staging, 'next.config.mjs'), `import base from '../next.config.mjs'\nconst { headers, ...config } = base\nexport default { ...config, output: 'export', outputFileTracingRoot: ${JSON.stringify(root)}, turbopack: { root: ${JSON.stringify(root)} }, images: { ...base.images, unoptimized: true } }\n`)
const result = spawnSync(process.execPath, [resolve(root, 'node_modules/next/dist/bin/next'), 'build', '--webpack'], {
  cwd: staging,
  stdio: 'inherit',
  env: { ...process.env, NEXT_STATIC_EXPORT: '1', PORTFOLIO_PUBLISHED_DATE: publicationDate },
})
if (result.error) throw result.error
if (result.status !== 0) process.exit(result.status ?? 1)
await clearOwnedDirectory(assets)
await cp(resolve(staging, 'out'), assets, { recursive: true })
await writeFile(resolve(assets, 'portfolio-revision.txt'), revision + '\n')
console.log('Static site exported to .free-worker/assets')
