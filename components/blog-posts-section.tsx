"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Heart, MessageCircle, Share2, Clock, User, X } from "lucide-react"


type Comment = {
  id: number
  text: string
  author: string
}


type BlogPost = {
  id: number
  title: string
  content: string
  image: string | null
  timeAgo: string
  category: string
  likes: number
  commentsData: Comment[] 
  categoryColor: string
  liked: boolean 
}

export function BlogPostsSection() {
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>([
    {
      id: 1,
      title: "دکتر سارا احمدی",
      content:
        "نکته‌ای در مورد روتین صبحگاهی: روز خود را با آب گرم و عسل شروع کنید. این روش باستانی به افزایش متابولیسم و سلامت گوارش کمک می‌کند.",
      image: "/traditional-persian-herbal-medicine-shop-with-neon.jpg",
      timeAgo: "2 ساعت پیش",
      category: "پزشک طب سنتی",
      likes: 12,
      commentsData: [
        { id: 1, author: "کاربر مهمان", text: "ممنون از نکته خوبتون!" },
      ],
      categoryColor: "bg-[rgba(0,110,47,1)]",
      liked: false,
    },
    {
      id: 2,
      title: "دکتر سارا احمدی",
      content:
        "نکته‌ای در مورد روغن صبحانه‌ای: روز خود را با آب گرم و عسل شروع کنید. این روش باستانی به افزایش متابولیسم و سلامت گوارش کمک می‌کند.",
      image: null,
      timeAgo: "4 ساعت پیش",
      category: "پزشک طب سنتی",
      likes: 15,
      commentsData: [],
      categoryColor: "bg-[rgba(0,110,47,1)]",
      liked: true,
    },
  ])


  const [activeCommentSection, setActiveCommentSection] = useState<number | null>(
    null
  )

  const [newComment, setNewComment] = useState("")


  const handleLike = (id: number) => {
    setBlogPosts((prev) =>
      prev.map((post) => {
        if (post.id === id) {
          return {
            ...post,
            likes: post.liked ? post.likes - 1 : post.likes + 1,
            liked: !post.liked,
          }
        }
        return post
      })
    )
  }

  // تابع برای باز و بسته کردن بخش کامنت
  const toggleCommentSection = (id: number) => {
    if (activeCommentSection === id) {
      setActiveCommentSection(null) // اگر باز بود، ببند
    } else {
      setActiveCommentSection(id) // در غیر این صورت، باز کن
    }
  }

  // تابع برای ثبت کامنت جدید
  const handleAddComment = (id: number) => {
    if (newComment.trim() === "") return // اگر کامنت خالی بود، ثبت نکن

    const newCommentObject: Comment = {
      id: Date.now(), // یک آیدی یونیک برای کامنت
      text: newComment,
      author: "شما", // نام نویسنده کامنت
    }

    setBlogPosts((prev) => {
      return prev.map((post) => {
        if (post.id === id) {
          return {
            ...post,
            commentsData: [...post.commentsData, newCommentObject],
          }
        }
        return post
      })
    })
    setNewComment("") // اینپوت را خالی کن
  }

  // تابع جدید برای اشتراک‌گذاری پست
  const handleShare = async (post: BlogPost) => {
    const shareData: ShareData = {
      title: post.title,
      text: post.content,
      url: `${window.location.origin}/post/${post.id}`, // فرض بر این است که URL پست بر اساس ID ساخته می‌شود
    };

    // اگر تصویر وجود داشته باشد، آن را به عنوان فایل اضافه می‌کنیم (اختیاری)
    if (post.image) {
      try {
        const response = await fetch(post.image);
        const blob = await response.blob();
        const file = new File([blob], 'post-image.jpg', { type: blob.type });
        shareData.files = [file];
      } catch (err) {
        console.error('Error fetching image for share:', err);
      }
    }

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (err) {
        console.error('Error sharing:', err);
      }
    } else {
      // فال‌بک: کپی URL به کلیپ‌بورد
      await navigator.clipboard.writeText(shareData.url || '');
      alert('لینک پست به کلیپ‌بورد کپی شد!');
    }
  };

  const featuredCards = [
    {
      title: "هر زمانی که مشاوره نیاز داشتی!",
      subtitle: "دسترسی",
      image: "/smiling-doctor-with-stethoscope-holding-medical-cr.jpg",
      bgColor: "bg-blue-600",
    },
    {
      title: "بهترین مشاوران ایران",
      image: "/professional-medical-consultant-in-white-coat.jpg",
      bgColor: "bg-gray-100",
    },
    {
      title: "کیفیت خدمات حرف اول ماست!",
      image: "/medical-professional-hands-with-gloves.jpg",
      bgColor: "bg-gray-200",
    },
  ]

  return (
    <section className="py-6">
      {/* Blog Posts Section */}
      <div className="w-full bg-[rgba(8,93,167,1)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-15 lg:px-30">
          <div className="rounded-2xl p-8 mb-16 relative overflow-visible">
            {/* Decorative plus signs */}
<div className="absolute top-8 left-40 text-white text-2xl">
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 0L13.3576 10.6424L24 12L13.3576 13.3576L12 24L10.6424 13.3576L0 12L10.6424 10.6424L12 0Z" fill="white"/>
  </svg>
</div>
<div className="absolute top-25 right-40 text-white text-2xl">
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 0L13.3576 10.6424L24 12L13.3576 13.3576L12 24L10.6424 13.3576L0 12L10.6424 10.6424L12 0Z" fill="white"/>
  </svg>
</div>
            {/* دایره بالا سمت راست */}
            <div className="absolute top-[-40px] right-4 sm:right-8 w-25 h-25 rounded-full bg-[rgba(8,93,167,1)]"></div>
            {/* دایره‌های پایین سمت چپ */}
<div className="absolute bottom-[-45px] left-16 sm:left-20 w-25 h-25 rounded-full bg-[rgba(249,249,255,1)]"></div>
            <div className="absolute bottom-[-20px] left-[-8px] sm:left-0 w-10 h-10 rounded-full bg-[rgba(249,249,255,1)]"></div>

            <div className="text-center mb-10">
              <h2 className="text-3xl font-bold text-white mb-4">
                پست های برسان
              </h2>
              <p className="text-white/90">
                آخرین نکات و به‌روزرسانی‌ها از جامعه متخصصان ما
              </p>
            </div>

            <div className="space-y-6">
              {blogPosts.map((post) => (
                <Card key={post.id} className="bg-white">
                  <CardContent className="p-4 sm:p-3">
                    <div className="flex flex-col gap-4 text-right sm:flex-row sm:items-start sm:text-right">
                      <div className="w-12 h-12 bg-purple-200 rounded-full flex items-center justify-center mx-auto sm:mx-0 sm:order-none order-first">
                        <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect width="64" height="64" rx="32" fill="#D4E3FF"/>
<g filter="url(#filter0_i_47_7281)">
<g clip-path="url(#clip0_47_7281)">
<rect width="64" height="64" rx="32" fill="#D4E3FF"/>
<g filter="url(#filter1_di_47_7281)">
<ellipse cx="32" cy="60.8" rx="25.6" ry="19.2" fill="url(#paint0_radial_47_7281)" shape-rendering="crispEdges"/>
<path d="M31.9996 42.1C38.9712 42.1 45.2642 44.2198 49.8024 47.6234C54.3402 51.0269 57.1002 55.691 57.1002 60.8002C57.1001 65.9092 54.34 70.5725 49.8024 73.976C45.2642 77.3795 38.9712 79.5004 31.9996 79.5004C25.0283 79.5003 18.7359 77.3795 14.1979 73.976C9.66017 70.5725 6.90009 65.9092 6.90002 60.8002C6.90002 55.6909 9.65995 51.0269 14.1979 47.6234C18.7359 44.2199 25.0283 42.1001 31.9996 42.1Z" stroke="url(#paint1_radial_47_7281)" shape-rendering="crispEdges"/>
</g>
<g filter="url(#filter2_di_47_7281)">
<circle cx="32" cy="25.6" r="12.8" fill="url(#paint2_radial_47_7281)" shape-rendering="crispEdges"/>
<circle cx="32" cy="25.6" r="12.3" stroke="url(#paint3_radial_47_7281)" shape-rendering="crispEdges"/>
</g>
</g>
</g>
<defs>
<filter id="filter0_i_47_7281" x="0" y="-8" width="64" height="72" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
<feFlood flood-opacity="0" result="BackgroundImageFix"/>
<feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dy="-8"/>
<feGaussianBlur stdDeviation="8"/>
<feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1"/>
<feColorMatrix type="matrix" values="0 0 0 0 0.1728 0 0 0 0 0.740694 0 0 0 0 0.9472 0 0 0 0.24 0"/>
<feBlend mode="normal" in2="shape" result="effect1_innerShadow_47_7281"/>
</filter>
<filter id="filter1_di_47_7281" x="2.40002" y="33.6" width="59.2" height="54.4" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
<feFlood flood-opacity="0" result="BackgroundImageFix"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dy="4"/>
<feGaussianBlur stdDeviation="2"/>
<feComposite in2="hardAlpha" operator="out"/>
<feColorMatrix type="matrix" values="0 0 0 0 0.1728 0 0 0 0 0.740694 0 0 0 0 0.9472 0 0 0 0.24 0"/>
<feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_47_7281"/>
<feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_47_7281" result="shape"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dy="-8"/>
<feGaussianBlur stdDeviation="4"/>
<feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1"/>
<feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 1 0"/>
<feBlend mode="normal" in2="shape" result="effect2_innerShadow_47_7281"/>
</filter>
<filter id="filter2_di_47_7281" x="15.2" y="4.80005" width="33.6" height="41.6" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
<feFlood flood-opacity="0" result="BackgroundImageFix"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dy="4"/>
<feGaussianBlur stdDeviation="2"/>
<feComposite in2="hardAlpha" operator="out"/>
<feColorMatrix type="matrix" values="0 0 0 0 0.1728 0 0 0 0 0.740694 0 0 0 0 0.9472 0 0 0 0.24 0"/>
<feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_47_7281"/>
<feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_47_7281" result="shape"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dy="-8"/>
<feGaussianBlur stdDeviation="4"/>
<feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1"/>
<feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 1 0"/>
<feBlend mode="normal" in2="shape" result="effect2_innerShadow_47_7281"/>
</filter>
<radialGradient id="paint0_radial_47_7281" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(32 41.6) rotate(90) scale(38.4 51.2)">
<stop stop-color="white"/>
<stop offset="1" stop-color="white" stop-opacity="0"/>
</radialGradient>
<radialGradient id="paint1_radial_47_7281" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(32 41.6) rotate(90) scale(38.4 51.2)">
<stop stop-color="white"/>
<stop offset="1" stop-color="white" stop-opacity="0"/>
</radialGradient>
<radialGradient id="paint2_radial_47_7281" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(32 12.8) rotate(90) scale(25.6)">
<stop stop-color="white"/>
<stop offset="1" stop-color="white" stop-opacity="0"/>
</radialGradient>
<radialGradient id="paint3_radial_47_7281" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(32 12.8) rotate(90) scale(25.6)">
<stop stop-color="white"/>
<stop offset="1" stop-color="white" stop-opacity="0"/>
</radialGradient>
<clipPath id="clip0_47_7281">
<rect width="64" height="64" rx="32" fill="white"/>
</clipPath>
</defs>
</svg>
                      </div>
                      <div className="flex-1">
                        <div className="flex flex-col sm:flex-row sm:items-center gap-2 mb-2 sm:mb-2">
                          <h3 className="font-semibold text-gray-900 order-1 sm:order-none">
                            {post.title}
                          </h3>
                          <span
                            className={`px-0 sm:px-2 py-1 text-xs text-white rounded-full ${post.categoryColor} order-2 sm:order-none inline-block w-fit`}
                          >
                            {post.category}
                          </span>
                          <div className="flex items-center gap-1 text-sm text-gray-500 order-3 sm:order-none">
                            <Clock className="w-4 h-4" />
                            {post.timeAgo}
                          </div>
                        </div>
                        <p className="text-gray-700 mb-4 leading-relaxed">
                          {post.content}
                        </p>
                        {post.image && (
                          <img
                            src={post.image || "/placeholder.svg"}
                            alt="پست بلاگ"
                            className="w-full max-w-md rounded-lg mb-4 mx-auto sm:mx-0 max-h-48"
                          />
                        )}
                        <div className="flex items-center justify-center sm:justify-between text-sm text-gray-500">
                          <div className="flex items-center gap-4">
                            <button
                              onClick={() => handleShare(post)}
                              className="flex items-center gap-1 hover:text-green-500 transition-colors"
                            >
                              <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-6 h-6">
<g clip-path="url(#clip0_47_7269)">
<path d="M25 10.5C25 12.1569 23.6569 13.5 22 13.5C20.3431 13.5 19 12.1569 19 10.5C19 8.84315 20.3431 7.5 22 7.5C23.6569 7.5 25 8.84315 25 10.5Z" fill="#C4C7C8"/>
<path d="M13 16C13 17.6569 11.6569 19 10 19C8.34315 19 7 17.6569 7 16C7 14.3431 8.34315 13 10 13C11.6569 13 13 14.3431 13 16Z" fill="#C4C7C8"/>
<path d="M25 21.5C25 23.1569 23.6569 24.5 22 24.5C20.3431 24.5 19 23.1569 19 21.5C19 19.8431 20.3431 18.5 22 18.5C23.6569 18.5 25 19.8431 25 21.5Z" fill="#C4C7C8"/>
<path d="M25 10.5C25 12.1569 23.6569 13.5 22 13.5C20.3431 13.5 19 12.1569 19 10.5C19 8.84315 20.3431 7.5 22 7.5C23.6569 7.5 25 8.84315 25 10.5Z" stroke="#444749" stroke-width="1.5"/>
<path d="M13 16C13 17.6569 11.6569 19 10 19C8.34315 19 7 17.6569 7 16C7 14.3431 8.34315 13 10 13C11.6569 13 13 14.3431 13 16Z" stroke="#444749" stroke-width="1.5"/>
<path d="M25 21.5C25 23.1569 23.6569 24.5 22 24.5C20.3431 24.5 19 23.1569 19 21.5C19 19.8431 20.3431 18.5 22 18.5C23.6569 18.5 25 19.8431 25 21.5Z" stroke="#444749" stroke-width="1.5"/>
<path d="M12.7285 14.7495L19.2285 11.75M12.7285 17.25L19.2285 20.2495" stroke="#444749" stroke-width="1.5"/>
</g>
<defs>
<clipPath id="clip0_47_7269">
<rect width="32" height="32" rx="8" fill="white"/>
</clipPath>
</defs>
</svg>
                              اشتراک گذاری
                            </button>
                            <button
                              onClick={() => toggleCommentSection(post.id)}
                              className="flex items-center gap-1 hover:text-blue-500 transition-colors"
                            >
                              <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-6 h-6">
<path d="M18 6.5H14C10.2288 6.5 8.34315 6.5 7.17157 7.67157C6 8.84315 6 10.7288 6 14.5V15C6 18.7712 6 20.6569 7.17157 21.8284C7.82475 22.4816 8.7987 22.8721 10.0988 23C9.86573 23.9342 9.7338 24.9317 10.3157 25.3651C10.806 25.7218 11.5873 25.3408 13.1499 24.5789C14.2465 24.0441 15.3562 23.4309 16.5546 23.155C16.9931 23.0551 17.4395 23.0125 18 23C21.7712 23 23.6569 23 24.8284 21.8284C26 20.6569 26 18.7712 26 15V14.5C26 10.7288 26 8.84315 24.8284 7.67157C23.6569 6.5 21.7712 6.5 18 6.5Z" fill="#C4C7C8"/>
<path d="M10.0988 23C8.7987 22.8721 7.82475 22.4816 7.17157 21.8284C6 20.6569 6 18.7712 6 15V14.5C6 10.7288 6 8.84315 7.17157 7.67157C8.34315 6.5 10.2288 6.5 14 6.5H18C21.7712 6.5 23.6569 6.5 24.8284 7.67157C26 8.84315 26 10.7288 26 14.5V15C26 18.7712 26 20.6569 24.8284 21.8284C23.6569 23 21.7712 23 18 23C17.4395 23.0125 16.9931 23.0551 16.5546 23.155C15.3562 23.4309 14.2465 24.0441 13.1499 24.5789C11.5873 25.3408 10.806 25.7218 10.3157 25.3651C9.37769 24.6665 10.2945 22.5019 10.5 21.5" stroke="#444749" stroke-width="1.5" stroke-linecap="round"/>
<path d="M12 17.5H20M12 12.5H16" stroke="#444749" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
                              {post.commentsData.length}
                            </button>
                            <button
                              onClick={() => handleLike(post.id)}
                              className={`flex items-center gap-1 hover:text-red-500 transition-colors ${
                                post.liked ? "text-red-500" : ""
                              }`}
                            >
                              <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className={`w-6 h-6 ${post.liked ? "fill-current" : ""}`}>
<path d="M23.4626 7.99415C20.7809 6.34923 18.4404 7.01211 17.0344 8.06801C16.4578 8.50096 16.1696 8.71743 16 8.71743C15.8304 8.71743 15.5422 8.50096 14.9656 8.06801C13.5596 7.01211 11.2191 6.34923 8.53744 7.99415C5.01807 10.1529 4.22172 17.2749 12.3395 23.2834C13.8857 24.4278 14.6588 25 16 25C17.3412 25 18.1143 24.4278 19.6605 23.2834C27.7783 17.2749 26.9819 10.1529 23.4626 7.99415Z" fill="#C4C7C8"/>
<path d="M23.4626 7.99415C20.7809 6.34923 18.4404 7.01211 17.0344 8.06801C16.4578 8.50096 16.1696 8.71743 16 8.71743C15.8304 8.71743 15.5422 8.50096 14.9656 8.06801C13.5596 7.01211 11.2191 6.34923 8.53744 7.99415C5.01807 10.1529 4.22172 17.2749 12.3395 23.2834C13.8857 24.4278 14.6588 25 16 25C17.3412 25 18.1143 24.4278 19.6605 23.2834C27.7783 17.2749 26.9819 10.1529 23.4626 7.99415Z" stroke="#444749" stroke-width="1.5" stroke-linecap="round"/>
</svg>
                              {post.likes}
                            </button>
                          </div>
                        </div>

                        {/* --- بخش کامنت‌ها --- */}
                        {activeCommentSection === post.id && (
                          <div className="mt-4 pt-4 border-t border-gray-200">
                            <div className="flex justify-between items-center mb-4">
                              <h4 className="font-semibold text-gray-800">
                                کامنت‌ها
                              </h4>
                              <button
                                onClick={() => setActiveCommentSection(null)}
                                className="text-gray-500 hover:text-gray-800"
                              >
                                <X className="w-5 h-5" />
                              </button>
                            </div>

                            {/* لیست کامنت‌های قبلی */}
                            <div className="space-y-3 mb-4 max-h-40 overflow-y-auto pr-2">
                              {post.commentsData.length > 0 ? (
                                post.commentsData.map((comment) => (
                                  <div
                                    key={comment.id}
                                    className="text-sm bg-gray-50 p-2 rounded-lg"
                                  >
                                    <p className="font-semibold text-gray-800">
                                      {comment.author}
                                    </p>
                                    <p className="text-gray-600">
                                      {comment.text}
                                    </p>
                                  </div>
                                ))
                              ) : (
                                <p className="text-sm text-gray-500">
                                  هنوز کامنتی ثبت نشده است.
                                </p>
                              )}
                            </div>

                            {/* فرم ارسال کامنت جدید */}
                            <div className="flex gap-2">
                              <input
                                type="text"
                                value={newComment}
                                onChange={(e) => setNewComment(e.target.value)}
                                placeholder="کامنت خود را بنویسید..."
                                className="flex-grow border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                              />
                              <Button
                                onClick={() => handleAddComment(post.id)}
                                size="sm"
                              >
                                ارسال
                              </Button>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="text-center mt-8">
              <Button
                variant="outline"
                className="border-white bg-white text-blue-600 hover:bg-blue-600 hover:text-white"
              >
                بیشتر
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Featured Cards Section (بیرون از آبی) */}
<div className="max-w-7xl mx-auto px-4 sm:px-15 lg:px-40 mt-16">
    <div className="grid md:grid-cols-5 gap-6 mb-16">

        <div className="space-y-6 md:col-span-3 order-2 md:order-none">

            {/* کارت اول: بهترین مشاوران ایران */}
            <div className="overflow-hidden rounded-2xl">
                <div className="relative h-36">
                    <img
                        src="/professional-medical-consultant.jpg"
                        alt="مشاور پزشکی"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute bottom-0 left-0 w-full h-1/2 overflow-hidden">
                        <img
                            src="/professional-medical-consultant.jpg"
                            alt=""
                            className="absolute bottom-0 left-0 w-full h-[80%] object-cover filter blur-sm"
                        />
                    </div>
                    <div className="absolute bottom-0 left-0 p-4 text-gray-900 w-full text-right">
                        <h3 className="text-3xl md:text-2xl lg:text-2xl font-extrabold text-black">
                            بهترین مشاوران ایران
                        </h3>
                    </div>
                </div>
            </div>

            {/* کارت دوم: کیفیت خدمات */}
            <div className="overflow-hidden rounded-2xl">
                <div className="relative h-36">
                    <img
                        src="/medical-professional-hands-with-gloves.jpg"
                        alt="خدمات پزشکی"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute bottom-0 left-0 w-full h-1/2 overflow-hidden">
                        <img
                            src="/medical-professional-hands-with-gloves.jpg"
                            alt=""
                            className="absolute bottom-0 left-0 w-full h-[80%] object-cover filter blur-sm"
                        />
                    </div>
                    <div className="absolute bottom-0 left-0 p-4 text-gray-900 w-full text-right">
                        <h3 className="text-3xl md:text-2xl lg:text-2xl font-extrabold text-black">
                            کیفیت خدمات حرف اول ماست!
                        </h3>
                    </div>
                </div>
            </div>
        </div>

        {/* کارت سوم: مشاوره (در موبایل: ترتیب 1) */}
        <div className="overflow-hidden rounded-2xl md:col-span-2 order-1 md:order-none">
            <div className="relative h-80">
                <img
                    src="/smiling-doctor-with-stethoscope-holding-medical-cr.jpg"
                    alt="مشاوره پزشکی"
                    className="w-full h-full object-cover rounded-b-2xl"
                />
                <div
                    className="absolute bottom-0 left-0 w-full h-1/4 overflow-hidden rounded-b-2xl opacity-75"
                >
                    <img
                        src="/smiling-doctor-with-stethoscope-holding-medical-cr.jpg"
                        alt=""
                        className="absolute bottom-0 left-0 w-full h-[200%] object-cover filter blur-sm rounded-b-2xl"
                    />
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-4 text-gray-900 w-full text-right">
                    <div
                        className="absolute bottom-10 left-4 md:left-4 md:right-auto bg-white text-black-600 px-3 py-1 rounded-full text-sm font-medium inline-block -skew-y-12"
                    >
                        در دسترس؟
                    </div>

                    <h3 className="text-3xl md:text-lg lg:text-lg font-extrabold text-black md:text-right">
                        هر زمانی که مشاوره نیاز داشتی!
                    </h3>
                </div>
            </div>
        </div>
    </div>
</div>
    </section>
  )
}