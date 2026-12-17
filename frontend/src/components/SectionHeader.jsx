const SectionHeader = ({ index, kicker, title, accent, copy }) => (
  <div className="mb-12 max-w-3xl md:mb-14">
    <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-violet-600 dark:text-violet-300">
      {index ? `${index} — ${kicker}` : kicker}
    </p>
    <h2 className="mt-3 font-heading text-4xl leading-[1.05] md:text-6xl">
      {title}{' '}
      {accent ? <em className="text-gradient not-italic md:italic">{accent}</em> : null}
    </h2>
    {copy ? (
      <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--muted)] md:text-lg">
        {copy}
      </p>
    ) : null}
  </div>
)

export default SectionHeader
