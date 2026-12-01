/**
 * Child component that receives a `nama` prop from its parent and displays it.
 */
function Greeting({ nama }) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/75 px-6 py-4 shadow-lg shadow-violet-950/20 flex flex-wrap items-center justify-between gap-2">
      <div>
        <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
          Komponen Anak (Props)
        </p>
        <p className="mt-0.5 text-base font-semibold text-white">
          Halo, <span className="text-violet-300">{nama || 'Tamu'}</span>!
        </p>
      </div>
      <span className="rounded-full bg-cyan-500/15 px-3 py-1 font-mono text-xs text-cyan-300 ring-1 ring-inset ring-cyan-500/30">
        props.nama = &quot;{nama || 'Tamu'}&quot;
      </span>
    </div>
  )
}

export default Greeting
