import { Suspense } from "react";
import Link from "next/link";
import { ALL_BLOG_ARTICLES, HOME_BLOG_ARTICLES } from "@/data/bistro";

async function BlogArticleContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const combined = [...HOME_BLOG_ARTICLES, ...ALL_BLOG_ARTICLES];
  const article =
    combined.find((item) => item.slug === slug) ?? HOME_BLOG_ARTICLES[0];

  const readMore = ALL_BLOG_ARTICLES.filter(
    (item) => item.slug !== article.slug
  ).slice(0, 4);

  return (
    <div>
      {/* Main Article Section */}
      <article className="bg-[#F9F9F7] pb-24 pt-16 sm:pt-[85px]">
        <div className="mx-auto max-w-[1086px] px-4 sm:px-6 lg:px-8">
          <h1 className="mx-auto max-w-[1030px] text-center font-display text-[36px] font-medium leading-[1.15] text-[#2C2F24] sm:text-[55px] sm:leading-[60.5px]">
            {article.title}
          </h1>

          <div className="mt-12 overflow-hidden rounded-[12px]">
            <img
              src={article.image}
              alt={article.title}
              className="max-h-[680px] w-full object-cover"
            />
          </div>

          <div className="mt-14 space-y-12 text-[#414536]">
            <div>
              <h2 className="text-[24px] font-bold leading-[30px] tracking-[-0.72px] text-[#2C2F24]">
                What do you need to prepare a home-made burger?
              </h2>
              <p className="mt-5 text-[18px] leading-[28px]">
                Creating the perfect burger and pizza is an art, combining
                ingredients, techniques, and passion to craft dishes that truly
                delight the palate. Today, we&apos;ll unveil some closely guarded
                secrets and insider tips for mastering these beloved staples of
                the culinary world.
              </p>
              <ol className="mt-5 list-decimal space-y-2 pl-6 text-[18px] leading-[28px]">
                <li>
                  <strong className="text-[#2C2F24]">Quality Beef:</strong> The
                  heart of a perfect burger is top-notch beef. Opt for fresh,
                  high-quality ground beef with a fat content of about 20% for
                  the juiciest, most flavorful results.
                </li>
                <li>
                  <strong className="text-[#2C2F24]">Seasoning:</strong>{" "}
                  Simplicity is key here. A generous pinch of salt and black
                  pepper just before cooking will enhance the beef&apos;s natural
                  flavors without overshadowing them.
                </li>
                <li>
                  <strong className="text-[#2C2F24]">
                    Don&apos;t Overwork the Meat:
                  </strong>{" "}
                  When forming your patties, be gentle. Overworking the meat can
                  lead to dense, tough burgers.
                </li>
                <li>
                  <strong className="text-[#2C2F24]">Cooking:</strong> High heat
                  is crucial. Make sure your cooking surface is hot enough to
                  form a nice crust on the patty, sealing in those delicious
                  juices.
                </li>
                <li>
                  <strong className="text-[#2C2F24]">Resting:</strong> Allow
                  your cooked burgers to rest for a few minutes before serving
                  so juices redistribute evenly.
                </li>
              </ol>
            </div>

            <div>
              <h2 className="text-[24px] font-bold leading-[30px] tracking-[-0.72px] text-[#2C2F24]">
                What are the right ingredients to make it delicious?
              </h2>
              <p className="mt-5 text-[18px] leading-[28px]">
                Fresh market greens, aged cheeses, and warm toasted brioche buns
                elevate every bite. Balance savory richness with crisp acidity
                for a memorable plate every time.
              </p>

              <div className="mt-10 overflow-hidden rounded-[12px]">
                <img
                  src="/figma/fe8a0a2049c3b12c.png"
                  alt="Crispy fries and freshly plated side dish"
                  className="max-h-[600px] w-full object-cover"
                />
              </div>
            </div>

            <div>
              <h2 className="text-[24px] font-bold leading-[30px] tracking-[-0.72px] text-[#2C2F24]">
                Bringing the Bistro Bliss experience home
              </h2>
              <p className="mt-5 text-[18px] leading-[28px]">
                Whether hosting a casual weekend gathering or crafting a quick
                weeknight dinner, thoughtful sourcing and unhurried technique
                turn simple ingredients into unforgettable meals.
              </p>
            </div>
          </div>
        </div>
      </article>

      {/* Read More Articles */}
      <section className="bg-white py-20 lg:py-[100px]">
        <div className="mx-auto max-w-[1296px] px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-[632px] text-center">
            <h2 className="font-display text-[38px] font-medium leading-[1.1] text-[#2C2F24] sm:text-[55px] sm:leading-[60.5px]">
              Read More Articles
            </h2>
            <p className="mt-4 text-[18px] leading-[28px] text-[#414536]">
              We consider all the drivers of change gives you the components you
              need to change to create a truly happens.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {readMore.map((item, idx) => (
              <Link
                key={`${item.slug}-${idx}`}
                href={`/blog/${item.slug}`}
                className="group flex flex-col overflow-hidden rounded-[12px] border border-[#F9F9F7] bg-white shadow-[0px_2.979px_59.574px_0px_rgba(0,0,0,0.08)] transition hover:-translate-y-0.5"
              >
                <div className="h-[200px] w-full overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <p className="text-[14px] font-medium leading-[20px] text-[#737865]">
                    {item.date}
                  </p>
                  <h3 className="mt-3 text-[20px] font-medium leading-[26px] text-[#2C2F24] transition group-hover:text-[#AD343E]">
                    {item.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default function BlogDetailsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-[1086px] px-4 py-20">
          <div className="h-96 animate-pulse rounded-[12px] bg-[#F9F9F7]" />
        </div>
      }
    >
      <BlogArticleContent params={params} />
    </Suspense>
  );
}
