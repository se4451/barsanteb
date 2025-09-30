export function PromoBanner() {
  return (
    <section className="py-8 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-40 relative">
        <div className="relative w-full max-w-full rounded-2xl overflow-hidden">
          {/* تصویر به عنوان پس‌زمینه */}
          <img
            src="/organic-herbal-products-with-green-bottle-and-vege.jpg"
            alt="محصولات ارگانیک"
            className="w-full h-150 object-contain md:object-cover md:h-80 md:rotate-0 rotate-90 scale-200 md:scale-100 aspect-[1/3] md:aspect-auto rounded-2xl md:rounded-2xl"
          />


          <div className="absolute right-13 text-right 
                       bottom-6 md:bottom-auto 
                       md:top-1/2 md:transform md:-translate-y-1/2 
                       w-auto 
                       pb-0">
            <div
              className="text-4xl font-bold mb-2"
              style={{ color: "rgba(142, 29, 0, 1)" }}
            >
              %۵۰ درصد تخفیف
            </div>
            <div className="text-4xl font-semibold text-black">
              محصولات ارگانیک
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}