import React, { useEffect, useMemo, useRef } from "react";
import { CSSTransition, SwitchTransition } from "react-transition-group";
import { useDispatch, useSelector } from "react-redux";

import { selectNav } from "./actions";
import { useCanvasFadeIn, useHeroAnimation } from "./hooks";
import MobileSidebar from "./components/shared/mobile/MobileSidebar";
import MobileHome from "./components/pages/home/mobile/MobileHome";
import MobileExperience from "./components/pages/experience/mobile/MobileExperience";
import MobileProjects from "./components/pages/projects/mobile/MobileProjects";
import MobileAbout from "./components/pages/about/mobile/MobileAbout";
import "./style/mobile/mobile.css";

const MOBILE_CANVAS_FADE_MS = 500;

const MobileApp = () => {
  const dispatch = useDispatch();
  const nav = useSelector((state) => state.nav);

  const pageRef = useRef(null);
  const { canvasVisible, canvasReady } = useCanvasFadeIn(MOBILE_CANVAS_FADE_MS);

  const navKey = useMemo(() => {
    if (!nav) return "Home";
    if (nav === "About Me") return "About Me";
    if (nav === "Experience") return "Experience";
    if (nav === "Projects") return "Projects";
    return "Home";
  }, [nav]);

  useEffect(() => {
    if (!nav) {
      dispatch(selectNav("Home"));
    }
  }, [dispatch, nav]);

  useHeroAnimation({
    enabled: canvasReady && navKey === "Home",
    titleSelector: ".m-letter",
    subtitleSelector: ".ml12 .m-lettera",
  });

  return (
    <div className="m-root">
      <div className={`m-shell ${canvasVisible ? "is-visible" : ""}`}>
        <div className="m-content">
          <SwitchTransition mode="out-in">
            <CSSTransition
              key={navKey}
              nodeRef={pageRef}
              timeout={650}
              classNames="m-page"
              unmountOnExit
            >
              <div ref={pageRef} className="m-pageHost">
                {navKey === "Home" && canvasReady && <MobileHome />}
                {navKey === "Experience" && <MobileExperience />}
                {navKey === "Projects" && <MobileProjects />}
                {navKey === "About Me" && <MobileAbout />}
              </div>
            </CSSTransition>
          </SwitchTransition>
        </div>
        <div className="m-nav">
          <MobileSidebar />
        </div>
      </div>
    </div>
  );
};

export default React.memo(MobileApp);