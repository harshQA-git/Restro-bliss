import { AboutStorySection } from "@/components/AboutStorySection";
import { AboutVideoBanner } from "@/components/AboutVideoBanner";
import { TestimonialsSection } from "@/components/TestimonialsSection";

const ABOUT_FEATURES = [
  {
    title: "Multi Cuisine",
    description:
      "In the new era of technology we look in the future with certainty life.",
    icon: "/figma/1b70cdc8ae216909.svg",
  },
  {
    title: "Easy To Order",
    description:
      "In the new era of technology we look in the future with certainty life.",
    icon: "/figma/58cc3d533ce0748e.svg",
  },
  {
    title: "Fast Delivery",
    description:
      "In the new era of technology we look in the future with certainty life.",
    icon: "/figma/9f5b7b0da7005e45.svg",
  },
];

const GUEST_FACTS = [
  { value: "3", label: "Locations" },
  { value: "1995", label: "Founded" },
  { value: "65+", label: "Staff Members" },
  { value: "100%", label: "Satisfied Customers" },
];

export default function AboutPage() {
  return (
    <div>
      {/* 1. Story Hero + Contact Overlay Card */}
      <AboutStorySection
        imageSrc="/figma/23d4689c8f907c01.png"
        showCta={false}
      />

      {/* 2. Dark Video Hero Banner */}
      <AboutVideoBanner />

      {/* 3. Three Feature Strip */}
      <section className="bg-white py-20">
        <div className="mx-auto grid max-w-[1296px] grid-cols-1 gap-10 px-4 sm:px-6 md:grid-cols-3 lg:gap-[87px] lg:px-8">
          {ABOUT_FEATURES.map((feat) => (
            <div key={feat.title} className="flex items-start gap-6">
              <img
                src={feat.icon}
                alt=""
                width={48}
                height={48}
                className="shrink-0"
              />
              <div>
                <h3 className="text-[20px] font-bold leading-[26px] text-[#2C2F24]">
                  {feat.title}
                </h3>
                <p className="mt-4 text-[16px] leading-[24px] text-[#414536]">
                  {feat.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. A little information for our valuable guest */}
      <section className="bg-[#F9F9F7] py-20 lg:py-[120px]">
        <div className="mx-auto grid max-w-[1296px] grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
          <div className="lg:col-span-6">
            <h2 className="font-display text-[38px] font-medium leading-[1.1] text-[#2C2F24] sm:text-[55px] sm:leading-[60.5px]">
              A little information for our valuable guest
            </h2>
            <p className="mt-5 max-w-[556px] text-[16px] leading-[24px] text-[#414536]">
              At place, we believe that dining is not just about food, but also
              about the overall experience. Our staff, renowned for their warmth
              and dedication, strives to make every visit an unforgettable
              event.
            </p>

            <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {GUEST_FACTS.map((fact) => (
                <div
                  key={fact.label}
                  className="flex h-[174px] flex-col items-center justify-center rounded-[8px] border border-[#DBDFD0] bg-white px-6 text-center"
                >
                  <p className="font-display text-[48px] font-medium leading-[1.1] text-[#2C2F24] sm:text-[55px] sm:leading-[60.5px]">
                    {fact.value}
                  </p>
                  <p className="mt-3.5 text-[18px] font-medium leading-[28px] text-[#414536]">
                    {fact.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 lg:pl-8">
            <div className="h-[440px] w-full overflow-hidden rounded-[12px] sm:h-[680px]">
              <img
                src="/figma/9a05ca7ac56bec63.png"
                alt="Chef preparing fresh vegetables in the kitchen"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 5. Testimonials */}
      <TestimonialsSection />
    </div>
  );
}
