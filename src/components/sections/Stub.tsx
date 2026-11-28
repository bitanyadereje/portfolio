// Temporary marker for sections not built yet. Removed as each real section lands.
export default function Stub({ id, label }: { id: string; label: string }) {
  return (
    <section id={id} aria-label={label} className="border-t border-rule py-24">
      <div className="page-width">
        <p className="label">{label}: coming in the next step</p>
      </div>
    </section>
  )
}
