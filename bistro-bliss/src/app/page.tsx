import Link from "next/link";
import {
  EVENT_SERVICES,
  HOME_BLOG_ARTICLES,
  MENU_CATEGORIES,
} from "@/data/bistro";
import { AboutStorySection } from "@/components/AboutStorySection";
import { TestimonialsSection } from "@/components/TestimonialsSection";

const DELIVERY_HIGHLIGHTS = [
  {
    title: "Delivery within 30 minutes",
    icon: "/figma/3b2f9e34c8be93a9.svg",
  },
  {
    title: "Best Offer & Prices",
    icon: "/figma/0a39a344c69d63ac.svg",
  },
  {
    title: "Online Services Available",
    icon: "/figma/e41d980775fd6a6a.svg",
  },
];

export default function HomePage() {
  const [featuredArticle, ...sideArticles] = HOME_BLOG_ARTICLES;

  return (
    <div>
      {/* 1. Hero Section */}
      <section className="relative flex min-h-[620px] items-center justify-center overflow-hidden bg-[#F9F9F7] lg:min-h-[802px]">
        <img
          src="/figma/8cfdaf770a102e94.png"
          alt="Fresh culinary dishes spread on table"
          className="absolute inset-0 h-full w-full object-cover"
        />
        {/* Soft center highlight matching Figma radial overlay for legible typography */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.92)_0%,rgba(255,255,255,0.82)_36%,rgba(255,255,255,0.12)_72%)]"
        />

        <div className="relative z-10 mx-auto max-w-[680px] px-4 py-20 text-center sm:px-6">
          <h1 className="font-display text-[48px] font-normal leading-[1.02] text-[#2C2F24] sm:text-[76px] lg:text-[100px] lg:leading-[96px]">
            Best food for
            <br />
            your taste
          </h1>

          <p className="mx-auto mt-6 max-w-[537px] text-[17px] leading-[28px] text-[#2C2F24] sm:mt-8 sm:text-[20px] sm:leading-[32px]">
            Discover delectable cuisine and unforgettable moments in our
            welcoming, culinary haven.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4 sm:mt-10">
            <Link
              href="/book"
              className="rounded-[118px] bg-[#AD343E] px-[32px] py-[20px] text-[16px] font-bold leading-[24px] text-white shadow-sm transition hover:bg-[#922831]"
            >
              Book A Table
            </Link>
            <Link
              href="/menu"
              className="rounded-[118px] border-[1.5px] border-[#2C2F24] bg-white/75 px-[32px] py-[20px] text-[16px] font-bold leading-[24px] text-[#182226] backdrop-blur-sm transition hover:bg-[#2C2F24] hover:text-white"
            >
              Explore Menu
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Browse Our Menu */}
      <section className="bg-white py-20 lg:py-[100px]">
        <div className="mx-auto max-w-[1296px] px-4 sm:px-6 lg:px-8">
          <h2 className="text-center font-display text-[38px] font-medium leading-[1.1] text-[#2C2F24] sm:text-[55px] sm:leading-[60.5px]">
            Browse Our Menu
          </h2>

          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {MENU_CATEGORIES.map((category) => (
              <article
                key={category.id}
                className="flex flex-col items-center rounded-[12px] border-[1.5px] border-[#DBDFD0] bg-white px-8 py-10 text-center transition hover:border-[#AD343E]/40 hover:shadow-[0px_3px_50px_rgba(0,0,0,0.06)]"
              >
                <div className="relative flex h-[100px] w-[100px] items-center justify-center">
                  <img
                    src={category.icon}
                    alt=""
                    width={100}
                    height={100}
                  />
                  {category.innerIcon && (
                    <img
                      src={category.innerIcon}
                      alt=""
                      width={44}
                      height={44}
                      className="absolute"
                    />
                  )}
                </div>

                <h3 className="mt-[30px] text-[24px] font-bold leading-[30px] tracking-[-0.72px] text-[#2C2F24]">
                  {category.title}
                </h3>

                <p className="mt-[15px] text-[16px] leading-[24px] text-[#414536]">
                  {category.description}
                </p>

                <Link
                  href={`/menu?category=${encodeURIComponent(category.id)}`}
                  className="mt-[30px] text-[16px] font-bold leading-[24px] text-[#AD343E] transition hover:text-[#922831]"
                >
                  Explore Menu
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. About Story Section */}
      <AboutStorySection imageSrc="/figma/ca57b5793ec5e650.png" showCta />

      {/* 4. Events & Services */}
      <section className="bg-white py-20 lg:py-[120px]">
        <div className="mx-auto max-w-[1296px] px-4 sm:px-6 lg:px-8">
          <h2 className="max-w-[675px] font-display text-[38px] font-medium leading-[1.1] text-[#2C2F24] sm:text-[55px] sm:leading-[60.5px]">
            We also offer unique services for your events
          </h2>

          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {EVENT_SERVICES.map((service) => (
              <article key={service.id} className="group">
                <div className="h-[320px] w-full overflow-hidden rounded-[12px]">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <h3 className="mt-7 text-[24px] font-bold leading-[30px] tracking-[-0.72px] text-[#2C2F24]">
                  {service.title}
                </h3>
                <p className="mt-3.5 text-[16px] leading-[24px] text-[#414536]">
                  {service.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Fastest Food Delivery in City */}
      <section className="bg-[#F9F9F7] py-20 lg:py-[120px]">
        <div className="mx-auto grid max-w-[1296px] grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
          {/* Left 3-Image Collage */}
          <div className="grid grid-cols-12 gap-5 lg:col-span-7">
            <div className="col-span-7 h-[360px] overflow-hidden rounded-[12px] sm:h-[600px]">
              <img
                src="/figma/baae0ab94c42304c.png"
                alt="Chef plating freshly cooked pasta"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="col-span-5 flex flex-col gap-5 pt-4 sm:pt-7">
              <div className="h-[190px] overflow-hidden rounded-[12px] sm:h-[333px]">
                <img
                  src="/figma/e5200e31bb6fe73e.png"
                  alt="Signature curry hotpot"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="h-[145px] overflow-hidden rounded-[12px] sm:h-[240px]">
                <img
                  src="/figma/304001a9bdc8fd1e.png"
                  alt="Grilled platter with salads"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Right Delivery Features */}
          <div className="lg:col-span-5 lg:pl-4">
            <h2 className="font-display text-[38px] font-medium leading-[1.1] text-[#2C2F24] sm:text-[55px] sm:leading-[60.5px]">
              Fastest Food Delivery in City
            </h2>

            <p className="mt-5 max-w-[414px] text-[16px] leading-[24px] text-[#414536]">
              Our visual designer lets you quickly and of drag a down your way
              to customapps for both keep desktop.
            </p>

            <ul className="mt-11 space-y-5">
              {DELIVERY_HIGHLIGHTS.map((item) => (
                <li key={item.title} className="flex items-center gap-5">
                  <span className="flex h-[30px] w-[30px] shrink-0 items-center justify-center rounded-full bg-[#AD343E]">
                    <img src={item.icon} alt="" width={15} height={15} />
                  </span>
                  <span className="text-[20px] font-medium leading-[26px] text-[#2C2F24]">
                    {item.title}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 6. Testimonials */}
      <TestimonialsSection />

      {/* 7. Our Blog & Articles */}
      <section className="bg-[#F9F9F7] py-20 lg:py-[120px]">
        <div className="mx-auto max-w-[1296px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-6">
            <h2 className="font-display text-[38px] font-medium leading-[1.1] text-[#2C2F24] sm:text-[55px] sm:leading-[60.5px]">
              Our Blog &amp; Articles
            </h2>
            <Link
              href="/blog"
              className="rounded-[118px] bg-[#AD343E] px-[32px] py-[20px] text-[16px] font-bold leading-[24px] text-white transition hover:bg-[#922831]"
            >
              Read All Articles
            </Link>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Large Left Featured Article */}
            {featuredArticle && (
              <Link
                href={`/blog/${featuredArticle.slug}`}
                className="group flex flex-col overflow-hidden rounded-[12px] border border-[#F9F9F7] bg-white shadow-[0px_2.979px_59.574px_0px_rgba(0,0,0,0.08)] transition hover:-translate-y-0.5 lg:col-span-6"
              >
                <div className="h-[320px] w-full overflow-hidden sm:h-[456px]">
                  <img
                    src={featuredArticle.image}
                    alt={featuredArticle.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-center p-7 sm:p-[35px]">
                  <p className="text-[16px] font-medium leading-[24px] text-[#737865]">
                    {featuredArticle.date}
                  </p>
                  <h3 className="mt-3.5 text-[20px] font-medium leading-[26px] text-[#2C2F24] transition group-hover:text-[#AD343E]">
                    {featuredArticle.title}
                  </h3>
                  <p className="mt-3.5 text-[16px] leading-[24px] text-[#414536]">
                    {featuredArticle.excerpt}
                  </p>
                </div>
              </Link>
            )}

            {/* Right 2x2 Compact Articles */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-6">
              {sideArticles.map((article) => (
                <Link
                  key={article.slug}
                  href={`/blog/${article.slug}`}
                  className="group flex flex-col overflow-hidden rounded-[12px] border border-[#F9F9F7] bg-white shadow-[0px_2.979px_59.574px_0px_rgba(0,0,0,0.08)] transition hover:-translate-y-0.5"
                >
                  <div className="h-[200px] w-full overflow-hidden">
                    <img
                      src={article.image}
                      alt={article.title}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6">
                    <p className="text-[14px] font-medium leading-[20px] text-[#737865]">
                      {article.date}
                    </p>
                    <h3 className="mt-3 text-[20px] font-medium leading-[26px] text-[#2C2F24] transition group-hover:text-[#AD343E]">
                      {article.title}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
