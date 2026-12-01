import Button from './Button'

/**
 * Displays a list of names from an array using .map(), rendering each item inside an <li>.
 */
function NameList({ names, selectedName, onSelectName, onRemoveName }) {
  if (names.length === 0) {
    return (
      <p className="rounded-xl border border-dashed border-slate-700 bg-slate-900/40 px-4 py-6 text-center text-sm text-slate-400">
        Daftar nama masih kosong. Tambahkan nama baru atau klik Reset Daftar.
      </p>
    )
  }

  return (
    <ul className="space-y-2.5">
      {names.map((name, index) => {
        const isSelected = selectedName === name

        return (
          <li
            key={`${name}-${index}`}
            className={`flex items-center justify-between gap-3 rounded-xl border px-4 py-3 transition ${
              isSelected
                ? 'border-violet-500/60 bg-violet-500/10'
                : 'border-slate-800 bg-slate-800/50 hover:border-slate-700'
            }`}
          >
            <div className="flex items-center gap-3 min-w-0">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-slate-800 text-xs font-semibold text-violet-300 ring-1 ring-slate-700">
                {index + 1}
              </span>
              <span className="truncate text-sm font-medium text-slate-100">
                {name}
              </span>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <Button
                variant="secondary"
                size="sm"
                onClick={() => onSelectName(name)}
              >
                {isSelected ? 'Dipilih' : 'Pilih'}
              </Button>
              <Button
                variant="danger"
                size="sm"
                onClick={() => onRemoveName(index, name)}
              >
                Hapus
              </Button>
            </div>
          </li>
        )
      })}
    </ul>
  )
}

export default NameList
