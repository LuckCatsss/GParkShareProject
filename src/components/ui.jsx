import { useEffect } from 'react'

export const PageShell = ({ children, className = '' }) => (
  <div className={`mx-auto flex min-h-screen w-full max-w-md flex-col bg-slate-50 ${className}`}>
    {children}
  </div>
)

export const SectionCard = ({ children, className = '' }) => (
  <div className={`rounded-2xl bg-white p-4 shadow-card ${className}`}>{children}</div>
)

export const Button = ({ variant = 'primary', className = '', ...props }) => {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition'
  const variants = {
    primary: 'bg-ink-900 text-white hover:bg-ink-700',
    ghost: 'bg-slate-100 text-ink-700 hover:bg-slate-200',
    outline: 'border border-slate-200 bg-white text-ink-700 hover:bg-slate-50'
  }
  return <button className={`${base} ${variants[variant]} ${className}`} {...props} />
}

export const Badge = ({ children }) => (
  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs text-ink-500">{children}</span>
)

export const Divider = () => <div className="h-px w-full bg-slate-100" />

export const BottomSheet = ({ open, onClose, children }) => {
  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-40 flex items-end justify-center bg-black/40">
      <div className="relative w-full max-w-md rounded-t-3xl bg-white p-5 shadow-soft">
        <button
          className="absolute right-4 top-4 rounded-full bg-slate-100 px-3 py-1 text-xs text-ink-500"
          onClick={onClose}
        >
          关闭
        </button>
        {children}
      </div>
    </div>
  )
}

export const Modal = ({ open, children }) => {
  if (!open) return null
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="w-full max-w-sm rounded-3xl bg-white p-5 shadow-soft">{children}</div>
    </div>
  )
}

export const Input = ({ className = '', ...props }) => (
  <input
    className={`w-full rounded-2xl border border-slate-200 bg-white px-4 py-2 text-sm outline-none transition focus:border-ink-900 ${className}`}
    {...props}
  />
)

export const Textarea = ({ className = '', ...props }) => (
  <textarea
    className={`w-full rounded-2xl border border-slate-200 bg-white px-4 py-2 text-sm outline-none transition focus:border-ink-900 ${className}`}
    {...props}
  />
)

export const Skeleton = ({ className = '' }) => (
  <div className={`animate-pulse rounded-2xl bg-slate-200 ${className}`} />
)

export const Toast = ({ tone = 'success', message, actionLabel, onAction }) => {
  const tones = {
    success: 'bg-emerald-500/90',
    error: 'bg-rose-500/90',
    warning: 'bg-amber-500/90'
  }
  return (
    <div className={`flex items-center justify-between gap-3 rounded-2xl px-4 py-3 text-sm text-white ${tones[tone]}`}>
      <span>{message}</span>
      {actionLabel ? (
        <button className="text-xs font-semibold underline" onClick={onAction}>
          {actionLabel}
        </button>
      ) : null}
    </div>
  )
}
