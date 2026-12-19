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
import shopPhoneStore from "../assets/img/shopify/shop-phone-store.jpg";
import shopDesktopStore from "../assets/img/shopify/shop-desktop-store.jpg";
import beautyProducts from "../assets/img/shopify/beauty-products.jpg";
import lifestyleShop from "../assets/img/shopify/lifestyle-shop.jpg";
import shopAfterLaunch from "../assets/img/shopify/shop-after-launch.jpg";
import zamZamLogo from "../assets/brands/zam-zam.png";
import rioGrandeLogo from "../assets/brands/rio-grande.png";
import earsLogoImage from "../assets/brands/ears-lovingly.png";
import dripLogo from "../assets/brands/drip.png";
import veeVeeLogo from "../assets/brands/vee-vee.png";
import "./ecommerce-marketing.css";
import "./shopify-website-development.css";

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

const PAGE_PATH = "/shopify-website-development";

const storeTypes = [
  {
    title: "Customised Shopify theme",
    text: "Start with a proven Shopify theme and customise its colours, fonts, product pages, and collections to match your brand. A good choice if you are launching your first online store.",
    timeline: "3-4 weeks",
  },
  {
    title: "Shopify theme with essential apps",
    text: "Add apps for customer reviews, product bundles, subscriptions, and COD verification. We select and test the apps your store actually needs, without adding unnecessary features.",
    timeline: "4-6 weeks",
  },
  {
    title: "Custom Shopify development",
    text: "Need something beyond standard themes and apps? We build custom sections, product layouts, and additional features to match your business requirements.",
    timeline: "6-10 weeks",
  },
  {
    title: "Fully custom Shopify storefront",
    text: "Get a storefront designed around your brand, product catalogue, and shopping experience. This approach is suitable for businesses with more complex design and functionality requirements.",
    timeline: "10 weeks or more",
  },
];

const indiaSetup = [
  {
    title: "UPI, cards, and wallet payments",
    text: "Connect payment gateways such as Razorpay, Paytm, and Cashfree to accept UPI, debit cards, credit cards, and supported wallets. We test the payment flow to make sure customers can complete their purchases without unnecessary steps.",
    icon: (
      <Icon>
        <rect x="3" y="6" width="18" height="12" rx="2" />
        <path d="M3 10h18" />
      </Icon>
    ),
  },
  {
    title: "Cash on delivery with order verification",
    text: "Give customers the option to pay when their orders arrive. We can integrate COD verification tools with OTP confirmation and other checks to help reduce fake orders and unnecessary returns.",
    icon: (
      <Icon>
        <path d="M6 9h12l-1 10H7L6 9z" />
        <path d="M9 9V7a3 3 0 0 1 6 0v2" />
      </Icon>
    ),
  },
  {
    title: "GST and invoice configuration",
    text: "Set up your product tax settings and invoice generation based on your business requirements, making order and tax records easier to manage.",
    icon: (
      <Icon>
        <path d="M4 7h16v10H4z" />
        <path d="M8 7V5h8v2" />
      </Icon>
    ),
  },
  {
    title: "Shipping and delivery integration",
    text: "Connect courier platforms such as Shiprocket and other supported delivery partners. Customers can check delivery availability, receive tracking updates, and follow their orders after purchase.",
    icon: (
      <Icon>
        <path d="M4 16l5-5 3 3 8-8" />
        <path d="M14 6h6v6" />
      </Icon>
    ),
  },
  {
    title: "Address and PIN code validation",
    text: "Help customers enter complete delivery details during checkout. PIN code serviceability checks and address validation can reduce avoidable delivery issues.",
    icon: (
      <Icon>
        <circle cx="11" cy="11" r="7" />
        <path d="M20 20l-3.5-3.5" />
      </Icon>
    ),
  },
];

const services = [
  {
    title: "Shopify store development",
    text: "Launch a new Shopify store with your product catalogue, collections, payment gateways, shipping options, and essential store settings configured before launch.",
    tone: "wide",
    icon: (
      <Icon>
        <path d="M6 9h12l-1 10H7L6 9z" />
        <path d="M9 9V7a3 3 0 0 1 6 0v2" />
      </Icon>
    ),
  },
  {
    title: "Shopify website design",
    text: "Create a store that reflects your brand and makes shopping simple. We design homepages, product pages, collection pages, and other important sections with mobile shoppers in mind.",
    tone: "tall",
    icon: (
      <Icon>
        <path d="M5 16l4-8 3 5 2-3 5 6" />
        <path d="M4 19h16" />
      </Icon>
    ),
  },
  {
    title: "Shopify store migration",
    text: "Moving from WooCommerce, Wix, Magento, or another platform? We help transfer your products, customer information, and important website data while planning URL redirects to protect your existing search visibility.",
    tone: "",
    icon: (
      <Icon>
        <path d="M4 7h7v10H4z" />
        <path d="M13 12h6" />
        <path d="M16 9l3 3-3 3" />
      </Icon>
    ),
  },
  {
    title: "Shopify theme customization",
    text: "Make your existing Shopify theme work better for your business. We customise layouts, sections, navigation, and product pages to match your requirements.",
    tone: "accent",
    icon: (
      <Icon>
        <path d="M4 6h16v12H4z" />
        <path d="M8 6V4h8v2" />
      </Icon>
    ),
  },
  {
    title: "Shopify apps and custom features",
    text: "Need product reviews, subscriptions, loyalty programmes, or other features? We integrate suitable Shopify apps or develop custom functionality when existing apps do not meet your needs.",
    tone: "soft",
    icon: (
      <Icon>
        <path d="M12 4v16M4 12h16" />
        <circle cx="12" cy="12" r="8" />
      </Icon>
    ),
  },
  {
    title: "Shopify store optimisation",
    text: "Improve page loading speed, mobile usability, navigation, and checkout experience. We identify issues that make shopping difficult and work on practical improvements.",
    tone: "",
    icon: (
      <Icon>
        <path d="M5 16a7 7 0 1 1 14 0" />
        <path d="M12 13l3-3" />
      </Icon>
    ),
  },
];

const team = [
  {
    title: "Shopify website designers",
    text: "Our designers create the visual layout of your store, including the homepage, product pages, and shopping experience. The focus is on making your brand look consistent and your products easy to explore.",
    icon: (
      <Icon>
        <circle cx="12" cy="8" r="3" />
        <path d="M6 19c1.2-2.6 3.2-4 6-4s4.8 1.4 6 4" />
      </Icon>
    ),
  },
  {
    title: "Shopify website developers",
    text: "Our Shopify web developers bring the designs to life. They handle theme development, custom features, payment integrations, shipping connections, and technical setup.",
    icon: (
      <Icon>
        <path d="M8 8l-4 4 4 4M16 8l4 4-4 4" />
      </Icon>
    ),
  },
  {
    title: "Dedicated project lead",
    text: "You have one point of contact throughout the project. They share progress updates, coordinate tasks, and help you get answers to your questions.",
    icon: (
      <Icon>
        <path d="M12 12a3 3 0 1 0 0-6 3 3 0 0 0 0 6z" />
        <path d="M6 19c1-2.4 3-3.5 6-3.5S17 16.6 18 19" />
        <path d="M18 8h3M19.5 6.5v3" />
      </Icon>
    ),
  },
  {
    title: "Growth marketing support",
    text: "We also consider what happens after launch. Our marketing team checks important SEO elements, analytics, and conversion tracking so your store is better prepared for marketing campaigns.",
    icon: (
      <Icon>
        <path d="M4 16l5-5 3 3 8-8" />
        <path d="M14 6h6v6" />
      </Icon>
    ),
  },
];

const migration = [
  {
    title: "Transfer your important store data",
    text: "We migrate your products, images, customer information, and other supported store data. We also check the transferred information against your existing store.",
  },
  {
    title: "Set up redirects for existing URLs",
    text: "Your old website URLs are mapped to their relevant new Shopify pages. This helps customers find the right products and helps search engines understand the changes.",
  },
  {
    title: "Test before your new store goes live",
    text: "We build and test your Shopify store before switching over. Once the important pages, payments, and checkout are ready and you approve the store, we plan the launch.",
  },
];

const afterLaunch = [
  {
    title: "Week 1 - Order and payment checks",
    text: "We monitor the initial orders and check for payment, checkout, shipping, and tracking issues. Any identified problems are addressed.",
  },
  {
    title: "Weeks 2-3 - Store performance review",
    text: "We review page speed, mobile experience, checkout behaviour, and tracking to identify areas that need improvement.",
  },
  {
    title: "Week 4 - Your next improvement plan",
    text: "You receive a prioritised list of recommended improvements based on the issues identified and opportunities to improve your store.",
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
    question: "What does Shopify website development include?",
    answer:
      "Shopify website development includes designing, building, and setting up your online store. It covers theme customization, product pages, payment gateways, shipping integrations, apps, testing, and launch. You also receive a handover to help you manage your store.",
  },
  {
    question: "How much does Shopify website development cost in India?",
    answer:
      "The cost depends on your store design, required features, integrations, and level of customization. You should also consider ongoing expenses such as your Shopify subscription, payment gateway charges, applicable transaction fees, GST, and paid apps. GrowBrandz provides a project scope and quotation based on your requirements.",
  },
  {
    question: "How long does it take to build a Shopify store?",
    answer:
      "A Shopify store using a customised theme usually takes 3-4 weeks. Stores requiring additional apps may take 4-6 weeks, while custom development can take 6-10 weeks or longer. The final timeline depends on the project scope and requirements.",
  },
  {
    question: "Is Shopify Payments available in India?",
    answer:
      "No. Shopify Payments is currently unavailable to merchants in India. Indian Shopify stores can use supported third-party payment gateways such as Razorpay, PayU, and Cashfree. Additional transaction fees may apply depending on your Shopify plan and payment setup.",
  },
  {
    question: "Do I need a Shopify website designer or developer?",
    answer:
      "A designer focuses on your store's appearance, layout, and shopping experience. A developer handles the technical side, including theme customization, integrations, and custom features. If you need a complete online store, having both skills within one team makes the process easier.",
  },
  {
    question: "Should I hire a Shopify web development agency or a freelancer?",
    answer:
      "A freelancer can be suitable for smaller tasks, such as changing a theme section or fixing a particular issue. A Shopify web development agency is a better option when you need design, development, integrations, testing, and ongoing support together.",
  },
  {
    question: "Is Shopify better than WooCommerce for an Indian D2C brand?",
    answer:
      "Both platforms can work well. Shopify is a good choice if you want a managed ecommerce platform with hosting, security, and updates handled for you. WooCommerce may suit businesses that need more control over their WordPress website and technical setup. The right choice depends on your business requirements.",
  },
  {
    question: "Will I own my Shopify store after development?",
    answer:
      "Yes. Your Shopify store and domain should be registered under your business ownership. Custom code and third-party apps should also have clear ownership and access arrangements. You can work with another development partner whenever you choose.",
  },
  {
    question: "Can you migrate my existing store to Shopify without losing SEO rankings?",
    answer:
      "We plan migrations to minimise SEO impact. This includes mapping old URLs to new pages, setting up 301 redirects, transferring relevant content, and checking important pages after launch. However, no agency can guarantee that rankings will remain exactly the same during a platform migration.",
  },
  {
    question: "Do I need Shopify Plus for my D2C business?",
    answer:
      "Not necessarily. Most growing D2C businesses can start with a standard Shopify plan. Shopify Plus is worth considering when your business needs advanced features, higher-volume operations, or more complex checkout requirements.",
  },
  {
    question: "Do you provide support after my Shopify store goes live?",
    answer:
      "Yes. We review the store during the first 30 days, checking orders, payments, speed, checkout, and tracking. We can also discuss ongoing maintenance and improvement requirements based on your business needs.",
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

function useShopReveal() {
  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll(".shopPage .shopReveal"));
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
      { threshold: 0.16, rootMargin: "0px 0px -8% 0px" }
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);
}

function ShopifyDevelopment() {
  const [activeIndex, setActiveIndex] = useState(null);
  const [formOpen, setFormOpen] = useState(false);
  const homeData = useSsrPageData("/", getHomeData);
  const story = homeData?.our_story;
  const openForm = () => setFormOpen(true);
  useShopReveal();

  return (
    <>
      <PageSeo
        title="Shopify Website Development Agency in India | GrowBrandz"
        description="GrowBrandz is a Shopify website development agency in India. We build D2C stores with UPI, COD, GST, and speed setup from day one."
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

      <main className="shopPage">
        <section className="container shopHero">
          <div className="shopHeroGlow" aria-hidden="true" />
          <div className="shopHeroCopy shopReveal">
            <h1 className="shopHeroTitle">
              <span>Shopify Website Development</span>
              <span>Built for</span>
              <span className="shopMark">UPI, COD, and Mobile Shoppers</span>
            </h1>
            <p className="shopHeroLead">
              <span>
                GrowBrandz is a Shopify website development agency in India.
              </span>
              <span>
                We design and build Shopify stores that match how Indian
              </span>
              <span>
                customers browse, shop, and pay. From your first store to a
              </span>
              <span>
                complete redesign, we help you create an online store that is
              </span>
              <span>easy to use and ready to grow.</span>
            </p>
            <div className="shopHeroActions">
              <button type="button" className="button1" onClick={openForm}>
                Book a call
              </button>
              <Link className="button2" to={{ hash: "#growth-stories" }}>
                Explore our work
              </Link>
            </div>
          </div>

          <div className="shopHeroVisual shopReveal shopRevealDelay1">
            <span className="shopBlob one" aria-hidden="true" />
            <span className="shopBlob two" aria-hidden="true" />
            <figure className="shopHeroDesktop">
              <img
                src={shopDesktopStore}
                alt="Desktop Shopify storefront preview with fashion and beauty products"
                width={960}
                height={540}
                loading="eager"
                decoding="async"
                fetchPriority="high"
              />
            </figure>
            <figure className="shopHeroPhone">
              <img
                src={shopPhoneStore}
                alt="Smartphone showing a modern online shopping store"
                width={360}
                height={640}
                loading="eager"
                decoding="async"
              />
            </figure>
            <figure className="shopHeroProduct">
              <img
                src={beautyProducts}
                alt="Premium beauty product photography for an ecommerce brand"
                width={420}
                height={420}
                loading="lazy"
                decoding="async"
              />
            </figure>
          </div>
          <div className="d2cBrandMarquee" style={{ gridColumn: "1 / -1", margin: "1.5rem auto 0" }}>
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

        <section className="shopTypes">
          <div className="container">
            <div className="shopSectionHead shopReveal">
              <h2>What type of Shopify store does your business need?</h2>
              <p className="shopLead">
                Not every business needs a fully custom Shopify store. The right
                approach depends on your products, features, budget, and
                business goals. Here are four ways we can build your store.
              </p>
            </div>
            <div className="shopTypeRow">
              {storeTypes.map((item, index) => (
                <article
                  key={item.title}
                  className={`shopType shopReveal shopRevealDelay${index % 3}`}
                >
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                  <div className="shopTypeTimeline">
                    <span>Typical timeline:</span>
                    <strong>{item.timeline}</strong>
                  </div>
                </article>
              ))}
            </div>
            <div className="shopServiceCta shopReveal">
              <div>
                <h3>Not sure which option is right for your business?</h3>
                <p>
                  Share your requirements, and we will recommend a practical
                  approach that fits your needs.
                </p>
              </div>
              <button type="button" className="button1" onClick={openForm}>
                Book a call
              </button>
            </div>
          </div>
        </section>

        <section className="shopWhy">
          <div className="container">
            <div className="shopSectionHead shopReveal">
              <h2>Shopify stores designed for the way Indian customers shop</h2>
              <p className="shopLead">
                Indian customers have different payment and delivery
                preferences. Your store should support these needs from the
                beginning. We configure your Shopify store with the right
                payment, checkout, tax, and shipping features.
              </p>
            </div>
            <div className="shopWhyInner">
              <figure className="shopWhyVisual shopReveal">
                <img
                  src={lifestyleShop}
                  alt="Shopper browsing fashion products in a modern retail experience"
                  width={520}
                  height={520}
                  loading="lazy"
                  decoding="async"
                />
              </figure>
              <div className="shopWhyGrid">
                {indiaSetup.map((item, index) => (
                  <article
                    key={item.title}
                    className={`shopWhyCard shopReveal shopRevealDelay${index % 3}`}
                  >
                    <span>{item.icon}</span>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="container shopServices">
          <div className="shopServicesHead shopSectionHead shopReveal">
            <h2>Our Shopify website development and design services</h2>
            <p className="shopLead">
              Whether you are starting a new online store or improving an
              existing one, our Shopify website development services cover the
              complete process.
            </p>
          </div>
          <div className="shopServiceBoard">
            {services.map((service, index) => (
              <article
                key={service.title}
                className={`shopService ${service.tone} shopReveal shopRevealDelay${index % 3}`.trim()}
              >
                <span className="shopServiceIcon">{service.icon}</span>
                <h3>{service.title}</h3>
                <p>{service.text}</p>
              </article>
            ))}
            <div className="shopServiceBtnCell shopReveal">
              <button type="button" className="button1" onClick={openForm}>
                Book a call
              </button>
            </div>
          </div>
        </section>

        <section className="shopTeam">
          <div className="container">
            <div className="shopSectionHead shopReveal">
              <h2>Meet the team behind your Shopify store</h2>
              <p className="shopLead">
                A successful Shopify project needs more than someone who can
                design a website or write code. You need a team that understands
                the complete shopping experience.
              </p>
              <p className="shopLead">
                At GrowBrandz, different specialists work together to take your
                store from idea to launch.
              </p>
            </div>
            <div className="shopTeamGrid">
              {team.map((item, index) => (
                <article
                  key={item.title}
                  className={`shopTeamCard shopReveal shopRevealDelay${index % 3}`}
                >
                  <span>{item.icon}</span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="ceoSection">
          <div className="container row">
            <div className="imageSide">
              <img
                className="homeceoFloat1"
                src="https://ik.imagekit.io/growbrandz/homeabout1.png"
                alt="Creative elements representing Shopify store building"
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
            alt="Shopify store design visual element"
          />
          <img
            className="homeceoExtra2"
            src="https://ik.imagekit.io/growbrandz/tr:f-auto/ceo2.png"
            alt="Product pages planned for a Shopify store"
          />
          <img
            className="homeceoExtra3"
            src="https://ik.imagekit.io/growbrandz/tr:f-auto/ceo3.png"
            alt="Design process behind a Shopify website"
          />
          <img
            className="homeceoExtra4"
            src="https://ik.imagekit.io/growbrandz/tr:f-auto/ceo4.png"
            alt="Checkout planning for an Indian Shopify store"
          />
          <img
            className="homeceoExtra5"
            src="https://ik.imagekit.io/growbrandz/tr:f-auto/ceo5.png"
            alt="Team working on a Shopify store launch"
          />
        </section>

        <section className="container shopMigrate">
          <div className="shopSectionHead shopReveal">
            <h2>Moving your existing store to Shopify? We make the transition easier</h2>
            <p className="shopLead">
              Changing your ecommerce platform can feel risky, especially when
              you already have customers and search traffic. We plan the
              migration carefully to minimise disruption.
            </p>
          </div>
          <div className="shopMigrateGrid">
            {migration.map((item, index) => (
              <article
                key={item.title}
                className={`shopMigrateCard shopReveal shopRevealDelay${index % 3}`}
              >
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="shopProcess">
          <div className="container">
            <div className="shopSectionHead shopReveal">
              <h2>What happens after your Shopify store launches?</h2>
              <p className="shopLead">
                Launching your store is only the beginning. We also help you
                monitor its performance during the first 30 days.
              </p>
            </div>
            <div className="shopAfterBoard shopReveal">
              <figure className="shopAfterVisual">
                <img
                  src={shopAfterLaunch}
                  alt="Team reviewing Shopify store performance after launch"
                  width={720}
                  height={720}
                  loading="lazy"
                  decoding="async"
                />
              </figure>
              <div className="shopAfter">
                {afterLaunch.map((item, index) => (
                  <article
                    key={item.title}
                    className={`shopReveal shopRevealDelay${index % 3}`}
                  >
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="shopTools">
          <div className="container shopToolsInner">
            <div className="shopToolsCopy">
              <h2>Connect your Shopify store with the tools you already use</h2>
              <p>
                Your online store should work smoothly with the tools that
                support your business operations. We integrate suitable Shopify
                apps and platforms for payments, shipping, customer reviews,
                email marketing, and more.
              </p>
              <button type="button" className="button1" onClick={openForm}>
                Book a call
              </button>
            </div>
            <div className="shopToolsVisual" aria-hidden="true">
              <div className="shopToolsHub">
                <svg
                  className="shopToolsLinks"
                  viewBox="0 0 420 320"
                  fill="none"
                >
                  <circle
                    cx="210"
                    cy="160"
                    r="118"
                    stroke="rgba(255,255,255,0.16)"
                    strokeWidth="1.5"
                    strokeDasharray="6 6"
                  />
                  <circle
                    cx="210"
                    cy="160"
                    r="74"
                    stroke="rgba(255,215,3,0.28)"
                    strokeWidth="1.5"
                  />
                  <path
                    d="M84 82 L210 160 M336 82 L210 160 M62 168 L210 160 M358 168 L210 160 M108 258 L210 160 M312 258 L210 160"
                    stroke="rgba(255,255,255,0.18)"
                    strokeWidth="1.5"
                    strokeDasharray="4 6"
                  />
                </svg>

                <div className="shopToolsCenter">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M6 8h12l1 12H5L6 8z" />
                    <path d="M9 8V6a3 3 0 0 1 6 0v2" />
                    <path d="M9.5 13.5 11.2 15l3.5-3.5" />
                  </svg>
                </div>

                <div className="shopToolsNode n1">
                  <Icon>
                    <rect x="3" y="6" width="18" height="12" rx="2" />
                    <path d="M3 10h18" />
                  </Icon>
                </div>
                <div className="shopToolsNode n2">
                  <Icon>
                    <path d="M3 7h11v9H3z" />
                    <path d="M14 10h4l3 3v3h-7z" />
                    <circle cx="7.5" cy="18" r="1.6" />
                    <circle cx="17.5" cy="18" r="1.6" />
                  </Icon>
                </div>
                <div className="shopToolsNode n3">
                  <Icon>
                    <path d="m12 3.5 2.5 5 5.5.8-4 3.9.9 5.5L12 16l-4.9 2.7.9-5.5-4-3.9 5.5-.8 2.5-5z" />
                  </Icon>
                </div>
                <div className="shopToolsNode n4">
                  <Icon>
                    <rect x="3" y="5" width="18" height="14" rx="2" />
                    <path d="m3 7 9 6 9-6" />
                  </Icon>
                </div>
                <div className="shopToolsNode n5">
                  <Icon>
                    <path d="M4 19h16" />
                    <path d="M7 15v-4" />
                    <path d="M12 15V8" />
                    <path d="M17 15v-6" />
                  </Icon>
                </div>
                <div className="shopToolsNode n6">
                  <Icon>
                    <path d="M12 22v-5" />
                    <path d="M9 8V2" />
                    <path d="M15 8V2" />
                    <path d="M18 8v4a6 6 0 0 1-12 0V8z" />
                  </Icon>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="container shopStories" id="growth-stories">
          <div className="shopSectionHead shopReveal">
            <h2>Explore our growth stories</h2>
          </div>
          <StoryShowcase />
        </section>

        <Divider
          bgColor="#EC4899"
          fillColor="#FFD703"
          boxStroke="#000000"
          gridStroke="#000000"
        />

        <section className="homeFAQ">
          <h2>Frequently asked questions about Shopify website development</h2>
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

export default ShopifyDevelopment;
