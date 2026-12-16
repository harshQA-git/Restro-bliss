import { TESTIMONIALS } from "@/data/bistro";

export function TestimonialsSection() {
  return (
    <section className="bg-white py-20 lg:py-[100px]">
      <div className="mx-auto max-w-[1296px] px-4 sm:px-6 lg:px-8">
        <h2 className="text-center font-display text-[38px] font-medium leading-[1.1] text-[#2C2F24] sm:text-[55px] sm:leading-[60.5px]">
          What Our Customers Say
        </h2>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-[12px] bg-[#F9F9F7] p-8 sm:p-[35px]"
            >
              <div>
                <h3 className="text-[24px] font-bold leading-[30px] tracking-[-0.72px] text-[#AD343E]">
                  {item.quoteTitle}
                </h3>
                <p className="mt-6 text-[18px] leading-[28px] text-[#414536]">
                  {item.quote}
                </p>
              </div>

              <div>
                <div className="my-8 h-px w-full bg-[#DBDFD0]" />
                <div className="flex items-center gap-5">
                  <img
                    src={item.avatar}
                    alt={item.name}
                    width={70}
                    height={70}
                    className="h-[70px] w-[70px] rounded-full object-cover"
                  />
                  <div>
                    <p className="text-[16px] font-bold leading-[24px] text-[#2C2F24]">
                      {item.name}
                    </p>
                    <p className="text-[16px] leading-[24px] text-[#414536]">
                      {item.location}
                    </p>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
