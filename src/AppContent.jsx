import { useEffect, useState } from "react";
import Lenis from "lenis";

import Header from "./components/header.jsx";
import Footer from "./components/footer.jsx";
import ScrollReset from "./components/ScrollReset.jsx";
import CommonHeroAnimation from "./components/CommonHeroAnimation.jsx";

import AppRoutes from "./AppRoutes.jsx";
import { loadBlogPosts } from "./services/blogApi.js";

function AppContent() {
  const [lenis, setLenis] = useState(null);

  useEffect(() => {
    loadBlogPosts().catch(() => {});
  }, []);

  useEffect(() => {
    const l = new Lenis({
      smooth: true,
      duration: 1.5,
    });

    setLenis(l);

    function raf(time) {
      l.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    const stopForModal = () => {
      if (
        document.documentElement.classList.contains("form-modal-open") ||
        document.documentElement.classList.contains("mobile-menu-open")
      ) {
        l.stop();
      } else {
        l.start();
      }
    };
    const modalObserver = new MutationObserver(stopForModal);
    modalObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    return () => {
      modalObserver.disconnect();
      l.destroy();
    };
  }, []);

  return (
    <>
      <ScrollReset lenis={lenis} />

      <CommonHeroAnimation />

      <Header />

      <AppRoutes />

      <Footer />
    </>
  );
}

export default AppContent;