import { Link, useLocation } from "react-router-dom";
import LottieLoop from "./lottiecomp";
import { PageSeo } from "./PageSeo.jsx";

const NotFound = () => {
  const { pathname } = useLocation();

  return (
    <div className="extraPage">
      <PageSeo
        title="Page not found | Growbrandz"
        description="Sorry, this page doesn’t exist. Let’s get you back on track."
        path={pathname}
      />
      <LottieLoop
        src={() => import("../assets/lotties/404.json")}
        className="Lottie404"
      />
      <h4>Sorry, this page doesn’t exist.</h4>
      <p>Looks like you took a wrong turn, let’s get you back on track.</p>
      <Link to="/" className="button1">Back to Home</Link>
    </div>
  );
};

export default NotFound;