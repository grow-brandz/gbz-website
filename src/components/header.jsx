import { Link } from "react-router-dom";
import { useState, useRef, useEffect } from "react";
import LottieLoop from "./lottiecomp";
import ContactFormModal from "./contactFormModal";

export const serviceMenu = [
  {
    label: "For D2C Brandz",
    items: [
      { label: "D2C Performance Marketing", to: "/d2c-performance-marketing" },
      { label: "D2C WhatsApp Marketing", to: "/d2c-whatsapp-marketing" },
      { label: "D2C Influencer Marketing", to: "/d2c-influencer-marketing" },
    ],
  },
  {
    label: "ECOMMERCE",
    items: [
      { label: "Ecommerce Marketing", to: "/ecommerce-marketing-agency" },
      { label: "Ecommerce Website Development", to: "/ecommerce-website-development" },
      { label: "Shopify Development", to: "/shopify-website-development" },
    ],
  },
  {
    label: "MARKET RESEARCH & GROWTH STRATEGY",
    items: [
      { label: "D2C Market Research" },
      { label: "D2C Growth Strategy" },
      { label: "Ecommerce Growth Strategy" },
    ],
  },
  {
    label: "PERFORMANCE MARKETING",
    items: [
      { label: "Google Ads", to: "/google-ads-agency" },
      { label: "Meta Ads (Facebook & Instagram)", to: "/meta-ads-agency" },
    ],
  },
];

export const serviceLinks = [
  { label: "Social Media Marketing", to: "/social-media-marketing-agency" },
  { label: "Personal Branding", to: "/personal-branding-agency" },
];

export function ServiceChevron() {
  return (
    <svg className="serviceChevron" viewBox="0 0 12 8" aria-hidden="true">
      <path
        d="M1 1.5L6 6.5L11 1.5"
        stroke="currentColor"
        strokeWidth="1.6"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ServiceItem({ item, onNavigate }) {
  if (item.to) {
    return (
      <Link to={item.to} onClick={onNavigate}>
        {item.label}
      </Link>
    );
  }

  return (
    <span className="serviceSoon">
      {item.label}
      <span className="soonBadge">Coming soon</span>
    </span>
  );
}

export function ServiceGroups({ onNavigate, variant }) {
  return (
    <div className={variant === "mobile" ? "mobileServiceList" : "servicePanel"}>
      {serviceMenu.map((group) => (
        <div className="serviceGroup" key={group.label}>
          <p className="serviceGroupLabel">{group.label}</p>
          <div className="serviceGroupLinks">
            {group.items.map((item) => (
              <ServiceItem key={item.label} item={item} onNavigate={onNavigate} />
            ))}
          </div>
        </div>
      ))}
      <div className="serviceStandalone">
        {serviceLinks.map((item) => (
          <ServiceItem key={item.label} item={item} onNavigate={onNavigate} />
        ))}
      </div>
    </div>
  );
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [showHeader, setShowHeader] = useState(true);
  const [formOpen, setFormOpen] = useState(false);

  const lastScrollY = useRef(0);
  const desktopServicesRef = useRef(null);
  const mobileServicesRef = useRef(null);
  const mobileMenuRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (document.documentElement.classList.contains("mobile-menu-open")) {
        lastScrollY.current = currentScrollY;
        return;
      }

      // Show header when scrolling up
      if (currentScrollY < lastScrollY.current) {
        setShowHeader(true);
      }
      // Hide header when scrolling down (after small offset)
      else if (currentScrollY > lastScrollY.current && currentScrollY > 80) {
        setShowHeader(false);
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.documentElement.classList.add("mobile-menu-open");
    document.body.style.overflow = "hidden";
    setShowHeader(true);

    return () => {
      document.documentElement.classList.remove("mobile-menu-open");
      document.body.style.overflow = previousOverflow;
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!servicesOpen) return undefined;

    const onPointerDown = (event) => {
      const target = event.target;
      if (
        desktopServicesRef.current?.contains(target) ||
        mobileServicesRef.current?.contains(target) ||
        mobileMenuRef.current?.contains(target)
      ) {
        return;
      }
      setServicesOpen(false);
    };

    const onKeyDown = (event) => {
      if (event.key === "Escape") setServicesOpen(false);
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [servicesOpen]);

  const closeMenus = () => {
    setServicesOpen(false);
    setMenuOpen(false);
  };

  return (
    <header className={`container header ${showHeader || menuOpen ? "visible" : "hidden"}`}>
      <Link className="headerLogo" to="/" aria-label="Growbrandz">
        <svg className="logo" viewBox="0 0 97 48" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M22.661 16.7455V24.4677H16.7627V17.2693H16.5932L15.5085 23.1159C15.339 24.0171 14.7966 24.4677 13.8814 24.4677H11.4915C7.77401 24.4677 4.92655 23.4201 2.94915 21.3248C0.983051 19.2182 0 16.1823 0 12.217C0 8.27419 0.988701 5.25515 2.9661 3.15985C4.9435 1.05328 7.78531 0 11.4915 0C14.9718 0 17.6723 0.918103 19.5932 2.75431C21.5254 4.57925 22.548 7.20401 22.661 10.6286H16.5593C16.4463 8.9501 15.9774 7.71094 15.1525 6.91112C14.3277 6.1113 13.1073 5.71139 11.4915 5.71139C9.61582 5.71139 8.24294 6.23521 7.37288 7.28287C6.50282 8.33052 6.0678 9.97522 6.0678 12.217C6.0678 14.47 6.50282 16.1259 7.37288 17.1849C8.24294 18.2325 9.60452 18.7563 11.4576 18.7563H11.7288C12.6215 18.7563 13.1751 18.3733 13.3898 17.6073L13.4915 17.2693H10.7966V11.7269H17.6271C19.2768 11.7269 20.5254 12.155 21.3729 13.0112C22.2316 13.856 22.661 15.1008 22.661 16.7455Z" fill="currentColor" />
          <path d="M34.661 16.9652H30.2203V24.4677H24.1356V0.236566H35.3559C37.8192 0.236566 39.7627 0.86741 41.1864 2.1291C42.6215 3.39079 43.339 5.11434 43.339 7.29976C43.339 9.3838 42.678 11.006 41.3559 12.1663C40.0339 13.3266 38.1921 13.9067 35.8305 13.9067V14.0926C39.7288 14.0926 41.9548 15.4162 42.5085 18.0635L43.8136 24.4677H37.6441L36.322 18.3001C36.1525 17.4102 35.5989 16.9652 34.661 16.9652ZM30.2203 11.2538H35.6271C36.2712 11.2538 36.7853 11.0116 37.1695 10.5272C37.5537 10.0315 37.7458 9.3838 37.7458 8.58398C37.7458 7.78416 37.5537 7.14769 37.1695 6.67455C36.7853 6.19015 36.2712 5.94796 35.6271 5.94796H30.2203V11.2538Z" fill="currentColor" />
          <path d="M55.6949 24.7043C51.9774 24.7043 49.1299 23.6454 47.1525 21.5275C45.1864 19.4097 44.2034 16.3512 44.2034 12.3521C44.2034 8.35305 45.1864 5.29458 47.1525 3.17675C49.1299 1.05892 51.9774 0 55.6949 0C59.4011 0 62.226 1.05892 64.1695 3.17675C66.1243 5.28332 67.1017 8.34178 67.1017 12.3521C67.1017 16.3625 66.1243 19.4266 64.1695 21.5444C62.226 23.651 59.4011 24.7043 55.6949 24.7043ZM55.6949 18.9929C57.548 18.9929 58.8983 18.4634 59.7458 17.4045C60.6045 16.3343 61.0339 14.6502 61.0339 12.3521C61.0339 10.0541 60.6045 8.37558 59.7458 7.31666C58.8983 6.24648 57.548 5.71139 55.6949 5.71139C53.8192 5.71139 52.4463 6.24648 51.5763 7.31666C50.7062 8.38684 50.2712 10.0653 50.2712 12.3521C50.2712 14.639 50.7062 16.3174 51.5763 17.3876C52.4463 18.4578 53.8192 18.9929 55.6949 18.9929Z" fill="currentColor" />
          <path d="M72.3559 24.4677L66.8814 0.236566H73.1186L75.8644 13.9743H76.0339L76.4915 0.236566H87.3898L87.8475 13.9743H88.0169L90.7288 0.35485L97 0.236566L91.4915 24.4677H82.983L82.0508 2.8388H81.8305L80.8644 24.4677H72.3559Z" fill="currentColor" />
          <path d="M2.65288 48V30.5536H11.3539C12.2569 30.5536 13.0705 30.6833 13.7946 30.9429C14.5268 31.1943 15.1125 31.535 15.5519 31.9649C15.9912 32.3947 16.3247 32.8692 16.5525 33.3883C16.7885 33.8993 16.9064 34.4346 16.9064 34.9943C16.9064 36.0811 16.5078 37.022 15.7105 37.8168C14.9214 38.6117 13.8515 39.0091 12.501 39.0091V39.1308C13.2332 39.1308 13.8963 39.2484 14.4902 39.4836C15.0922 39.7188 15.5844 40.0351 15.9668 40.4326C16.3492 40.83 16.642 41.2802 16.8454 41.783C17.0488 42.2778 17.1505 42.7969 17.1505 43.3403C17.1505 43.9243 17.0285 44.488 16.7844 45.0314C16.5485 45.5749 16.1986 46.0737 15.7349 46.5279C15.2793 46.974 14.6732 47.3309 13.9166 47.5985C13.16 47.8662 12.3058 48 11.3539 48H2.65288ZM7.0339 37.1842H11.598C12.0373 37.1842 12.3749 37.0625 12.6108 36.8192C12.8549 36.5678 12.9769 36.2677 12.9769 35.9189C12.9769 35.5782 12.8549 35.2862 12.6108 35.0429C12.3749 34.7915 12.0373 34.6658 11.598 34.6658H7.0339V37.1842ZM7.0339 43.8878H11.598C12.0373 43.8878 12.3749 43.754 12.6108 43.4863C12.8549 43.2105 12.9769 42.8861 12.9769 42.513C12.9769 42.148 12.8549 41.8358 12.6108 41.5762C12.3749 41.3085 12.0373 41.1747 11.598 41.1747H7.0339V43.8878Z" fill="currentColor" />
          <path d="M25.7295 42.5982H22.5322V48H18.1512V30.5536H26.2298C28.0034 30.5536 29.4027 31.0078 30.4278 31.9162C31.461 32.8246 31.9776 34.0656 31.9776 35.6391C31.9776 37.1396 31.5017 38.3075 30.5498 39.143C29.598 39.9784 28.2719 40.3961 26.5715 40.3961V40.5299C29.3783 40.5299 30.981 41.4829 31.3797 43.389L32.3193 48H27.8773L26.9254 43.5593C26.8034 42.9186 26.4047 42.5982 25.7295 42.5982ZM22.5322 38.486H26.4251C26.8888 38.486 27.259 38.3116 27.5356 37.9628C27.8122 37.6059 27.9505 37.1396 27.9505 36.5637C27.9505 35.9878 27.8122 35.5296 27.5356 35.1889C27.259 34.8401 26.8888 34.6658 26.4251 34.6658H22.5322V38.486Z" fill="currentColor" />
          <path d="M33.1125 48L37.0542 30.5536H44.9864L48.9525 48H44.4617L43.7051 44.4839H38.36L37.6034 48H33.1125ZM39.2631 40.3717H42.802L41.0814 32.4272H40.9593L39.2631 40.3717Z" fill="currentColor" />
          <path d="M50.0264 48V30.5536H58.3492L59.8746 46.1264H59.9966V30.5536H64.3776V48H56.0549L54.5295 32.4272H54.4075V48H50.0264Z" fill="currentColor" />
          <path d="M65.6956 48V30.5536H71.7485C74.2461 30.5536 76.2231 31.316 77.6793 32.8408C79.1356 34.3657 79.8637 36.4623 79.8637 39.1308C79.8637 41.8723 79.1315 44.0378 77.6671 45.6276C76.2108 47.2092 74.238 48 71.7485 48H65.6956ZM70.0766 43.8878H71.7485C72.9037 43.8878 73.8149 43.4782 74.482 42.659C75.1573 41.8317 75.4949 40.68 75.4949 39.2038C75.4949 37.7276 75.1695 36.6043 74.5186 35.8337C73.8678 35.0551 72.9444 34.6658 71.7485 34.6658H70.0766V43.8878Z" fill="currentColor" />
          <path d="M80.7058 48V40.1041L92.5797 34.7996V34.6658H80.901V30.5536H94.4468V38.4616L82.5729 43.7661V43.8878H94.6298V48H80.7058Z" fill="currentColor" />
        </svg>
      </Link>

      <nav className="menu">
        <Link className="lhome" to="/">Home</Link>
        <div
          className={`serviceMenu ${servicesOpen ? "open" : ""}`}
          ref={desktopServicesRef}
        >
          <button
            type="button"
            className="lservices"
            aria-expanded={servicesOpen}
            aria-controls="service-menu-panel"
            onClick={() => setServicesOpen((open) => !open)}
          >
            Services
            <ServiceChevron />
          </button>
          <div id="service-menu-panel">
            {servicesOpen && <ServiceGroups onNavigate={closeMenus} />}
          </div>
        </div>
        <Link className="labout" to="/about">About</Link>
        <Link className="lapproach" to="/our-approach">Our Approach</Link>
        <Link className="lblog" to="/blog">Blog</Link>
      </nav>

      <div className="headerNav">
        <button type="button" className="book" onClick={() => setFormOpen(true)}>
          Book a call
        </button>
        <svg className="ham" onClick={() => setMenuOpen(true)} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="48" height="48" rx="24" fill="white" />
          <path d="M15 30V28H33V30H15ZM15 25V23H33V25H15ZM15 20V18H33V20H15Z" fill="#6842EF" />
        </svg>
        <div
          className={`mobileMenu ${menuOpen ? "open" : ""}`}
          ref={mobileMenuRef}
          data-lenis-prevent
        >
          <div className="menuCover" data-lenis-prevent>
            <svg className="close" onClick={() => setMenuOpen(false)} width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="48" height="48" rx="24" fill="white" />
              <path d="M16.8 33L15 31.2L22.2 24L15 16.8L16.8 15L24 22.2L31.2 15L33 16.8L25.8 24L33 31.2L31.2 33L24 25.8L16.8 33Z" fill="#6842EF" />
            </svg>
            <p className="small">MENU</p>
            <Link onClick={() => setMenuOpen(false)} className="lhome" to="/">Home</Link>
            <div
              className={`serviceMenu ${servicesOpen ? "open" : ""}`}
              ref={mobileServicesRef}
            >
              <button
                type="button"
                className="lservices"
                aria-expanded={servicesOpen}
                onClick={() => setServicesOpen((open) => !open)}
              >
                Services
                <ServiceChevron />
              </button>
              {servicesOpen && (
                <ServiceGroups variant="mobile" onNavigate={closeMenus} />
              )}
            </div>
            <Link onClick={() => setMenuOpen(false)} className="labout" to="/about">About</Link>
            <Link onClick={() => setMenuOpen(false)} className="lapproach" to="/our-approach">Our Approach</Link>
            <Link onClick={() => setMenuOpen(false)} className="lblog" to="/blog">Blog</Link>
            <Link onClick={() => setMenuOpen(false)} className="lcontact" to="/contact">Contact Us</Link>

            <LottieLoop
              src={() => import("../assets/lotties/header-mobile.json")}
              className="headerDec"
            />
          </div>
        </div>
      </div>

      <ContactFormModal open={formOpen} onClose={() => setFormOpen(false)} />
    </header>
  );
}

export default Header;
