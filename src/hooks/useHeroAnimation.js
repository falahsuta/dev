import React, { useEffect } from "react";
import anime from "animejs";

export const renderAnimatedChars = (text, className) =>
  text.split("").map((char, index) =>
    char === " " ? (
      " "
    ) : (
      <span key={index} className={className}>
        {char}
      </span>
    )
  );

const useHeroAnimation = ({
  enabled,
  titleSelector,
  subtitleSelector,
}) => {
  useEffect(() => {
    if (!enabled) return;

    anime.remove([titleSelector, subtitleSelector]);

    anime({
      targets: titleSelector,
      rotateY: [-90, 0],
      duration: 4800,
      delay: (el, i) => 45 * i,
    });

    anime({
      targets: subtitleSelector,
      opacity: [0, 1],
      easing: "easeInOutQuad",
      duration: 2250,
      delay: (el, i) => 10 * (i + 1),
    });

    return () => {
      anime.remove([titleSelector, subtitleSelector]);
    };
  }, [enabled, titleSelector, subtitleSelector]);
};

export default useHeroAnimation;
