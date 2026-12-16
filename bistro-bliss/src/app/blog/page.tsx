import Link from "next/link";
import { ALL_BLOG_ARTICLES } from "@/data/bistro";

export default function BlogPage() {
  return (
    <section className="bg-[#F9F9F7] pb-28 pt-16 sm:pt-[85px]">
      <div className="mx-auto max-w-[1296px] px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[660px] text-center">
          <h1 className="font-display text-[48px] font-normal leading-[1.02] text-[#2C2F24] sm:text-[100px] sm:leading-[96px]">
            Our Blog &amp; Articles
          </h1>
          <p className="mt-5 text-[18px] leading-[28px] text-[#414536]">
            We consider all the drivers of change gives you the components you
            need to change to create a truly happens.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {ALL_BLOG_ARTICLES.map((article, idx) => (
            <Link
              key={`${article.slug}-${idx}`}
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
                <h2 className="mt-3 text-[20px] font-medium leading-[26px] text-[#2C2F24] transition group-hover:text-[#AD343E]">
                  {article.title}
                </h2>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
