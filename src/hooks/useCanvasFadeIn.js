import { useEffect, useState } from "react";

const useCanvasFadeIn = (durationMs = 600) => {
  const [canvasVisible, setCanvasVisible] = useState(false);
  const [canvasReady, setCanvasReady] = useState(false);

  useEffect(() => {
    let raf1 = 0;
    let raf2 = 0;
    let readyTimer = null;

    raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => {
        setCanvasVisible(true);
        readyTimer = setTimeout(() => {
          setCanvasReady(true);
        }, durationMs);
      });
    });

    return () => {
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
      if (readyTimer) {
        clearTimeout(readyTimer);
      }
    };
  }, [durationMs]);

  return { canvasVisible, canvasReady };
};

export default useCanvasFadeIn;
