export type MenuCategory =
  | "All"
  | "Breakfast"
  | "Main Dishes"
  | "Drinks"
  | "Desserts";

export interface MenuCategoryCard {
  id: Exclude<MenuCategory, "All">;
  title: string;
  description: string;
  icon: string;
  innerIcon?: string;
}

export interface MenuItem {
  id: string;
  title: string;
  price: number;
  category: Exclude<MenuCategory, "All">;
  description: string;
  image: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  image: string;
}

export interface TestimonialItem {
  id: string;
  quoteTitle: string;
  quote: string;
  name: string;
  location: string;
  avatar: string;
}

export interface BlogArticle {
  slug: string;
  date: string;
  title: string;
  excerpt: string;
  image: string;
  featured?: boolean;
}

export const MENU_CATEGORIES: MenuCategoryCard[] = [
  {
    id: "Breakfast",
    title: "Breakfast",
    description:
      "In the new era of technology we look in the future with certainty and pride for our life.",
    icon: "/figma/9b406d31d7264c7d.svg",
    innerIcon: "/figma/b71afb14bd35c1d0.svg",
  },
  {
    id: "Main Dishes",
    title: "Main Dishes",
    description:
      "In the new era of technology we look in the future with certainty and pride for our life.",
    icon: "/figma/3de8f927ae898086.svg",
  },
  {
    id: "Drinks",
    title: "Drinks",
    description:
      "In the new era of technology we look in the future with certainty and pride for our life.",
    icon: "/figma/c8861c221f30d1bb.svg",
  },
  {
    id: "Desserts",
    title: "Desserts",
    description:
      "In the new era of technology we look in the future with certainty and pride for our life.",
    icon: "/figma/25862b2c1c432e05.svg",
  },
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: "fried-eggs",
    title: "Fried Eggs",
    price: 9.99,
    category: "Breakfast",
    description: "Made with eggs, lettuce, salt, oil and other ingredients.",
    image: "/figma/e22b19ca7ec093e5.png",
  },
  {
    id: "hawaiian-pizza",
    title: "Hawaiian Pizza",
    price: 15.99,
    category: "Main Dishes",
    description: "Made with eggs, lettuce, salt, oil and other ingredients.",
    image: "/figma/c2bff6662a2b78c6.png",
  },
  {
    id: "martinez-cocktail",
    title: "Martinez Cocktail",
    price: 7.25,
    category: "Drinks",
    description: "Made with eggs, lettuce, salt, oil and other ingredients.",
    image: "/figma/47ce87ec80e96c60.png",
  },
  {
    id: "butterscotch-cake",
    title: "Butterscotch Cake",
    price: 20.99,
    category: "Desserts",
    description: "Made with eggs, lettuce, salt, oil and other ingredients.",
    image: "/figma/706b4e2a53a3e91b.png",
  },
  {
    id: "mint-lemonade",
    title: "Mint Lemonade",
    price: 5.89,
    category: "Drinks",
    description: "Made with eggs, lettuce, salt, oil and other ingredients.",
    image: "/figma/ac7ea18ead9eb98d.png",
  },
  {
    id: "chocolate-icecream",
    title: "Chocolate Icecream",
    price: 18.05,
    category: "Desserts",
    description: "Made with eggs, lettuce, salt, oil and other ingredients.",
    image: "/figma/819e37dbd242b701.png",
  },
  {
    id: "cheese-burger",
    title: "Cheese Burger",
    price: 12.55,
    category: "Main Dishes",
    description: "Made with eggs, lettuce, salt, oil and other ingredients.",
    image: "/figma/a00e6fb12fe48921.png",
  },
  {
    id: "classic-waffles",
    title: "Classic Waffles",
    price: 12.99,
    category: "Breakfast",
    description: "Made with eggs, lettuce, salt, oil and other ingredients.",
    image: "/figma/c1cd2e0b5ac270b1.png",
  },
];

export const EVENT_SERVICES: ServiceItem[] = [
  {
    id: "caterings",
    title: "Caterings",
    description:
      "In the new era of technology we look in the future with certainty for life.",
    image: "/figma/2d3160f6e5c594d9.png",
  },
  {
    id: "birthdays",
    title: "Birthdays",
    description:
      "In the new era of technology we look in the future with certainty for life.",
    image: "/figma/f3597840d48b00f5.png",
  },
  {
    id: "weddings",
    title: "Weddings",
    description:
      "In the new era of technology we look in the future with certainty for life.",
    image: "/figma/c7dbafc23a5586ce.png",
  },
  {
    id: "events",
    title: "Events",
    description:
      "In the new era of technology we look in the future with certainty for life.",
    image: "/figma/16bda2925f79e35e.png",
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "sophire",
    quoteTitle: "“The best restaurant”",
    quote:
      "Last night, we dined at place and were simply blown away. From the moment we stepped in, we were enveloped in an inviting atmosphere and greeted with warm smiles.",
    name: "Sophire Robson",
    location: "Los Angeles, CA",
    avatar: "/figma/c8bf681cabae1e5a.png",
  },
  {
    id: "matt",
    quoteTitle: "“Simply delicious”",
    quote:
      "Place exceeded my expectations on all fronts. The ambiance was cozy and relaxed, making it a perfect venue for our anniversary dinner. Each dish was prepared and beautifully presented.",
    name: "Matt Cannon",
    location: "San Diego, CA",
    avatar: "/figma/de0249a39011c6f3.png",
  },
  {
    id: "andy",
    quoteTitle: "“One of a kind restaurant”",
    quote:
      "The culinary experience at place is first to none. The atmosphere is vibrant, the food - nothing short of extraordinary. The food was the highlight of our evening. Highly recommended.",
    name: "Andy Smith",
    location: "San Francisco, CA",
    avatar: "/figma/62776e366037a6e2.png",
  },
];

export const HOME_BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: "secret-tips-perfect-burger-pizza",
    date: "January 3, 2023",
    title:
      "The secret tips & tricks to prepare a perfect burger & pizza for our customers",
    excerpt:
      "Lorem ipsum dolor sit amet consectetur of a adipiscing elitilmim semper adipiscing massa gravida nisi cras enim quis nibholm varius amet gravida ut facilisis neque egestas.",
    image: "/figma/0069f528fb08b3ba.png",
    featured: true,
  },
  {
    slug: "perfect-french-fries-air-fryer",
    date: "January 3, 2023",
    title: "How to prepare the perfect french fries in an air fryer",
    excerpt:
      "Crispy golden fries made at home using minimal oil and balanced seasoning techniques.",
    image: "/figma/fe8a0a2049c3b12c.png",
  },
  {
    slug: "delicious-chicken-tenders",
    date: "January 3, 2023",
    title: "How to prepare delicious chicken tenders",
    excerpt:
      "Tender buttermilk-marinated chicken strips with a light, crunchy golden crust.",
    image: "/figma/7d416d665a339220.png",
  },
  {
    slug: "7-delicious-cheesecake-recipes",
    date: "January 3, 2023",
    title: "7 delicious cheesecake recipes you can prepare",
    excerpt:
      "From classic New York baked cheesecake to berry swirl tarts crafted in our pastry kitchen.",
    image: "/figma/2c9b61d6f7584541.png",
  },
  {
    slug: "5-great-pizza-restaurants",
    date: "January 3, 2023",
    title: "5 great pizza restaurants you should visit this city",
    excerpt:
      "Wood-fired Neapolitan crusts, slow-fermented doughs, and unforgettable local pizzerias.",
    image: "/figma/55e1e5cba4f206ac.png",
  },
];

export const ALL_BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: "delicious-gluten-free-sushi",
    date: "January 3, 2023",
    title: "How to prepare a delicious gluten free sushi",
    excerpt:
      "Seasoned short-grain rice, tamari dipping pairings, and crisp nori rolling techniques.",
    image: "/figma/46565aa893c3fcbb.png",
  },
  {
    slug: "exclusive-baking-lessons-pastry-king",
    date: "January 3, 2023",
    title: "Exclusive baking lessons from the pastry king",
    excerpt:
      "Laminating butter doughs and proofing artisanal croissants with bakery-grade consistency.",
    image: "/figma/c202d1b163db900c.png",
  },
  {
    slug: "perfect-french-fries-air-fryer",
    date: "January 3, 2023",
    title: "How to prepare the perfect fries in an air fryer",
    excerpt:
      "Crispy golden fries made at home using minimal oil and balanced seasoning techniques.",
    image: "/figma/d2140951198ce199.png",
  },
  {
    slug: "delicious-chicken-tenders",
    date: "January 3, 2023",
    title: "How to prepare delicious chicken tenders",
    excerpt:
      "Tender buttermilk-marinated chicken strips with a light, crunchy golden crust.",
    image: "/figma/6b685b5a61394c6d.png",
  },
  {
    slug: "5-great-cooking-gadgets",
    date: "January 3, 2023",
    title: "5 great cooking gadgets you can buy to save time",
    excerpt:
      "Chef-approved prep tools that cut kitchen chopping and simmering time in half.",
    image: "/figma/1c19ae44eac78f42.png",
  },
  {
    slug: "secret-tips-perfect-burger-pizza",
    date: "January 3, 2023",
    title: "The secret tips & tricks to prepare a perfect burger",
    excerpt:
      "Creating the perfect burger and pizza is an art combining fresh cuts, heat control, and resting.",
    image: "/figma/3a648464ef7614a7.png",
  },
  {
    slug: "7-delicious-cheesecake-recipes",
    date: "January 3, 2023",
    title: "7 delicious cheesecake recipes you can prepare",
    excerpt:
      "From classic New York baked cheesecake to berry swirl tarts crafted in our pastry kitchen.",
    image: "/figma/3ac68d42f1fdaa64.png",
  },
  {
    slug: "5-great-pizza-restaurants",
    date: "January 3, 2023",
    title: "5 great pizza restaurants you should visit this city",
    excerpt:
      "Wood-fired Neapolitan crusts, slow-fermented doughs, and unforgettable local pizzerias.",
    image: "/figma/2bbc999e70473402.png",
  },
  {
    slug: "morning-breakfast-gadgets",
    date: "January 3, 2023",
    title: "5 great cooking gadgets you can buy to save time",
    excerpt:
      "Streamline weekday breakfast preparation with smart temperature-controlled appliances.",
    image: "/figma/d9fa8634a0ab7a42.png",
  },
  {
    slug: "artisan-wrap-sushi-guide",
    date: "January 3, 2023",
    title: "How to prepare a delicious gluten free sushi",
    excerpt:
      "Fresh herbs, balanced rice vinegar glaze, and clean knife work for restaurant-quality plates.",
    image: "/figma/4410f221e0e8e912.png",
  },
  {
    slug: "top-20-quick-desserts-kids",
    date: "January 3, 2023",
    title: "Top 20 simple and quick desserts for kids",
    excerpt:
      "Wholesome, joyful sweet bowls and fruit-topped classics ready in 15 minutes.",
    image: "/figma/e588ad7206dad37d.png",
  },
  {
    slug: "artisan-pastry-bar-desserts",
    date: "January 3, 2023",
    title: "Top 20 simple and quick desserts for kids",
    excerpt:
      "Crowd-pleasing mini pastries, berry cups, and weekend celebration treats.",
    image: "/figma/991026325207823a.png",
  },
];

export const DELIVERY_APPS = [
  { name: "Uber Eats", src: "/figma/804268c376f1b0a6.svg", fullCard: false },
  { name: "Grubhub", src: "/figma/bd114430097918cc.svg", fullCard: true },
  { name: "Postmates", src: "/figma/03e272113a9896ff.svg", fullCard: true },
  { name: "DoorDash", src: "/figma/fc89314b4a05ec20.svg", fullCard: true },
  { name: "foodpanda", src: "/figma/44fa4deee7efb791.svg", fullCard: false },
  { name: "Deliveroo", src: "/figma/569337d6f76c30cc.svg", fullCard: true },
  { name: "instacart", src: "/figma/2671c0ba8f70697e.svg", fullCard: false },
  { name: "JUST EAT", src: "/figma/e503328bdd98aa70.svg", fullCard: false },
  { name: "DiDi Food", src: "/figma/ff0430ffb2aa720d.svg", fullCard: false },
];

export const INSTAGRAM_GALLERY = [
  { alt: "Artisan Ramen Bowl", src: "/figma/c58b43d3a7c4d6e1.png" },
  { alt: "Crispy Golden Fries", src: "/figma/8b5a0a8987414849.png" },
  { alt: "Fresh Harvest Salad", src: "/figma/efd7687a9ef0f371.png" },
  { alt: "Berry Stack Pancakes", src: "/figma/c05756610a42cb81.png" },
];
