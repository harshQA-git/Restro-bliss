import Link from "next/link";

interface AboutStorySectionProps {
  imageSrc: string;
  showCta?: boolean;
}

export function AboutStorySection({
  imageSrc,
  showCta = true,
}: AboutStorySectionProps) {
  return (
    <section className="bg-[#F9F9F7] py-20 lg:py-[120px]">
      <div className="mx-auto grid max-w-[1296px] grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
        {/* Left: Photo + Floating Contact Card */}
        <div className="relative pb-12 lg:col-span-6 lg:pb-14">
          <div className="h-[420px] w-full overflow-hidden rounded-[12px] bg-[#DBEAFE] sm:h-[520px] lg:h-[566px] lg:w-[92%]">
            <img
              src={imageSrc}
              alt="Fresh curated plate at Bistro Bliss"
              className="h-full w-full object-cover"
            />
          </div>

          <div className="relative -mt-20 ml-auto w-[92%] rounded-[12px] bg-[#474747] p-8 text-white shadow-xl sm:w-[411px] sm:p-[50px] lg:absolute lg:bottom-0 lg:right-0 lg:mt-0">
            <h3 className="text-[24px] font-bold leading-[30px] tracking-[-0.72px] text-white">
              Come and visit us
            </h3>

            <div className="mt-[36px] space-y-[25px] text-[16px] leading-[24px] text-[#F9F9F7]">
              <div className="flex items-start gap-5">
                <img
                  src="/figma/68ded8e69b5a026e.svg"
                  alt=""
                  width={24}
                  height={24}
                  className="shrink-0"
                />
                <span>(414) 857 - 0107</span>
              </div>

              <div className="flex items-start gap-5">
                <img
                  src="/figma/f45b2db35f4f03a0.svg"
                  alt=""
                  width={24}
                  height={24}
                  className="shrink-0"
                />
                <span>happytummy@restaurant.com</span>
              </div>

              <div className="flex items-start gap-5">
                <img
                  src="/figma/1b25facb27c95419.svg"
                  alt=""
                  width={24}
                  height={24}
                  className="shrink-0"
                />
                <span>
                  837 W. Marshall Lane Marshalltown, IA 50158, Los Angeles
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Narrative Copy */}
        <div className="lg:col-span-6 lg:pl-6">
          <h2 className="font-display text-[38px] font-medium leading-[1.1] text-[#2C2F24] sm:text-[55px] sm:leading-[60.5px]">
            We provide healthy food for your family.
          </h2>

          <p className="mt-6 text-[18px] font-medium leading-[28px] text-[#2C2F24]">
            Our story began with a vision to create a unique dining experience
            that merges fine dining, exceptional service, and a vibrant
            ambiance. Rooted in city&apos;s rich culinary culture, we aim to
            honor our local roots while infusing a global palate.
          </p>

          <p className="mt-6 text-[16px] leading-[24px] text-[#414536]">
            At place, we believe that dining is not just about food, but also
            about the overall experience. Our staff, renowned for their warmth
            and dedication, strives to make every visit an unforgettable event.
          </p>

          {showCta && (
            <div className="mt-10">
              <Link
                href="/about"
                className="inline-flex items-center justify-center rounded-[118px] border-[1.5px] border-[#2C2F24] px-[32px] py-[20px] text-[16px] font-bold leading-[24px] text-[#182226] transition hover:bg-[#2C2F24] hover:text-white"
              >
                More About Us
              </Link>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
