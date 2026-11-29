import React, { useEffect, useState } from "react";
import { isMobile } from "react-device-detect";
import { useDispatch } from "react-redux";
import { selectNav } from "./actions";

import Boxer from "./components/shared/Boxer";
import MobileApp from "./MobileApp";

const FONT_LOAD_TIMEOUT_MS = 3000;

const App = () => {
  const dispatch = useDispatch();
  const [fontsReady, setFontsReady] = useState(false);

  useEffect(() => {
    dispatch(selectNav("Home"));
  }, [dispatch]);

  useEffect(() => {
    let cancelled = false;

    const markReady = () => {
      if (!cancelled) {
        setFontsReady(true);
      }
    };

    const timeoutId = setTimeout(markReady, FONT_LOAD_TIMEOUT_MS);

    if (typeof document !== "undefined" && document.fonts) {
      const fontLoads = [
        document.fonts.load('500 1em "Recursive"'),
        document.fonts.load('600 1em "Recursive"'),
        document.fonts.load('700 1em "Recursive"'),
        document.fonts.load('800 1em "Recursive"'),
        document.fonts.load('500 1em "Fira Sans Condensed"'),
        document.fonts.ready,
      ];

      Promise.all(fontLoads.map((p) => p.catch(() => null))).then(() => {
        clearTimeout(timeoutId);
        markReady();
      });
    } else {
      clearTimeout(timeoutId);
      markReady();
    }

    return () => {
      cancelled = true;
      clearTimeout(timeoutId);
    };
  }, []);

  if (!fontsReady) {
    return null;
  }

  return (
    <>
      {!isMobile && <Boxer />}
      {isMobile && <MobileApp />}
      {/*  {isMobile && <View mobile={Mark} />} */}
    </>
  );
};

export default React.memo(App);
