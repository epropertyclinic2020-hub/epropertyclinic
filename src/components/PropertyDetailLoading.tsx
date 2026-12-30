export default function PropertyDetailLoading() {
  return (
    <div role="status" className="mx-auto max-w-content px-4 py-6 sm:px-6 sm:py-8">
      <p className="mb-4 text-sm font-bold text-[#485051]">Loading property details…</p>
      <div aria-hidden="true" className="h-72 rounded-3xl bg-[#EAF6F7] motion-safe:animate-pulse sm:h-[420px]" />
    </div>
  );
}
