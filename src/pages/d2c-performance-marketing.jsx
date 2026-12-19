import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import Divider from "../components/divider";
import LottieLoop from "../components/lottiecomp";
import ContactFormModal from "../components/contactFormModal";
import { PageSeo } from "../components/PageSeo";
import GrowthStories from "../components/GrowthStories";
import JaferSection from "../components/JaferSection";
import ServiceFaq from "../components/ServiceFaq";
import { getHomeData } from "../services/api";
import { useSsrPageData } from "../hooks/useSsrPageData";
import zamZamLogo from "../assets/brands/zam-zam.png";
import rioGrandeLogo from "../assets/brands/rio-grande.png";
import earsLogoImage from "../assets/brands/ears-lovingly.png";
import dripLogo from "../assets/brands/drip.png";
import veeVeeLogo from "../assets/brands/vee-vee.png";

const PAGE_PATH = "/d2c-performance-marketing";

const reasons = [
  {
    title: "D2C is our focus, not a side service",
    text: "GrowBrandz understands the realities of ecommerce, from acquisition costs and product margins to repeat purchases and returns. Our approach is built around the challenges D2C founders face every day.",
  },
  {
    title: "Focused on sales, not metrics",
    text: "Clicks and impressions don't pay the bills. We focus on orders, customer acquisition costs, and the numbers that help you understand whether your marketing is working.",
  },
  {
    title: "Unique brand, unique strategy",
    text: "Whether you're launching your first campaign or scaling existing sales, we build your growth plan around your budget, past performance, and business goals.",
  },
];

const stats = [
  {
    figure: "5x",
    title: "Market growth",
    text: "India's D2C market could grow about fivefold by 2030.",
  },
  {
    figure: "3x",
    title: "Faster growth",
    text: "D2C is projected to grow nearly three times faster than traditional online marketplaces.",
  },
  {
    figure: "2 in 3",
    title: "Orders from smaller cities",
    text: "Nearly two-thirds of new D2C orders came from Tier 2 and Tier 3 cities.",
  },
];

const services = [
  {
    title: "Meta ads",
    text: "Reach new customers on Facebook and Instagram with targeted campaigns, product ads, and retargeting.",
    points: [
      "Find new customers who are likely to buy",
      "Show relevant products through catalogue ads",
      "Bring back visitors who left without buying",
      "Test audiences, creatives, and placements to improve results",
    ],
    button: "Explore Meta ads",
    to: "/meta-ads-agency",
  },
  {
    title: "Google ads",
    text: "Reach shoppers across Google Search, Shopping, and YouTube with campaigns focused on bringing the right traffic to your store.",
    points: [
      "Show ads when shoppers search for your products",
      "Display products with prices through Google Shopping",
      "Reach potential customers through YouTube ads",
      "Reconnect with visitors who left without buying",
    ],
    button: "Explore Google ads",
    to: "/google-ads-agency",
  },
  {
    title: "Email and WhatsApp marketing",
    text: "Turn first-time buyers into repeat customers with timely messages, useful updates, and offers that bring them back.",
    points: [
      "Welcome new subscribers and introduce your brand",
      "Remind shoppers about items left in their cart",
      "Send order updates and back-in-stock alerts",
      "Re-engage past customers with relevant offers",
    ],
    button: "Explore D2C WhatsApp marketing",
    to: "/d2c-whatsapp-marketing",
  },
  {
    title: "Ad creative",
    text: "Create scroll-stopping ads with product videos, creator content, and fresh ideas tested to find what gets people buying.",
    points: [
      "Create product photos, videos, and UGC-style ads",
      "Test different hooks, messages, and offers",
      "Develop new ad variations with AI-assisted workflows",
      "Refresh creatives regularly to reduce ad fatigue",
    ],
    button: "Explore D2C product photography",
  },
  {
    title: "Storefront improvements",
    text: "Make shopping easier and help more visitors complete their purchase before increasing your ad spend.",
    points: [
      "Improve landing pages and product pages",
      "Make your storefront faster and easier to navigate",
      "Test offers, bundles, and trust-building elements",
      "Simplify checkout, payment, and delivery options",
    ],
    button: "Explore Shopify development",
  },
  {
    title: "Tracking and reporting",
    text: "See which campaigns bring in orders and understand how your marketing spend contributes to store sales.",
    points: [
      "Set up Meta and Google conversion tracking",
      "Compare store orders with ad platform reporting",
      "Track cost per order and return on ad spend",
      "Improve tracking data so ad platforms can optimize campaigns",
    ],
    button: "Explore tracking and reporting",
  },
];

const steps = [
  {
    title: "Let's figure out what's holding you back",
    text: "If you are launching your first D2C product or struggling to grow beyond your current sales, GrowBrandz starts by understanding your business and what you need next.",
  },
  {
    title: "Set goals that make sense for your business",
    text: "At GrowBrandz, we plan around your budget, product margins, and sales targets, so you know what you're working towards before you invest more.",
  },
  {
    title: "Give customers more reasons to buy",
    text: "We help you improve your offers, product pages, and buying experience, so shoppers have fewer reasons to leave and more reasons to choose your brand.",
  },
  {
    title: "Reach the people most likely to buy",
    text: "GrowBrandz brings together campaign strategy, creatives, and customer targeting to help your products reach the right audience and turn interest into orders.",
  },
  {
    title: "Turn what works into your next growth opportunity",
    text: "As your brand gets more orders and customer data, we use those learnings to make better decisions, improve performance, and help you move towards your next milestone.",
  },
];

const categories = [
  {
    title: "FMCG & Consumer Brands",
    text: "Growing direct sales through video marketing, product offers, and customer retention.",
    icon: "bag",
  },
  {
    title: "Food & Beverage",
    text: "Driving repeat orders through social media, subscriptions, and seasonal offers.",
    icon: "cup",
  },
  {
    title: "Health & Wellness",
    text: "Building trust while driving customer acquisition and repeat purchases.",
    icon: "heart",
  },
  {
    title: "Fashion & Apparel",
    text: "Creative-led campaigns that sell new collections and trends.",
    icon: "hanger",
  },
  {
    title: "Lifestyle & Consumer Products",
    text: "Turning product discovery into purchases through compelling creatives and targeted campaigns.",
    icon: "spark",
  },
];

export function CategoryIcon({ name }) {
  const props = {
    viewBox: "0 0 24 24",
    fill: "none",
    "aria-hidden": true,
  };

  if (name === "bag") {
    return (
      <svg {...props}>
        <path d="M6.5 8.5h11l-.8 10.2a1.5 1.5 0 0 1-1.5 1.3H8.8a1.5 1.5 0 0 1-1.5-1.3L6.5 8.5Z" stroke="currentColor" strokeWidth="1.8" />
        <path d="M9 8.5V7a3 3 0 0 1 6 0v1.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    );
  }

  if (name === "cup") {
    return (
      <svg {...props}>
        <path d="M7 8.5h8.2v5.2a3.4 3.4 0 0 1-3.4 3.4H10A3 3 0 0 1 7 14.1V8.5Z" stroke="currentColor" strokeWidth="1.8" />
        <path d="M15.2 10H17a2 2 0 0 1 0 4h-1.6M8 20.5h8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    );
  }

  if (name === "heart") {
    return (
      <svg {...props}>
        <path d="M12 19.2s-6.2-3.8-6.2-8.1A3.4 3.4 0 0 1 12 8.6a3.4 3.4 0 0 1 6.2 2.5c0 4.3-6.2 8.1-6.2 8.1Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      </svg>
    );
  }

  if (name === "hanger") {
    return (
      <svg {...props}>
        <path d="M12 7.2a1.6 1.6 0 1 0-1.5-2.2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M12 7.2 4.8 13.2a1.6 1.6 0 0 0 1 2.8h12.4a1.6 1.6 0 0 0 1-2.8L12 7.2Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      </svg>
    );
  }

  return (
    <svg {...props}>
      <path d="M12 3.8 13.2 8l4.3 1.2L13.2 10.4 12 14.6 10.8 10.4 6.5 9.2 10.8 8 12 3.8Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M17.2 14.2 17.8 16l1.8.6-1.8.6-.6 1.8-.6-1.8-1.8-.6 1.8-.6.6-1.8Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  );
}

const brands = [
  { name: "Zam Zam", logo: zamZamLogo },
  { name: "Rio Grande", logo: rioGrandeLogo },
  { name: "Ears Lovingly", logo: earsLogoImage },
  { name: "Drip", logo: dripLogo },
  { name: "Vee Vee", logo: veeVeeLogo },
];

const faqs = [
  {
    question: "What does GrowBrandz will do for D2C Brands??",
    answer:
      "GrowBrandz is an end-to-end D2C marketing agency that helps brands grow their online business. From market research and product photography to website development, social media marketing, ad management, and retargeting, we provide complete marketing solutions to help D2C brands increase sales and generate revenue.",
  },
  {
    question: "How long does it take to see results?",
    answer:
      "Early signals often show in 4 to 6 weeks. Steady growth takes longer because ad platforms need time to learn who buys from you.",
  },
  {
    question: "How much should I spend on D2C Meta ads each month?",
    answer:
      "Enough to get steady orders. Meta's ad system needs around 50 results a week for each ad set to settle, so your budget depends on what an order costs you. We work out the number after reviewing yours.",
  },
  {
    question: "What is the difference between D2C marketing and ecommerce marketing?",
    answer:
      "D2C marketing sells your own products from your own store. Ecommerce marketing is wider and also covers marketplaces like Amazon, Flipkart, and Meesho.",
  },
  {
    question: "How much does D2C marketing cost in India?",
    answer:
      "Marketing for D2C brands has two costs: your ad spend, which you pay to Meta and Google, and our agency fee. Our fee depends on the work you need, and we share a clear quote after the first call.",
  },
 
];

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "GrowBrandz",
  alternateName: "GrowBrandz D2C & Ecommerce Marketing Agency.",
  url: "https://growbrandz.com",
  logo: "https://ik.imagekit.io/growbrandz/GROW%E2%80%A8BRANDZ.svg",
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+91-8012005000",
    contactType: "customer service",
    areaServed: "IN",
    availableLanguage: ["en", "Hindi", "Tamil"],
  },
  sameAs: [
    "https://www.linkedin.com/company/growbrandz",
    "https://growbrandz.com",
    "https://www.instagram.com/grow_brandz",
  ],
};

function D2cPerformance() {
  const [formOpen, setFormOpen] = useState(false);
  const homeData = useSsrPageData("/", getHomeData);
  const story = homeData?.our_story;

  return (
    <>
      <PageSeo
        title="D2C Performance Marketing Agency | GrowBrandz"
        description="GrowBrandz helps D2C brands scale profitably with smarter ads and higher conversion rates, turning ad spend into measurable growth."
        path={PAGE_PATH}
      />
      <Helmet>
        <meta name="robots" content="index, follow" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: faqs.map((item) => ({
                "@type": "Question",
                name: item.question,
                acceptedAnswer: { "@type": "Answer", text: Array.isArray(item.answer) ? item.answer.join(" ") : item.answer },
              })),
            }),
          }}
        />
      </Helmet>

      <main className="d2cPage">
        <section className="container d2cHero servicesHero commonHero">
          <h1>
            D2C Performance Marketing Agency That{" "}
            <span className="word">
              <svg
                className="highlight-shape"
                width="680"
                height="125"
                viewBox="0 0 680 125"
                preserveAspectRatio="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  d="M0 30.8266L680 0V115.176L340 120.542L0 125V30.8266Z"
                  fill="#EC4899"
                />
              </svg>
              <span>Turns Ad Spend Into Sales</span>
            </span>
          </h1>
          <p>
            GrowBrandz is the best D2C performance marketing agency for product
            brands. We find the right buyers, fix what stops them from ordering,
            and show you every sale in plain words.
          </p>
          <div className="d2cHeroActions">
            <button
              type="button"
              className="button1"
              onClick={() => setFormOpen(true)}
            >
              Book a call
            </button>
            <Link className="button2" to={{ hash: "#growth-stories" }}>
              Explore our work
            </Link>
          </div>
          <div className="d2cBrandMarquee">
            <div className="d2cBrandTrack">
              {[0, 1].map((copy) => (
                <ul className="d2cBrands" key={copy} aria-hidden={copy === 1}>
                  {brands.map((brand) => (
                    <li key={`${brand.name}-${copy}`}>
                      <img
                        src={brand.logo}
                        alt={copy === 0 ? `${brand.name} logo` : ""}
                      />
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
          <LottieLoop
            src={() => import("../assets/lotties/services-hero.json")}
            className="commonHeroFloat servicesHeroFloat"
          />
        </section>

        <section className="container d2cReasons">
          <h2>
            Why D2C brands <span>choose</span> GrowBrandz
          </h2>
          <p className="d2cLead">
            You've built a product people want. Now you need marketing that
            turns that demand into consistent sales without eating into your
            margins.
          </p>
          <div className="d2cReasonGrid">
            {reasons.map((item, index) => (
              <article key={item.title}>
                <p>0{index + 1}</p>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        <Divider
          bgColor="#FFF2EC"
          fillColor="#6842EF"
          boxStroke="#FFFFFF"
          gridStroke="#000000"
        />

        <section className="container d2cNeed">
          <h2>Why D2C brands need performance marketing</h2>
          <div className="d2cStats">
            {stats.map((item) => (
              <article key={item.figure}>
                <p className="d2cFigure">{item.figure}</p>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
          <p>
            India's D2C market is expanding rapidly, creating new opportunities
            for brands to reach customers and scale their businesses. But with
            increasing competition and changing consumer behavior, sustainable
            growth requires more than just visibility. Performance marketing
            helps D2C brands reach the right audience, optimize ad spend, and
            turn marketing efforts into measurable sales.
          </p>
          <div className="d2cCtaLine">
            <h3>Ready to turn these growth opportunities into sales?</h3>
            <button
              type="button"
              className="button1"
              onClick={() => setFormOpen(true)}
            >
              Let's talk
            </button>
          </div>
        </section>

        <section className="container d2cServices">
          <h2>Our D2C performance marketing services</h2>
          <p className="d2cLead">
            GrowBrandz's D2C performance marketing covers every step that takes
            a shopper from first view to repeat order.
          </p>
          {services.map((service, index) => (
            <article className="d2cService" key={service.title}>
              <div>
                <p className="d2cIndex">0{index + 1}</p>
                <h3>{service.title}</h3>
              </div>
              <div>
                <p>{service.text}</p>
                <ul>
                  {service.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                {service.to ? (
                  <Link className="d2cExploreSoon" to={service.to}>
                    {service.button}
                  </Link>
                ) : (
                  <span className="d2cExploreSoon">
                    {service.button}
                    <span className="soonBadge">Coming soon</span>
                  </span>
                )}
              </div>
            </article>
          ))}
        </section>

        <Divider
          bgColor="#FFF2EC"
          fillColor="#6842EF"
          boxStroke="#FFFFFF"
          gridStroke="#000000"
        />

        <section className="container d2cSteps">
          <h2>How GrowBrandz helps your D2C brand grow</h2>
          <p className="d2cLead">From first call to steady sales in 5 steps.</p>
          <ol>
            {steps.map((step, index) => (
              <li key={step.title}>
                <p className="d2cIndex">0{index + 1}</p>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="container d2cCall">
          <h2>Ready to find what is slowing your D2C sales?</h2>
          <p>
            Book a 30-minute call. Bring your store link and ad numbers. We
            will tell you what we would fix first.
          </p>
          <button
            type="button"
            className="button1"
            onClick={() => setFormOpen(true)}
          >
            Book a call
          </button>
        </section>

        <section className="container d2cCategories">
          <h2>Our D2C brand marketing for every category</h2>
          <p className="d2cLead">
            We understand that every category has different buyers, buying
            habits, and growth challenges. Our performance marketing approach
            adapts to what works for your category.
          </p>
          <div className="d2cCategoryGrid">
            {categories.map((item) => (
              <article key={item.title}>
                <span className="d2cCategoryIcon">
                  <CategoryIcon name={item.icon} />
                </span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        <GrowthStories />

        <Divider
          bgColor="#FFD703"
          fillColor="#FFF2EC"
          boxStroke="#000000"
          gridStroke="#FFFFFF"
        />

        <JaferSection story={story} onBook={() => setFormOpen(true)} />

        <Divider
          bgColor="#EC4899"
          fillColor="#FFD703"
          boxStroke="#000000"
          gridStroke="#000000"
        />

        <ServiceFaq title="Questions D2C founders ask us" items={faqs} />
      </main>
      <ContactFormModal open={formOpen} onClose={() => setFormOpen(false)} />
    </>
  );
}

export default D2cPerformance;
