import React, { useState, useEffect, useRef } from "react";
import { makeStyles } from "@material-ui/styles";
import { CSSTransition } from "react-transition-group";
import anime from "animejs";
import { useSelector } from "react-redux";

import content from "./dynamic-content";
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
  const letterRef = useRef();
  const letterRefL2 = useRef();
  const letterRefL3 = useRef();
  const smallText = useRef();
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

  useEffect(() => {
    if (!home) return;
    if (
      !letterRef.current ||
      !letterRefL2.current ||
      !letterRefL3.current ||
      !smallText.current
    ) {
      return;
    }

    letterRef.current.innerHTML = content["Home"]["line1"].replace(
      /\S/g,
      "<span class='letter'>$&</span>"
    );

    letterRefL2.current.innerHTML = content["Home"]["line2"].replace(
      /\S/g,
      "<span class='letter'>$&</span>"
    );

    letterRefL3.current.innerHTML = content["Home"]["line3"].replace(
      /\S/g,
      "<span class='letter'>$&</span>"
    );

    smallText.current.innerHTML = content["Home"]["line4"].replace(
      /\S/g,
      "<span class='lettera'>$&</span>"
    );

    anime.remove([".letter", ".ml12 .lettera"]);

    anime({
      targets: ".letter",
      rotateY: [-90, 0],
      duration: 4800,
      delay: (el, i) => 45 * i,
    });

    anime({
      targets: ".ml12 .lettera",
      opacity: [0, 1],
      easing: "easeInOutQuad",
      duration: 2250,
      delay: (el, i) => 10 * (i + 1),
    });

    return () => {
      anime.remove([".letter", ".ml12 .lettera"]);
    };
  }, [home]);

  return (
    <>
      <div className="content">
        {home && (
          <div>
            <h1 className={`ml10 ${classes.header}`}>
              <span
                style={{ marginBottom: "10px" }}
                className="text-wrapper letters"
              >
                <span style={{ display: "block" }} ref={letterRef}>
                  {content["Home"]["line1"]}
                </span>
                <span style={{ display: "block" }} ref={letterRefL2}>
                  {content["Home"]["line2"]}
                </span>
                <span style={{ display: "block" }} ref={letterRefL3}>
                  {content["Home"]["line3"]}
                </span>
              </span>
            </h1>
          </div>
        )}

        {home && (
          <p
            className={`${classes.header} ml12`}
            style={paragraph}
            ref={smallText}
          >
            {content["Home"]["line4"]}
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
    </>
  );
};

export default React.memo(Content);
