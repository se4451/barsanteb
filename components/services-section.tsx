import React from "react";

// فرض: هر فایل آیکون یک default export دارد
import UsersIcon from "@/components/ui/UsersIcon";
import StoreIcon from "@/components/ui/StoreIcon";
import CoffeeIcon from "@/components/ui/CoffeeIcon";
import SparklesIcon from "@/components/ui/SparklesIcon";
import HeartIcon from "@/components/ui/HeartIcon";

type IconComponent = React.ComponentType<
  React.SVGProps<SVGSVGElement> & { className?: string }
>;

export function ServicesSection(): JSX.Element {
  // 🌈 آرایه رنگ‌های مختلف برای هر کارت
  const gradients = [
    ["rgba(134,255,153,1)", "rgba(136,195,247,1)", "rgba(233,176,234,1)", "rgba(224,171,238,1)"],
    ["rgba(134,255,153,1)", "rgba(136,195,247,1)", "rgba(233,176,234,1)", "rgba(224,171,238,1)"],
    ["rgba(134,255,153,1)", "rgba(136,195,247,1)", "rgba(233,176,234,1)", "rgba(224,171,238,1)"],
    ["rgba(134,255,153,1)", "rgba(136,195,247,1)", "rgba(233,176,234,1)", "rgba(224,171,238,1)"],
    ["rgba(134,255,153,1)", "rgba(136,195,247,1)", "rgba(233,176,234,1)", "rgba(224,171,238,1)"],
  ];

  const services: { icon: IconComponent; title: string }[] = [
    { icon: UsersIcon, title: "پزشکان" },
    { icon: StoreIcon, title: "فروشگاه" },
    { icon: CoffeeIcon, title: "عطاری" },
    { icon: SparklesIcon, title: "هوش مصنوعی" },
    { icon: HeartIcon, title: "تست سلامت" },
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-15 lg:px-40">
        {/* عنوان */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">خدمات جامع ما</h2>
          <p className="text-lg text-gray-600">
            هر آنچه برای سلامت و تندرستی طبیعی نیاز دارید در یک پلتفرم یکپارچه
          </p>
        </div>

        {/* کارت‌ها */}
        <div className="flex flex-wrap justify-center items-center gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            const gradientColors = gradients[index];
            const gradientStyle = {
              background: `linear-gradient(135deg, ${gradientColors.join(", ")})`,
            };

            return (
              <div
                key={service.title}
                className="text-center group cursor-pointer w-32 sm:w-30"
              >
                <div
                  style={gradientStyle}
                  className="w-20 h-20 mx-auto mb-4 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300"
                >
                  <Icon className="w-12 h-12 text-white" aria-hidden />
                </div>
                <h3 className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                  {service.title}
                </h3>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
