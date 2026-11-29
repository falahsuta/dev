import React, { useEffect } from "react";
import { isMobile } from "react-device-detect";
import { useDispatch } from "react-redux";
import { selectNav } from "./actions";

import { useFontsReady } from "./hooks";
import Boxer from "./components/shared/Boxer";
import MobileApp from "./MobileApp";

const App = () => {
  const dispatch = useDispatch();
  const fontsReady = useFontsReady();

  useEffect(() => {
    dispatch(selectNav("Home"));
  }, [dispatch]);

  if (!fontsReady) {
    return null;
  }

  return <>{isMobile ? <MobileApp /> : <Boxer />}</>;
};

export default React.memo(App);
