"use client"

import { Logo } from "@/components/ui/logo"
import { LogoMoon } from "@/components/ui/logo-moon"

export function HeroSection() {
  
  // --- ۱. تعریف StarIcon در داخل HeroSection (برای رفع ارور className) ---
  const StarIcon = ({ className }: { className?: string }) => (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M12 0L13.3576 10.6424L24 12L13.3576 13.3576L12 24L10.6424 13.3576L0 12L10.6424 10.6424L12 0Z"
        fill="currentColor"
      />
    </svg>
  );

  // --- ۲. تعریف StarsBackground با منطق ریسپانسیو جدید (در داخل HeroSection) ---
  const StarsBackground = () => (
    <div className="absolute inset-0 overflow-hidden">
      
      {/* 🌟 ستاره ۱ (بزرگ) */}
      {/* موبایل: بالا چپ | دسکتاپ: چپ (کنار لوگو) */}
      <div className="absolute top-10 left-10 lg:top-20 lg:left-20 text-white text-4xl">
        <StarIcon className="w-10 h-10" /> 
      </div>
      
      {/* 🌟 ستاره ۲ (کوچک) */}
      {/* موبایل: بالا راست | دسکتاپ: چپ (کنار لوگو) */}
      <div className="absolute top-20 right-10 lg:top-32 lg:left-40 text-white text-3xl">
        <StarIcon className="w-8 h-8" />
      </div>
      
      {/* 🌟 ستاره ۳ (فقط در دسکتاپ نمایش داده می‌شود - چپ) */}
      <div className="hidden lg:block absolute bottom-20 left-32 text-white text-4xl">
        <StarIcon className="w-10 h-10" />
      </div>
      
      {/* 🌟 ستاره ۴ (بزرگ) */}
      {/* موبایل: پایین چپ (زیر لوگو) | دسکتاپ: راست (کنار متن) */}
      <div className="absolute bottom-10 left-10 lg:top-40 lg:right-20 text-white text-4xl">
        <StarIcon className="w-10 h-10" />
      </div>
      
      {/* 🌟 ستاره ۵ (کوچک) */}
      {/* موبایل: پایین راست (زیر لوگو) | دسکتاپ: راست (کنار متن) */}
      <div className="absolute bottom-10 right-10 lg:bottom-1/4 lg:right-40 text-white text-3xl">
        <StarIcon className="w-8 h-8" />
      </div>
      
    </div>
  );
  
  // --- ۳. رندر HeroSection ---
  return (
    <section className="hero-gradient relative overflow-hidden z-10">
      {/* --- Stars Background اضافه شد --- */}
      <StarsBackground />

      {/* --- Main Content --- */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-40 py-10 relative z-20 h-auto max-h-[1150px] lg:h-[500px]">
        <div className="grid lg:grid-cols-[5fr_2fr] gap-6 items-start">
          
          {/* Text Content */}
          <div className="text-right">
            <h1 className="text-[40px] sm:text-[40px] lg:text-[42px] font-bold text-white mb-6 leading-tight select-text"> 
              <span className="text-green-300">برسان طب</span> اعتماد شما
              <br />
              برای طب سنتی
            </h1>

            <p className="text-2xl sm:text-3xl lg:text-base text-white/90 mb-8 leading-relaxed select-text">
              پلتفرمی همه‌کاره که پزشکان متخصص، داروهای گیاهی، ابزارهای سلامت مبتنی بر هوش مصنوعی و راه‌حل‌های طبیعی را
              برای سفر سلامتی شما ترکیب می‌کند.
            </p>

            <div className="flex justify-start gap-6 mb-8 relative z-30">
              <div className="group cursor-pointer bg-white hover:bg-gray-200 px-6 py-3 rounded-2xl group-hover:scale-110 transition-all duration-300 shadow-lg">
                <h3 className="font-semibold text-black group-hover:text-gray-800 transition-colors">
                  پزشکان
                </h3>
              </div>
              
              <div className="group cursor-pointer px-6 py-3 rounded-2xl group-hover:scale-110 transition-all duration-300">
                <h3 className="font-semibold text-white group-hover:text-gray-200 transition-colors">
                  تست مزاج
                </h3>
              </div>
            </div>

            {/* Statistics */}
            <div className="relative grid grid-cols-1 gap-6 text-center sm:text-center lg:text-right lg:grid-cols-3 lg:gap-8 w-full lg:w-auto">
              {/* Statistics Items */}
            <div className="relative z-10">
            <div className="text-3xl sm:text-4xl lg:text-3xl font-bold text-white mb-2 select-text">+۵۰۰</div>
    
              {/* ✅ اصلاح: اضافه کردن whitespace-nowrap برای جلوگیری از شکستن خط */}
             <div className="text-lg sm:text-xl lg:text-base text-white/80 select-text whitespace-nowrap">پزشکان متخصص</div>
              </div>
              <div className="relative z-10">
                <div className="text-3xl sm:text-4xl lg:text-3xl font-bold text-white mb-2 select-text">+۱۰K</div>
                <div className="text-lg sm:text-xl lg:text-base text-white/80 select-text">مشتریان راضی</div>
              </div>
              <div className="relative z-10">
                  <div className="text-3xl sm:text-4xl lg:text-3xl font-bold text-white mb-2 select-text">+۵۰۰</div>
    
                  {/* ✅ اصلاح: اضافه کردن whitespace-nowrap برای جلوگیری از شکستن خط */}
                <div className="text-lg sm:text-xl lg:text-base text-white/80 select-text whitespace-nowrap">محصولات طبیعی</div>
              </div>
            </div>
          </div>

          {/* Logo Illustration */}
          <div className="relative flex justify-center mt-12 lg:mt-20">
            <div className="absolute w-32 h-32 sm:w-48 sm:h-48 lg:w-[140px] lg:h-[292px] 
              top-1/2 left-1/2 -translate-x-1/2 -translate-y-[100%] lg:-translate-y-[55%] z-0">
              <LogoMoon />
            </div>
            <div className="relative w-80 h-80 sm:w-96 sm:h-96 lg:w-80 lg:h-80 z-10">
              <Logo />
            </div>
          </div>

        </div>
      </div>

      <style jsx>{`
        .hero-gradient {
          background: linear-gradient(to bottom, rgba(8, 93, 167, 1), rgba(0, 128, 128, 0.16));
        }
        
        @media (min-width: 1024px) {
          .hero-gradient {
            background: linear-gradient(to left, rgba(8, 93, 167, 1), rgba(0, 128, 128, 0.16));
          }
        }
      `}</style>
    </section>
  )
}