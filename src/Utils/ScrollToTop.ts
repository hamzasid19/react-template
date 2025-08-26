import { useEffect } from "react";
import { useLocation } from "react-router";

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    // Regex to match /product/:id/anypath
    const productPathRegex = /^\/product\/[^/]+\/.+/;
    if (!productPathRegex.test(pathname)) {
      window.scrollTo(0, 0);
    }
  }, [pathname]);

  return null;
};

export default ScrollToTop;
