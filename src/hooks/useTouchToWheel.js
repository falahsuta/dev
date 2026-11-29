import { useEffect, useRef } from "react";

const useTouchToWheel = () => {
  const ref = useRef(null);

  useEffect(() => {
    const wrapper = ref.current;
    if (!wrapper) return;

    const scrollEl = wrapper.querySelector("div");
    if (!scrollEl) return;

    let startX = 0;

    const onTouchStart = (e) => {
      if (!e.touches || !e.touches.length) return;
      startX = e.touches[0].clientX;
    };

    const onTouchMove = (e) => {
      if (!e.touches || !e.touches.length) return;

      const nextX = e.touches[0].clientX;
      const dx = startX - nextX;
      startX = nextX;

      if (Math.abs(dx) < 2) return;

      e.preventDefault();

      scrollEl.dispatchEvent(
        new WheelEvent("wheel", {
          deltaY: dx,
          bubbles: true,
          cancelable: true,
        })
      );
    };

    wrapper.addEventListener("touchstart", onTouchStart, { passive: true });
    wrapper.addEventListener("touchmove", onTouchMove, { passive: false });

    return () => {
      wrapper.removeEventListener("touchstart", onTouchStart);
      wrapper.removeEventListener("touchmove", onTouchMove);
    };
  }, []);

  return ref;
};

export default useTouchToWheel;
