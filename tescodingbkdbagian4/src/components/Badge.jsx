/**
 * Status badge component that conditionally renders login state.
 */
function Badge({ isLogin }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ring-1 ring-inset transition ${
        isLogin
          ? 'bg-emerald-500/15 text-emerald-300 ring-emerald-500/30'
          : 'bg-amber-500/15 text-amber-300 ring-amber-500/30'
      }`}
    >
      <span
        className={`h-2 w-2 rounded-full ${
          isLogin ? 'bg-emerald-400' : 'bg-amber-400'
        }`}
      />
      {isLogin ? 'sudah login' : 'belum login'}
    </span>
  )
}

export default Badge
