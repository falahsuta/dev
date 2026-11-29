import React, { useState, useEffect, useRef } from "react";
import { makeStyles } from "@material-ui/styles";
import { CSSTransition } from "react-transition-group";
import { useSelector } from "react-redux";

import { HOME_CONTENT } from "../../../data";
import { useHeroAnimation, renderAnimatedChars } from "../../../hooks";
import ContentAbout from "../about/ContentAbout";
import ContentProject from "../projects/ContentProject";
import Experience from "../experience/Experience";
import "../../../style/Content.css";

const useStyles = makeStyles({
  header: {
    top: "110px",
    left: "40px",
    fontSize: "30px",
    cursor: "normal",
    color: "rgba(81, 81, 81, 0.94)",
    fontFamily: "Recursive",
  },
});

const paragraph = {
  fontSize: "12px",
  marginTop: "95px",
  marginLeft: "41px",
  opacity: "0.6",
  userSelect: "none",
};

const Content = ({ canvasReady = true }) => {
  const [home, setHome] = useState(false);
  const nav = useSelector((state) => state.nav);

  const classes = useStyles();
  const hasPlayedInitialRef = useRef(false);

  useEffect(() => {
    if (!canvasReady) {
      setHome(false);
      return;
    }

    if (nav === "Home") {
      const delay = hasPlayedInitialRef.current ? 300 : 80;
      const timer = setTimeout(() => {
        hasPlayedInitialRef.current = true;
        setHome(true);
      }, delay);

      return () => clearTimeout(timer);
    }

    setHome(false);
  }, [nav, canvasReady]);

  useHeroAnimation({
    enabled: home,
    titleSelector: ".letter",
    subtitleSelector: ".ml12 .lettera",
  });

  return (
    <div className="content">
      {home && (
        <div>
          <h1 className={`ml10 ${classes.header}`}>
            <span
              style={{ marginBottom: "10px" }}
              className="text-wrapper letters"
            >
              {HOME_CONTENT.lines.map((line) => (
                <span key={line} style={{ display: "block" }}>
                  {renderAnimatedChars(line, "letter")}
                </span>
              ))}
            </span>
          </h1>
        </div>
      )}

      {home && (
        <p className={`${classes.header} ml12`} style={paragraph}>
          {renderAnimatedChars(HOME_CONTENT.subtitle, "lettera")}
        </p>
      )}

      <CSSTransition
        in={nav === "Experience"}
        timeout={4300}
        classNames="alert"
        unmountOnExit
      >
        <div>{nav === "Experience" && <Experience />}</div>
      </CSSTransition>

      <CSSTransition
        in={nav === "Projects"}
        timeout={4300}
        classNames="alert"
        unmountOnExit
      >
        <div>{nav === "Projects" && <ContentProject />}</div>
      </CSSTransition>

      {nav && (
        <CSSTransition
          in={nav === "About Me"}
          timeout={4300}
          classNames="alert"
          unmountOnExit
        >
          <div>{nav === "About Me" && <ContentAbout nav={nav} />}</div>
        </CSSTransition>
      )}
    </div>
  );
};

export default React.memo(Content);
