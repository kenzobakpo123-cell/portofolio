export default function Loading() {
  return (
    <div className="shell loading-state" aria-busy="true" aria-live="polite">
      <span className="loading-mark" aria-hidden="true" />
      <p>Menyiapkan catatan proyek…</p>
    </div>
  );
}
