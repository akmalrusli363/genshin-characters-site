export default function NamecardListPlaceholder() {
  return (
    <div className="pb-8 animate-pulse" role="status" aria-label="Loading namecard data">
      <div className="h-10 bg-gray-700 rounded-md w-64 max-w-[80%] mx-auto m-4 mt-6 mb-6"></div>

      {/* Search bar placeholder */}
      <div className="m-4">
        <div className="h-10 bg-gray-700/70 border border-white/20 rounded"></div>
      </div>

      {/* Category chips placeholder */}
      <div className="flex flex-row flex-wrap gap-2 items-center justify-center mx-4">
        {[...Array(8)].map((_, index) => (
          <div key={index} className="h-7 w-24 bg-gray-700 rounded-[64px]"></div>
        ))}
      </div>

      {/* Namecard grid placeholder */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-2 m-4">
        {[...Array(8)].map((_, index) => (
          <div key={index} className="flex items-center gap-4 m-1 px-4 py-2 rounded-[64px] border border-white/20 bg-black/40">
            <div className="w-24 h-16 bg-gray-700 rounded-md shrink-0"></div>
            <div className="flex flex-col w-full gap-2">
              <div className="h-6 bg-gray-700 rounded-md w-1/2"></div>
              <div className="h-4 bg-gray-700 rounded-md w-5/6"></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
