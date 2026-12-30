export default function FindHomeLoading() {
  return (
    <div role="status" className="mx-auto max-w-content px-4 py-8 sm:px-6">
      <p className="mb-4 text-sm font-bold text-[#485051]">Loading Find Rented Home…</p>
      <div aria-hidden="true" className="h-56 rounded-3xl bg-[#EAF6F7] motion-safe:animate-pulse" />
    </div>
  );
}
