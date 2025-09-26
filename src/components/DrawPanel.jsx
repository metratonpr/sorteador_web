import { AnimatePresence, motion } from 'framer-motion'

export function DrawPanel({
  pendingCount,
  displayName,
  isDrawing,
  onDraw,
  shuffleBeforeDraw,
  onToggleShuffle,
  autoRemoveWinner,
  onToggleAutoRemove,
}) {
  return (
    <section className="mt-6 flex flex-col gap-6 rounded-3xl bg-white/80 p-6 shadow-glow backdrop-blur">
      <header className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="font-display text-2xl text-primary">Sorteio individual</h2>
          <p className="text-sm text-slate-600">{pendingCount} nomes dispon?veis.</p>
        </div>
        <button
          type="button"
          onClick={onDraw}
          disabled={isDrawing || pendingCount === 0}
          className="rounded-full bg-gradient-to-r from-primary to-secondary px-6 py-3 font-display text-lg text-white shadow-lg transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-60"
          aria-label="Iniciar sorteio"
        >
          {isDrawing ? 'Sorteando...' : 'Sortear agora'}
        </button>
      </header>

      <AnimatePresence>
        {displayName && (
          <motion.div
            key={displayName + String(Math.random())}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ type: 'spring', stiffness: 120, damping: 12 }}
            className="flex min-h-[120px] items-center justify-center rounded-3xl bg-primary/10 text-center"
          >
            <span className="font-display text-4xl text-primary drop-shadow-sm">{displayName}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <ToggleButton
          isOn={shuffleBeforeDraw}
          onToggle={onToggleShuffle}
          label="Embaralhar antes do sorteio"
          description="Oferece mais suspense!"
        />
        <ToggleButton
          isOn={autoRemoveWinner}
          onToggle={onToggleAutoRemove}
          label="Remover vencedor automaticamente"
          description="Move para a lista de sorteados"
        />
      </div>
    </section>
  )
}

function ToggleButton({ isOn, onToggle, label, description }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={isOn}
      onClick={onToggle}
      className={`flex w-full items-center justify-between rounded-2xl border px-5 py-3 text-left transition ${
        isOn ? 'border-primary bg-primary/15' : 'border-slate-200 bg-white'
      }`}
    >
      <div>
        <p className="font-semibold text-slate-800">{label}</p>
        <span className="text-xs text-slate-500">{description}</span>
      </div>
      <span
        aria-hidden
        className={`relative inline-flex h-6 w-11 items-center rounded-full ${
          isOn ? 'bg-primary/80' : 'bg-slate-300'
        }`}
      >
        <span
          className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition ${
            isOn ? 'translate-x-5' : 'translate-x-1'
          }`}
        />
      </span>
    </button>
  )
}

