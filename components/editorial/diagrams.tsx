import { cn } from '@/lib/utils'
import { outline, folds } from '@/components/brand/geometry'

export function LogoConstruction({className, tr = true}:{className?:string; tr?:boolean}) {
  return (
    <div role="img" aria-label={tr ? "Adakan logosunun ön görünüşü, çizim kılavuzları ve üç boyutlu tel kafes görünümü" : "Adakan logo construction and 3D wireframe"} className={cn('relative aspect-[2000/1220] w-full overflow-hidden rounded-md bg-[#060e1b]',className)}>
      <div className="dotted-grid absolute inset-0 opacity-70" />
      <svg viewBox="0 0 2000 1220" className="absolute inset-0 size-full" fill="none">
        <g transform="translate(174 126) scale(.94)">
          <g stroke="#5798cf" strokeWidth="2" opacity=".32">
            {[0,170,358,512,731,803,1024].map(x=><path key={x} d={`M${x} -50V1110`}/>)}
            {[39,222,417,524,670,775,986].map(y=><path key={y} d={`M-130 ${y}H1130`}/>)}
            <ellipse cx="493" cy="490" rx="366" ry="175" transform="rotate(-29 493 490)" strokeDasharray="10 9"/>
            <path d="M-30 808L1046 157M-30 477L749 6" strokeDasharray="14 9"/>
          </g>
          <image href="/adakan-logo-v4.png" width="1024" height="1024" opacity=".84"/>
          <path d={outline} stroke="#9cddff" strokeWidth="3"/>
          <path d={folds} stroke="white" strokeOpacity=".58" strokeWidth="2"/>
          {[[606,39],[180,222],[170,670],[358,980],[731,775],[731,524],[803,417],[803,804],[1024,465],[1024,986]].map(([x,y])=><rect key={x+'-'+y} x={x-6} y={y-6} width="12" height="12" fill="#dcf6ff" stroke="#007acb" strokeWidth="2"/>)}
          <path d="M0 1040H1024m0 -12v24M0 1028v24M-65 39V986M-77 39h24M-77 986h24" stroke="#91c8ec" strokeWidth="2"/>
          <g textAnchor="middle" fill="#bce5ff" fontFamily="monospace" fontSize="39"><text x="512" y="1094">1024</text><text transform="translate(-85 512) rotate(-90)">947</text></g>
        </g>
        <g transform="translate(1290 346) skewY(-12) scale(.48 .53)" stroke="#52aaff" strokeWidth="4">
          {Array.from({length:11},(_,i)=><path key={i} d={outline} transform={`translate(${150-i*15} ${95-i*9.5})`} opacity=".48"/>)}
          <path d={outline} fill="#09203c" stroke="#abe3ff" strokeWidth="6"/>
          <path d={folds}/>
        </g>
      </svg>
    </div>
  )
}
export function LogoStep({step,className}:{step:'grid'|'curve'|'fold';className?:string}) {
  return <svg className={cn('w-full',className)} viewBox="-80 -80 1184 1184" fill="none" aria-hidden>
    {[0,170,358,512,731,803,1024].map(n=><path key={n} d={`M${n} -50V1074M-50 ${n}H1074`} stroke="currentColor" strokeWidth="4" opacity=".17"/>)}
    {step==='fold' ? <image href="/adakan-logo-v4.png" width="1024" height="1024"/> :
      <path d={outline} stroke="currentColor" strokeWidth="7" opacity={step==='grid'?.4:1}/>}
    {step==='curve' && <path d={folds} stroke="#008dff" strokeWidth="9"/>}
  </svg>
}
export function WorkflowDiagram({ className, tr = true }: { className?: string; tr?: boolean }) {
  return (
    <svg
      viewBox="0 0 480 360"
      className={cn('h-auto w-full', className)}
      fill="none"
      role="img"
      aria-label={tr ? "Teklif talebinden sevkiyata kadar tek çizgide ilerleyen iş akışı şeması" : "Workflow from initial request to dispatch"}
    >
      <defs>
        <pattern id="wf-grid" width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M24 0H0V24" stroke="currentColor" strokeOpacity="0.07" strokeWidth="1" />
        </pattern>
        <marker id="wf-arrow" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M1 1.5L8 5L1 8.5" stroke="var(--accent)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </marker>
      </defs>

      <rect x="0" y="0" width="480" height="360" fill="url(#wf-grid)" />

      {/* Connectors */}
      <path d="M172 88H196" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#wf-arrow)" />
      <path d="M272 126V164" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#wf-arrow)" />
      <path d="M196 232H176" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#wf-arrow)" />

      <circle cx="172" cy="88" r="3" fill="var(--accent)" />
      <circle cx="272" cy="126" r="3" fill="var(--accent)" />

      {/* Nodes */}
      {[
        { x: 32, y: 50, title: tr ? 'Talep' : 'Request', sub: tr ? 'Form ya da e-posta' : 'Form or email' },
        { x: 200, y: 50, title: tr ? 'Onay' : 'Approval', sub: tr ? 'Tek tıkla onay' : 'One click' },
        { x: 200, y: 194, title: tr ? 'Üretim emri' : 'Work order', sub: tr ? 'Otomatik kayıt' : 'Auto-save' },
        { x: 32, y: 194, title: tr ? 'Sevkiyat' : 'Dispatch', sub: tr ? 'Bildirim ve irsaliye' : 'Delivery note' },
      ].map((node) => (
        <g key={node.title}>
          <rect x={node.x} y={node.y} width="140" height="76" rx="7" fill="currentColor" fillOpacity="0.05" stroke="currentColor" strokeOpacity="0.28" strokeWidth="1" />
          <text x={node.x + 16} y={node.y + 35} fontSize="18" fill="currentColor" letterSpacing="-0.02em">
            {node.title}
          </text>
          <text x={node.x + 16} y={node.y + 57} fontSize="12.5" fill="currentColor" fillOpacity="0.55">
            {node.sub}
          </text>
        </g>
      ))}

      {/* Reporting note */}
      <g>
        <rect x="28" y="290" width="424" height="42" rx="7" fill="currentColor" fillOpacity="0.03" stroke="currentColor" strokeOpacity="0.16" strokeWidth="1" strokeDasharray="3 4" />
        <circle cx="50" cy="311" r="4" fill="var(--accent)" />
        <text x="64" y="316" fontSize="13" fill="currentColor" fillOpacity="0.65">
          {tr ? 'Tüm adımlar tek veri tabanında kayıtlıdır · raporlama hazır gelir' : 'All steps are recorded in one database for reporting'}
        </text>
      </g>
    </svg>
  )
}
