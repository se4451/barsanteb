// File: src/components/Header.tsx
"use client"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Logo } from "@/components/ui/logo"

function HamburgerButton({ isOpen, onClick }: { isOpen: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      aria-expanded={isOpen}
      aria-label={isOpen ? "بستن منو" : "باز کردن منو"}
      className="w-8 h-8 relative flex items-center justify-center"
    >
      {/* بالا */}
      <span
        className={`absolute left-0 top-[6px] w-6 h-[2px] bg-current rounded transition-transform duration-300 origin-center ${
          isOpen ? "translate-y-[5px] rotate-45" : ""
        }`}
      />
      {/* وسط (کوچکتر، سمت راست) */}
      <span
        className={`absolute left-2 top-[11px] h-[2px] bg-current rounded transition-all duration-200 ${
          isOpen ? "opacity-0 w-0" : "w-4"
        }`}
      />
      {/* پایین */}
      <span
        className={`absolute left-0 top-[16px] w-6 h-[2px] bg-current rounded transition-transform duration-300 origin-center ${
          isOpen ? "translate-y-[-5px] -rotate-45" : ""
        }`}
      />
    </button>
  )
}

export function Header() {
  const [isOpen, setIsOpen] = useState(false)

  const navItems = [
    { name: "پزشکان", href: "#" },
    { name: "محصولات", href: "#" },
    { name: "عطاری", href: "#" },
    { name: "هوش مصنوعی", href: "#" },
    { name: "تست سلامت", href: "#" },
    { name: "بلاگ", href: "#" },
  ]

  return (
    <>
      {/* Header (fixed) */}
      <header className="fixed top-0 left-0 right-0 bg-white border-b z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-15 lg:px-40">
          <div className="flex justify-between items-center h-16">
            {/* --- دسکتاپ --- */}
            <div className="hidden md:flex justify-between items-center w-full">
              <div className="flex items-center">
                <Logo className="h-12 w-auto" />
              </div>

              {/* ✅ تغییر: کاهش فاصله آیتم‌های منو به space-x-4 */}
              <nav className="flex items-center space-x-7 rtl:space-x-reverse">
                {navItems.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    className={`text-[14px] text-gray-700 hover:text-blue-600 font-medium transition-colors ${
                      // ✅ تغییر: کاهش فاصله اضافی کنار آیتم "بلاگ"
                      item.name === "بلاگ" ? "ml-6 rtl:ml-0 rtl:mr-6" : ""
                    }`}
                  >
                    {item.name}
                  </a>
                ))}
              </nav>

              <div className="flex items-center">
                <button 
                  className="text-white text-[16px] px-6 py-1.5 rounded-lg bg-[#085DA7] hover:bg-[#074C91] transition"
                >
                  ثبت نام/ورود
                </button>
              </div>
            </div>

            {/* --- موبایل --- */}
            <div className="md:hidden flex items-center justify-between w-full">
              {/* راست: گروه همبرگر + لوگو */}
              <div className="flex items-center gap-3">
                <HamburgerButton isOpen={isOpen} onClick={() => setIsOpen((s) => !s)} />
                <Logo className="h-12 w-auto" />
              </div>

              {/* چپ: دکمه ثبت نام */}
              <button 
                className="text-white font-bold text-[16px] px-6 sm:px-8 py-2 rounded-lg bg-[#085DA7] hover:bg-[#074C91] transition"
              >
                ثبت نام/ورود
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* منوی موبایل: کشویی نرم، زیر هدر با پوزیشن fixed */}
      <div
        className={`md:hidden fixed inset-x-0 top-16 z-40 overflow-hidden transition-[max-height,opacity] duration-300 ease-in-out ${
          isOpen ? "max-h-screen opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        {/* ✅ تغییر: کاهش فاصله عمودی آیتم‌های منوی موبایل به gap-2 */}
        <nav className="bg-white border-t border-gray-200 shadow-sm px-4 py-4">
          <div className="max-w-7xl mx-auto flex flex-col gap-2">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-[20px] font-semibold text-gray-700 hover:text-blue-600 py-3 px-4 rounded-lg hover:bg-gray-50 transition-colors w-full text-center border border-gray-200 shadow-md"
                onClick={() => setIsOpen(false)}
              >
                {item.name}
              </a>
            ))}
          </div>
        </nav>
      </div>

      {/* اسپیسر برای جلوگیری از پوشش هیرو توسط هدر فیکس */}
      <div className="h-16"></div>
    </>
  )
}