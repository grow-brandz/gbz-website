import { useEffect, useRef, useState } from "react";
import lottie from "lottie-web";

function LottieLoop({ src, animationData, className }) {
  const ref = useRef(null);
  const srcRef = useRef(src);
  const [data, setData] = useState(animationData ?? null);
  const srcKey = typeof src === "function" ? src.toString() : "";

  srcRef.current = src;

  useEffect(() => {
    if (animationData) {
      setData(animationData);
      return undefined;
    }

    if (!srcRef.current) {
      setData(null);
      return undefined;
    }

    let cancelled = false;

    srcRef.current()
      .then((mod) => {
        if (!cancelled) setData(mod.default ?? mod);
      })
      .catch((error) => {
        console.error(error);
      });

    return () => {
      cancelled = true;
    };
  }, [srcKey, animationData]);

  useEffect(() => {
    if (!ref.current || !data) return undefined;

    const anim = lottie.loadAnimation({
      container: ref.current,
      renderer: "svg",
      loop: true,
      autoplay: true,
      animationData: data,
    });

    return () => anim.destroy();
  }, [data]);

  return <div ref={ref} className={className} />;
}

export default LottieLoop;
