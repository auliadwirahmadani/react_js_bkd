/**
 * Card component displaying user profile data stored in an object state.
 */
function Card({ user, headerRight, children }) {
  return (
    <section className="rounded-2xl border border-slate-800 bg-slate-900/75 p-6 shadow-xl shadow-violet-950/20">
      <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-white">Profil Pengguna</h2>
          <p className="text-xs text-slate-400">
            Data disimpan sebagai object state ({'{ nama, email }'})
          </p>
        </div>
        {headerRight}
      </div>

      <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 rounded-xl border border-slate-800 bg-slate-950/60 p-4">
        <div>
          <dt className="text-xs font-medium uppercase tracking-wider text-slate-400">
            Nama
          </dt>
          <dd className="mt-1 text-sm font-semibold text-slate-100">
            {user.nama || '-'}
          </dd>
        </div>
        <div>
          <dt className="text-xs font-medium uppercase tracking-wider text-slate-400">
            Email
          </dt>
          <dd className="mt-1 text-sm font-semibold text-cyan-300 break-all">
            {user.email || '-'}
          </dd>
        </div>
      </dl>

      {children ? <div className="mt-4">{children}</div> : null}
    </section>
  )
}

export default Card
