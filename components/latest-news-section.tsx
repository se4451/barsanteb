import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Clock, User } from "lucide-react"

export function LatestNewsSection() {
  const newsItems = [
    {
      id: 1,
      title: "10 گیاه ضروری که هر خانه‌ای باید داشته باشد",
      excerpt: "گیاهان ضروری برای مشکلات رایج سلامتی و نحوه استفاده مؤثر از آنها را کشف کنید.",
      image: "/green-ferns-and-medicinal-plants.jpg",
      author: "دکتر سارا احمدی",
      timeAgo: "2 ساعت پیش",
      category: "گیاهان",
      categoryColor: "bg-green-500",
    },
    {
      id: 2,
      title: "10 گیاه ضروری که هر خانه‌ای باید داشته باشد",
      excerpt: "گیاهان ضروری برای مشکلات رایج سلامتی و نحوه استفاده مؤثر از آنها را کشف کنید.",
      image: "/green-ferns-and-medicinal-plants.jpg",
      author: "دکتر سارا احمدی",
      timeAgo: "2 ساعت پیش",
      category: "گیاهان",
      categoryColor: "bg-green-500",
    },
    {
      id: 3,
      title: "10 گیاه ضروری که هر خانه‌ای باید داشته باشد",
      excerpt: "گیاهان ضروری برای مشکلات رایج سلامتی و نحوه استفاده مؤثر از آنها را کشف کنید.",
      image: "/green-ferns-and-medicinal-plants.jpg",
      author: "دکتر سارا احمدی",
      timeAgo: "2 ساعت پیش",
      category: "گیاهان",
      categoryColor: "bg-green-500",
    },
  ]

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-15 lg:px-40">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">آخرین اخبار از وبلاگ ما</h2>
          <p className="text-lg text-gray-600">بینش های تخصصی و نکات بهداشتی از متخصصان طب سنتی</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {newsItems.map((item) => (
            <Card 
              key={item.id} 
              className="bg-white p-0 hover:shadow-lg transition-shadow duration-300 cursor-pointer overflow-hidden"
            >
              <CardContent className="p-0">
                <div className="relative">
                  <img
                    src={item.image || "/placeholder.svg"}
                    alt={item.title}
                    className="w-full h-48 object-cover rounded-t-lg"
                  />
                </div>
                <div className="p-2"> 
                   <span
                      className="inline-block text-white px-3 py-1 text-xs rounded-full mb-3"
                      style={{ backgroundColor: "rgba(0, 110, 47, 1)" }}
                   >
                    گیاهان
                   </span>

                  <h3 className="font-bold text-lg text-gray-900 mb-3 leading-tight">{item.title}</h3>
                  <p className="text-gray-600 text-sm mb-4 leading-relaxed">{item.excerpt}</p>
                  <div className="flex items-center justify-between text-xs text-gray-500">
                    <div className="flex items-center gap-2">
                      <User className="w-4 h-4" />
                      {item.author}
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {item.timeAgo}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button className="bg-gray-200 hover:bg-gray-300 text-blue-600 border border-blue-600 px-8 py-3 rounded-lg">بیشتر</Button>
        </div>
      </div>
    </section>
  )
}
