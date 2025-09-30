import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { ServicesSection } from "@/components/services-section"
import { PromoBanner } from "@/components/promo-banner"
import { BlogPostsSection } from "@/components/blog-posts-section"
import { LatestNewsSection } from "@/components/latest-news-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <HeroSection />
      <ServicesSection />
      <PromoBanner />
      <BlogPostsSection />
      <LatestNewsSection />
      <Footer />
    </main>
  )
}
