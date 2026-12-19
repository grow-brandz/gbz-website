import { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import LottieLoop from "../components/lottiecomp";
import ContactFormModal from "../components/contactFormModal";
import { PageSeo } from "../components/PageSeo";
import { getHomeData } from "../services/api";
import { useSsrPageData } from "../hooks/useSsrPageData";
import { StoryShowcase } from "./d2c-performance-marketing.jsx";
import Divider from "../components/divider";
import ewdHeroDesktop from "../assets/img/ecommerce/ewd-hero-desktop.jpg";
import ewdHeroPhone from "../assets/img/ecommerce/ewd-hero-phone.jpg";
import beautyProducts from "../assets/img/ecommerce/beauty-products.jpg";
import fashionRack from "../assets/img/ecommerce/fashion-rack.jpg";
import fashionHero from "../assets/img/ecommerce/fashion-hero.jpg";
import productListing from "../assets/img/ecommerce/product-listing.jpg";
import checkoutMobile from "../assets/img/ecommerce/checkout-mobile.jpg";
import electronics from "../assets/img/ecommerce/electronics.jpg";
import platformChoice from "../assets/img/ecommerce/ewd-platform-choice.jpg";
import razorpayLogo from "../assets/img/razorpay.png";
import paytmLogo from "../assets/img/paytm.png";
import cashfreeLogo from "../assets/img/cashfree.png";
import shiprocketLogo from "../assets/img/shiprocket.png";
import googlepayLogo from "../assets/img/googlepay.png";
import payuLogo from "../assets/img/payu.png";
import zamZamLogo from "../assets/brands/zam-zam.png";
import rioGrandeLogo from "../assets/brands/rio-grande.png";
import earsLogoImage from "../assets/brands/ears-lovingly.png";
import dripLogo from "../assets/brands/drip.png";
import veeVeeLogo from "../assets/brands/vee-vee.png";
import "./ecommerce-marketing.css";
import "./ecommerce-website-development.css";

const clientBrands = [
  { name: "Zam Zam", logo: zamZamLogo },
  { name: "Rio Grande", logo: rioGrandeLogo },
  { name: "Ears Lovingly", logo: earsLogoImage },
  { name: "Drip", logo: dripLogo },
  { name: "Vee Vee", logo: veeVeeLogo },
];

function Icon({ children }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

const PAGE_PATH = "/ecommerce-website-development";

const includes = [
  {
    title: "Store design and user experience",
    text: "How your store looks and feels, from the home page to the product pages and the cart. Good ecommerce web design services make products easy to find and the next step obvious, especially on a mobile device.",
    tone: "tall",
    image: fashionHero,
    icon: (
      <Icon>
        <rect x="4" y="5" width="16" height="14" rx="2" />
        <path d="M4 9h16M8 13h4" />
      </Icon>
    ),
  },
  {
    title: "Store development and admin",
    text: "The code and tools behind the design. This covers your product catalogue, search and filters, discount codes, order management and a simple admin panel you can run yourself.",
    tone: "yellow",
    image: productListing,
    icon: (
      <Icon>
        <path d="M8 8l-4 4 4 4M16 8l4 4-4 4" />
      </Icon>
    ),
  },
  {
    title: "Payments, shipping and integrations",
    text: "UPI, cards and cash on delivery are connected, along with your courier partners, GST invoices and the tools you already use. Orders then move from checkout to doorstep without manual work.",
    tone: "pink",
    image: checkoutMobile,
    icon: (
      <Icon>
        <rect x="3" y="6" width="18" height="12" rx="2" />
        <path d="M3 10h18M7 15h4" />
      </Icon>
    ),
  },
  {
    title: "Testing, launch and support",
    text: "Every page, payment, and device is checked before launch. After that, the store is handed over, and we stay available if something needs fixing.",
    tone: "span2",
    icon: (
      <Icon>
        <path d="M8 12l2.5 2.5L16 9" />
        <circle cx="12" cy="12" r="8" />
      </Icon>
    ),
  },
];

const services = [
  {
    title: "New store development",
    text: "Build a new online store from scratch, from the first design to the day it goes live.",
    icon: (
      <Icon>
        <path d="M6 9h12l-1 10H7L6 9z" />
        <path d="M9 9V7a3 3 0 0 1 6 0v2" />
      </Icon>
    ),
  },
  {
    title: "Store redesign",
    text: "Give an older store a cleaner look and an easier path to checkout, without losing what already works.",
    icon: (
      <Icon>
        <path d="M4 12a8 8 0 0 1 13.5-5.8" />
        <path d="M16 4v4h-4" />
        <path d="M20 12a8 8 0 0 1-13.5 5.8" />
        <path d="M8 20v-4h4" />
      </Icon>
    ),
  },
  {
    title: "Platform migration",
    text: "Move your store to a better platform, with your products, customers, and Google rankings carried across with care.",
    icon: (
      <Icon>
        <path d="M4 7h7v10H4z" />
        <path d="M13 12h6" />
        <path d="M16 9l3 3-3 3" />
      </Icon>
    ),
  },
  {
    title: "Custom features and integrations",
    text: "Add what your store is missing, such as subscriptions, bundles, size guides, loyalty points, or links to your inventory and shipping tools.",
    icon: (
      <Icon>
        <path d="M12 4v16M4 12h16" />
        <circle cx="12" cy="12" r="8" />
      </Icon>
    ),
  },
  {
    title: "Speed and conversion fixes",
    text: "Find what slows your store down or makes shoppers leave, then fix the pages and steps that matter most.",
    icon: (
      <Icon>
        <path d="M5 16a7 7 0 1 1 14 0" />
        <path d="M12 13l3-3" />
      </Icon>
    ),
  },
  {
    title: "Store care and support",
    text: "Monthly help to keep your store updated, secure, and running smoothly, so a small issue never costs you a sale.",
    icon: (
      <Icon>
        <path d="M12 4l7 3v5c0 4.2-2.8 6.8-7 8-4.2-1.2-7-3.8-7-8V7l7-3z" />
      </Icon>
    ),
  },
];

const reasons = [
  {
    title: "Built by a marketing team",
    text: "GrowBrandz also runs ads, search, and messages for top ecommerce brands in India. Your store is built by people who know how visitors arrive and what makes them buy, and pages are planned around what shoppers click, not just how they look.",
  },
  {
    title: "Product pages ready for Google and AI search",
    text: "Clean page structure, complete product details, and the right markup help your products show up in Google and in AI search like ChatGPT, Claude, Perplexity and more. This is set up while the store is built, not added later.",
  },
  {
    title: "Fast and smooth on every device",
    text: "Most shoppers browse on a mobile device, so every page is built mobile first and tested on different screens and slower networks. A fast store also keeps visitors from leaving before they see your product.",
  },
  {
    title: "A checkout made for Indian shoppers",
    text: "UPI, cards, wallets, and cash on delivery sit in a short checkout with PIN code checks, so shoppers do not give up halfway.",
  },
  {
    title: "Tracking ready for marketing from day one",
    text: "Your analytics and ad tracking are set up before launch, so from the first order you can see where your buyers came from.",
  },
  {
    title: "You own your store and its code",
    text: "The store, the domain, and the code all belong to you from the first day, so changing partners later never means starting over.",
  },
];

const platforms = [
  {
    title: "Hosted store platforms",
    text: "Platforms like Shopify look after the technical side for you. They suit most D2C brands that want to launch quickly and keep the store easy to manage.",
  },
  {
    title: "WordPress with WooCommerce",
    text: "A good fit if you already run a WordPress site or want full control over content and features. It needs more care with hosting, updates, and speed.",
  },
  {
    title: "Custom-built stores",
    text: "Best for stores with unusual needs, such as complex pricing, many product options, or links to your own systems. It takes longer to build and needs more upkeep.",
  },
];

const phases = [
  {
    range: "1–2",
    title: "Plan and design",
    text: "We agree on what the store needs and map out the pages. Then you get design samples for the home page, a product page, and the checkout, and you approve a direction before any building starts.",
  },
  {
    range: "3–5",
    title: "Build and connect",
    text: "The store is built on a private link that you can open at any time. Products, payments, shipping, and tracking are connected as we go, and you can review progress every week.",
  },
  {
    range: "6",
    title: "Test and go live",
    text: "Every page, payment, and device is tested, and your team is shown how the admin works. The store then goes live on a day you choose, and you receive the logins and files on the same day.",
  },
];

const categories = [
  {
    title: "FMCG & Consumer Brands",
    text: "Bundles, pack sizes and easy reordering for products that customers buy again and again.",
  },
  {
    title: "Food & Beverage",
    text: "Pin code checks for delivery, subscriptions, and clear details on ingredients and shelf life.",
  },
  {
    title: "Health & Wellness",
    text: "Clear product information, trust signals and wording that stays within the advertising rules for health claims.",
  },
  {
    title: "Fashion & Apparel",
    text: "Size guides, clear returns information and image galleries that show fit and fabric.",
  },
  {
    title: "Lifestyle & Consumer Products",
    text: "Gift options, collections, and product pages that show the item in real use.",
  },
];

const inactiveFaqIcon = `
  <svg width="44" height="44" viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect width="44" height="44" rx="22" fill="#EFECFD"/>
  <path d="M16 19L22 25L28 19" stroke="#EC4899" strokeWidth="2" strokeLinecap="round" stroke-linejoin="round"/>
  </svg>
`;

const activeFaqIcon = `
  <svg width="44" height="44" viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect width="44" height="44" rx="22" fill="#6842EF"/>
  <path d="M16 19L22 25L28 19" stroke="#EFECFD" strokeWidth="2" strokeLinecap="round" stroke-linejoin="round"/>
  </svg>
`;

const faqs = [
  {
    question: "What is ecommerce website development and what does it include?",
    answer:
      "Ecommerce website development, also called ecommerce web development, is the work of building an online store where customers can browse, pay, and place orders. Ecommerce web development services usually cover the design, the store's code and admin, payment and shipping connections, and testing before launch.",
  },
  {
    question: "How much does ecommerce website development cost in India?",
    answer:
      "The cost depends on three things: the platform, how custom the design is, and how many features you need. GrowBrandz gives you a written scope and quote after a short call.",
  },
  {
    question: "How long does it take to build an ecommerce website?",
    answer:
      "A typical store takes about six weeks from the first call to launch. A larger catalogue, custom features or a platform move can add time, and a clear plan with dates is agreed at the start.",
  },
  {
    question: "Which platform is best for an Indian online store?",
    answer:
      "For most D2C brands, a hosted platform such as Shopify is the easiest way to launch and manage a store. WooCommerce suits brands that already use WordPress, and a custom build suits stores with unusual needs. The best choice depends on your products, your team and how fast you plan to grow.",
  },
  {
    question: "Can you move my store without losing my Google rankings?",
    answer:
      "Yes, if the move is planned properly. Old page addresses are matched to the new ones, redirects are set up, and rankings are checked after the move. Some small movement is normal in the first few weeks.",
  },
  {
    question: "Will my store work well on mobile?",
    answer:
      "Yes, stores are designed for phones first, then adapted for larger screens, and tested on different devices and networks before launch.",
  },
  {
    question: "Are my customers' data and payments safe on my store?",
    answer:
      "Payments are handled by established payment gateways, so card details do not sit on your own server. Your store also gets an SSL certificate, regular backups, and security updates.",
  },
  {
    question: "Do you offer support after launch?",
    answer:
      "Yes, after launch there is a support window for fixes, and you can continue with monthly care for updates, security, and improvements.",
  },
  {
    question: "Do I need my own store if I sell on marketplaces?",
    answer:
      "Marketplaces bring buyers, but you do not own the customer or the data. Your own store lets you build your brand, keep customer details, and run your own offers, and many brands use both.",
  },
  {
    question: "Can you add features to my existing store?",
    answer:
      "Yes, common additions include subscriptions, bundles, size guides, loyalty points, and links to inventory or shipping tools. We first check how your store was built, so new features do not slow it down.",
  },
];

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "GrowBrandz",
  alternateName: "GrowBrandz D2C & Ecommerce Marketing Agency",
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

function useEwdReveal() {
  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll(".ewdPage .ewdReveal"));
    if (!nodes.length) return undefined;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      nodes.forEach((node) => node.classList.add("isVisible"));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("isVisible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -8% 0px" }
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);
}

const integrationPartners = [
  { name: "Razorpay", logo: razorpayLogo },
  { name: "Paytm", logo: paytmLogo },
  { name: "Cashfree", logo: cashfreeLogo },
  { name: "Shiprocket", logo: shiprocketLogo },
  { name: "Google Pay", logo: googlepayLogo },
  { name: "PayU", logo: payuLogo },
];

function EcommerceWebsite() {
  const [activeIndex, setActiveIndex] = useState(null);
  const [formOpen, setFormOpen] = useState(false);
  const homeData = useSsrPageData("/", getHomeData);
  const story = homeData?.our_story;
  const openForm = () => setFormOpen(true);
  useEwdReveal();

  return (
    <>
      <PageSeo
        title="Ecommerce Website Development Company in India | GrowBrandz"
        description="GrowBrandz is an ecommerce website development company in India. We build fast online stores with UPI, COD, SEO, and tracking set up from day one."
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
                acceptedAnswer: { "@type": "Answer", text: item.answer },
              })),
            }),
          }}
        />
      </Helmet>

      <main className="ewdPage">
        <section className="container ewdHero">
          <div className="ewdHeroGrid">
            <div className="ewdHeroCopy">
              <h1 className="ewdHeroTitle">
                <span>Ecommerce Website Development</span>
                <span>Company in India for</span>
                <span className="ewdMark">Stores Built to Sell</span>
              </h1>
              <p className="ewdHeroLead">
                <span>GrowBrandz is an ecommerce website development company</span>
                <span>
                  in India. We design and build stores with the checkout,
                </span>
                <span>
                  speed, and tracking that an Indian brand needs from day one.
                </span>
              </p>
              <div className="ewdHeroActions">
                <button type="button" className="button1" onClick={openForm}>
                  Book a call
                </button>
                <Link className="button2" to={{ hash: "#growth-stories" }}>
                  Explore our work
                </Link>
              </div>
            </div>

            <div className="ewdHeroStage" aria-hidden="false">
              <figure className="ewdHeroDesktop">
                <img
                  src={ewdHeroDesktop}
                  alt="Desktop ecommerce website mockup showing fashion, beauty, and lifestyle product collections"
                  width={960}
                  height={540}
                  loading="eager"
                  decoding="async"
                  fetchPriority="high"
                />
              </figure>
              <figure className="ewdHeroPhone">
                <img
                  src={ewdHeroPhone}
                  alt="Smartphone shopping app showing a multi-category ecommerce storefront"
                  width={360}
                  height={640}
                  loading="eager"
                  decoding="async"
                />
              </figure>
              <figure className="ewdHeroProduct">
                <img
                  src={beautyProducts}
                  alt="Premium beauty product photography"
                  width={420}
                  height={420}
                  loading="eager"
                  decoding="async"
                />
              </figure>
            </div>
          </div>
          <div className="d2cBrandMarquee" style={{ margin: "2rem auto 0" }}>
            <div className="d2cBrandTrack">
              {[0, 1].map((copy) => (
                <ul className="d2cBrands" key={copy} aria-hidden={copy === 1}>
                  {clientBrands.map((brand) => (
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
        </section>

        <section className="ewdCaps">
          <div className="container">
            <div className="ewdCapsHead ewdReveal">
              <h2>What our ecommerce website development includes</h2>
              <p className="ewdLead">
                Ecommerce website development is everything that goes into
                building an online store that people can find, trust, and buy
                from. Most projects are made up of four parts.
              </p>
            </div>
            <div className="ewdCapsMosaic">
              {includes.map((item, index) => (
                <article
                  key={item.title}
                  className={`ewdCap ${item.tone} ${item.image ? "hasMedia" : ""} ewdReveal ewdDelay${index % 3}`.trim()}
                >
                  {item.image ? (
                    <div className="ewdCapShot" aria-hidden="true">
                      <img src={item.image} alt="" loading="lazy" decoding="async" />
                    </div>
                  ) : null}
                  <div className="ewdCapBody">
                    <span className="ewdCapIcon">{item.icon}</span>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="ewdServices">
          <div className="container">
            <div className="ewdServicesHead ewdReveal">
              <h2>Our ecommerce website development services</h2>
              <p className="ewdLead">
                Whether you are starting fresh or fixing a store you already
                have, these are the ecommerce website development services
                GrowBrandz offers.
              </p>
            </div>
            <div className="ewdServiceRows">
              {services.map((service, index) => (
                <article
                  key={service.title}
                  className={`ewdServiceRow ewdReveal ewdDelay${index % 3}`}
                >
                  <span>{service.icon}</span>
                  <div>
                    <h3>{service.title}</h3>
                    <p>{service.text}</p>
                  </div>
                </article>
              ))}
            </div>
            <div className="ewdServicesCta ewdReveal">
              <div className="ewdServicesCtaCopy">
                <h3>Starting fresh or fixing a store you already have?</h3>
                <p>
                  Tell us what you need, and we will share the right next step
                  for your ecommerce store.
                </p>
              </div>
              <button type="button" className="button1" onClick={openForm}>
                Book a call
              </button>
            </div>
          </div>
        </section>

        <section className="ewdWhy">
          <div className="container ewdWhyInner">
            <div className="ewdWhySticky ewdReveal">
              <h2>Why GrowBrandz stands out from other ecommerce website companies</h2>
              <p className="ewdLead">
                Every ecommerce website development agency says it has an expert
                team and delivers on time. Here is what is actually different
                about working with GrowBrandz.
              </p>
              <div className="ewdWhyCollage">
                <figure>
                  <img
                    src={fashionRack}
                    alt="Fashion products styled for an online store"
                    width={480}
                    height={640}
                    loading="lazy"
                    decoding="async"
                  />
                </figure>
                <figure>
                  <img
                    src={beautyProducts}
                    alt="Beauty product flat lay for ecommerce"
                    width={320}
                    height={320}
                    loading="lazy"
                    decoding="async"
                  />
                </figure>
                <figure>
                  <img
                    src={electronics}
                    alt="Electronics product showcase"
                    width={320}
                    height={320}
                    loading="lazy"
                    decoding="async"
                  />
                </figure>
              </div>
            </div>
            <div className="ewdWhyList">
              {reasons.map((item, index) => (
                <article
                  key={item.title}
                  className={`ewdWhyItem ewdReveal ewdDelay${index % 3}`}
                >
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="container ewdTech">
          <div className="ewdSectionHead ewdReveal">
            <h2>Which platform fits your store?</h2>
            <p className="ewdLead">
              The right platform depends on your products, your team, and how
              fast you want to grow. Here is a plain guide to the three common
              routes.
            </p>
          </div>
          <div className="ewdPlatforms">
            {platforms.map((item, index) => (
              <article
                key={item.title}
                className={`ewdPlatform ewdReveal ewdDelay${index % 3}`}
              >
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="ewdFinal">
          <div className="container ewdFinalInner ewdReveal">
            <div>
              <h2>Not sure which to pick?</h2>
              <p>
                Tell us what you sell, whether you have a store today, and when
                you would like to launch. GrowBrandz will reply with the
                platform we would suggest, the pages your store needs and a
                realistic timeline.
              </p>
              <button type="button" className="button2" onClick={openForm}>
                Book a call
              </button>
            </div>
            <figure className="ewdFinalArt">
              <img
                src={platformChoice}
                alt="Two people reviewing an ecommerce store design on a laptop"
                width={720}
                height={540}
                loading="lazy"
                decoding="async"
              />
            </figure>
          </div>
        </section>

        <section className="ewdProcess">
          <div className="container">
            <div className="ewdProcessHead ewdReveal">
              <h2>From first call to launch day</h2>
              <p className="ewdLead">
                Most stores launch in about six weeks, though the exact time
                depends on how many products and features you need. Here is how
                it usually goes.
              </p>
            </div>
            <ol className="ewdJourney">
              {phases.map((step, index) => (
                <li
                  key={step.title}
                  className={`ewdJourneyItem ewdReveal ewdDelay${index % 3}`}
                >
                  <div className="ewdJourneyMark" aria-hidden="true">
                    <span>Weeks</span>
                    <strong>{step.range}</strong>
                  </div>
                  <div className="ewdJourneyCopy">
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="ewdTools">
          <div className="container">
            <div className="ewdToolsFrame">
              <div className="ewdToolsVisual">
                <div className="ewdToolsFlow" aria-hidden="true">
                  <span className="ewdToolsStep">
                    <Icon>
                      <path d="M6 8h12l1 12H5L6 8z" />
                      <path d="M9 8V6a3 3 0 0 1 6 0v2" />
                    </Icon>
                  </span>
                  <span className="ewdToolsWire" />
                  <span className="ewdToolsStep isAccent">
                    <Icon>
                      <rect x="3" y="6" width="18" height="12" rx="2" />
                      <path d="M3 10h18" />
                      <path d="M7 14h4" />
                    </Icon>
                  </span>
                  <span className="ewdToolsWire" />
                  <span className="ewdToolsStep isPink">
                    <Icon>
                      <path d="M3 7h11v9H3z" />
                      <path d="M14 10h4l3 3v3h-7z" />
                      <circle cx="7.5" cy="18" r="1.6" />
                      <circle cx="17.5" cy="18" r="1.6" />
                    </Icon>
                  </span>
                </div>
                <div className="ewdToolsDock">
                  {integrationPartners.map((partner) => (
                    <div key={partner.name} className="ewdToolsLogo">
                      <img src={partner.logo} alt={partner.name} loading="lazy" />
                    </div>
                  ))}
                </div>
              </div>
              <div className="ewdToolsCopy">
                <h2>Connected to the payment and shipping tools you already use</h2>
                <button type="button" className="button1" onClick={openForm}>
                  Book a call
                </button>
              </div>
            </div>
          </div>
        </section>

        <section className="container ewdTech">
          <div className="ewdSectionHead ewdReveal">
            <h2>Stores built for your category</h2>
            <p className="ewdLead">
              Shoppers in different categories look for different things, so
              each store is planned around what your buyers need.
            </p>
          </div>
          <div className="ewdCats">
            {categories.map((item, index) => (
              <article
                key={item.title}
                className={`ewdCat ewdReveal ewdDelay${index % 3}`}
              >
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="container ewdStories" id="growth-stories">
          <div className="ewdSectionHead ewdReveal">
            <h2>Explore our growth stories</h2>
          </div>
          <StoryShowcase />
        </section>

        <section className="ceoSection">
          <div className="container row">
            <div className="imageSide">
              <img
                className="homeceoFloat1"
                src="https://ik.imagekit.io/growbrandz/homeabout1.png"
                alt="Creative elements representing ecommerce store building"
              />
              {story?.linkedin_id?.url ? (
                <a
                  href={story.linkedin_id.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img
                    className="homeceoImage"
                    src="https://ik.imagekit.io/growbrandz/tr:f-auto/ceoImage.png"
                    alt={story?.team_member_name || "Jafer, Chief executive officer"}
                  />
                </a>
              ) : (
                <img
                  className="homeceoImage"
                  src="https://ik.imagekit.io/growbrandz/tr:f-auto/ceoImage.png"
                  alt={story?.team_member_name || "Jafer, Chief executive officer"}
                />
              )}
              <LottieLoop
                src={() => import("../assets/lotties/right-arrow.json")}
                className="homeceoFloat2"
              />
            </div>
            <div className="contentSide">
              <div className="ceoHeading">
                {story?.heading ||
                  "We are passionate about creative ideas that actually make sense."}
              </div>
              <p>
                {story?.paragraph ||
                  "Growbrandz was built with one clear belief. Creativity should solve real business problems. After working closely with founders and fast growing D2C brands, we saw a gap between beautiful work and work that truly drives digital sales growth. So we built a team that thinks in strategy, performance, and long term ecommerce revenue growth, not just visuals. We partner closely with brands, understand their goals deeply, and work as an extension of their team to help them scale with clarity and confidence."}
              </p>
              <button type="button" className="button2" onClick={openForm}>
                Let&apos;s talk
              </button>
            </div>
          </div>
          <img
            className="homeceoExtra1"
            src="https://ik.imagekit.io/growbrandz/tr:f-auto/ceo1.png"
            alt="Ecommerce store design and development visual element"
          />
          <img
            className="homeceoExtra2"
            src="https://ik.imagekit.io/growbrandz/tr:f-auto/ceo2.png"
            alt="Online store pages planned for product sales"
          />
          <img
            className="homeceoExtra3"
            src="https://ik.imagekit.io/growbrandz/tr:f-auto/ceo3.png"
            alt="Design process behind an ecommerce website"
          />
          <img
            className="homeceoExtra4"
            src="https://ik.imagekit.io/growbrandz/tr:f-auto/ceo4.png"
            alt="Checkout and product page planning for an online store"
          />
          <img
            className="homeceoExtra5"
            src="https://ik.imagekit.io/growbrandz/tr:f-auto/ceo5.png"
            alt="Team working on an ecommerce website launch"
          />
        </section>

        <Divider
          bgColor="#EC4899"
          fillColor="#FFD703"
          boxStroke="#000000"
          gridStroke="#000000"
        />

        <section className="homeFAQ">
          <h2>Ecommerce website development questions founders ask</h2>
          <div className="FAQ">
            {faqs.map((item, index) => (
              <div
                key={item.question}
                className={`faqItem ${activeIndex === index ? "open" : ""}`}
                onClick={() =>
                  setActiveIndex(activeIndex === index ? null : index)
                }
              >
                <div className="faqQuestion">
                  {item.question}
                  <div
                    className={`faqIcon ${activeIndex === index ? "rotate" : ""}`}
                    dangerouslySetInnerHTML={{
                      __html:
                        activeIndex === index ? activeFaqIcon : inactiveFaqIcon,
                    }}
                  />
                </div>
                {activeIndex === index && (
                  <p className="faqAnswer">{item.answer}</p>
                )}
              </div>
            ))}
          </div>
        </section>
      </main>
      <ContactFormModal open={formOpen} onClose={() => setFormOpen(false)} />
    </>
  );
}

export default EcommerceWebsite;
