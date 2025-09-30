import { Instagram, Linkedin, Youtube, Facebook, Twitter } from "lucide-react"
// 💡 لوگوی درخت
import { Logo } from "@/components/ui/logo" 

// 💡 آیکون‌های سفارشی
import SvgFooterEmailComponent from "@/components/ui/svg-footer-email" 
import SvgFooterLocationComponent from "@/components/ui/svg-footer-Location" 
import SvgFooterTelephoneComponent from "@/components/ui/svg-footer-Telephone" 

export function Footer() {
  const socialLinks = [
    { icon: Youtube, href: "#", bgColor: "bg-blue-500", color: "hover:text-red-500", name: "Youtube" },
    { icon: Linkedin, href: "#", bgColor: "bg-teal-600", color: "hover:text-blue-600", name: "LinkedIn" },
    { icon: Instagram, href: "#", bgColor: "bg-teal-600", color: "hover:text-pink-500", name: "Instagram" },
    { icon: Twitter, href: "#", bgColor: "bg-teal-600", color: "hover:text-gray-900", name: "Twitter" },
    { icon: Facebook, href: "#", bgColor: "bg-teal-600", color: "hover:text-blue-600", name: "Facebook" },
  ]

  const footerLinks = {
    "دسترسی سریع": ["پزشکان", "محصولات", "عطاری", "هوش مصنوعی", "تست سلامت"],
    "دسترسی بیشتر": ["بلاگ", "درباره ما", "قوانین و نکات"],
  }

  return (
    <footer
      className="pt-10 pb-6 relative overflow-hidden"
      style={{
        backgroundImage: `linear-gradient(to right, #EFEDFF,#EDFEF2)`,
      }}
    >
      {/* بک‌گراند شطرنجی */}
      <div
        className="absolute inset-0 z-0 opacity-60"
        style={{
          backgroundImage: `repeating-linear-gradient(0deg, #fff 0 1px, transparent 1px 50px),
                             repeating-linear-gradient(90deg, #fff 0 1px, transparent 1px 50px)`,
          backgroundSize: "50px 50px",
        }}
      />

      {/* محتوای اصلی */}
      <div className="max-w-7xl mx-auto px-4 sm:px-15 lg:px-40 relative z-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          
          {/* لوگو و توضیحات */}
          <div className="lg:col-span-1">
            <div className="flex items-center mb-4">
              <Logo className="w-16 h-9 text-green-600" />
            </div>

            <p className="text-gray-600 leading-relaxed mb-6 text-lg md:text-base">
              پلتفرم مورد اعتماد شما برای طب سنتی. شما را با پزشکان متخصص، محصولات گیاهی ممتاز و راهکارهای سلامت
              شخصی‌سازی‌شده مرتبط می‌کند.
            </p>

            {/* اطلاعات تماس */}
            <div className="space-y-2 text-sm text-gray-600">
              <div className="flex items-center gap-2 overflow-visible">
                <SvgFooterEmailComponent className="w-5 h-5 text-gray-700" />
                <span>contact@Bersanteb.com</span>
              </div>

              <div className="flex items-center gap-2">
                <SvgFooterLocationComponent className="w-5 h-5 text-gray-700" />
                <span>تهران، دانشگاه امام صادق (ع)</span>
              </div>

              <div className="flex items-center gap-2">
                <SvgFooterTelephoneComponent className="w-5 h-5 text-gray-700" />
                <span>09876543321</span>
              </div>
            </div>
          </div>

          {/* لینک‌ها */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="font-semibold text-green-700 mb-5 mr-5 mt-5 text-xl">{title}</h3>
              <ul className="space-y-5">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-gray-600 hover:text-blue-600 transition-colors mr-8 text-xl"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* شبکه‌های اجتماعی */}
          <div>
            <h3 className="font-semibold text-green-700 mt-5">شبکه های اجتماعی</h3>
            <div className="grid grid-cols-3 gap-3 w-fit me-auto md:w-full">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  className={`w-10 h-10 ${social.bgColor} text-white rounded-lg flex items-center justify-center ${social.color} transition-colors mt-5`}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
