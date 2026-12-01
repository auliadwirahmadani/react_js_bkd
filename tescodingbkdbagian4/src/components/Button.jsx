const VARIANT_CLASSES = {
  primary:
    'bg-violet-600 text-white shadow-lg shadow-violet-600/25 hover:bg-violet-500 focus-visible:outline-violet-400',
  secondary:
    'border border-slate-700 bg-slate-800 text-slate-200 hover:border-slate-600 hover:bg-slate-700 hover:text-white focus-visible:outline-slate-400',
  danger:
    'border border-rose-500/30 bg-rose-500/15 text-rose-300 hover:bg-rose-500/25 hover:text-rose-200 focus-visible:outline-rose-400',
}

const SIZE_CLASSES = {
  sm: 'px-3 py-1.5 text-xs',
  md: 'px-4 py-2.5 text-sm',
}

/**
 * Reusable button component with variant/size styling and click event handling.
 */
function Button({
  children,
  onClick,
  type = 'button',
  variant = 'primary',
  size = 'md',
  disabled = false,
  className = '',
}) {
  const variantStyle = VARIANT_CLASSES[variant] ?? VARIANT_CLASSES.primary
  const sizeStyle = SIZE_CLASSES[size] ?? SIZE_CLASSES.md

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 active:scale-95 disabled:cursor-not-allowed disabled:opacity-50 ${sizeStyle} ${variantStyle} ${className}`}
    >
      {children}
    </button>
  )
}

export default Button
