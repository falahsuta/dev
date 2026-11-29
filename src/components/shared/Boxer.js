import React, { useEffect, useState } from "react";
import { makeStyles } from "@material-ui/core/styles";
import { Paper, Container, Grid } from "@material-ui/core";

import Content from "../pages/home/Content";
import Sidebar from "./Sidebar";

const CANVAS_FADE_MS = 600;

const useStyles = makeStyles((theme) => ({
  root: {
    display: "flex",

    flexWrap: "wrap",
    "& > *": {
      margin: theme.spacing(1),
      borderRadius: "20px",
      width: theme.spacing(99),
      height: theme.spacing(55),
      boxShadow: "0px 8px 45px 0 rgba(31, 31, 31, 0.15)",
    },
  },
  canvas: {
    opacity: 0,
    transform: "translateY(12px) scale(0.985)",
    transition: `opacity ${CANVAS_FADE_MS}ms cubic-bezier(0.22, 1, 0.36, 1), transform ${CANVAS_FADE_MS}ms cubic-bezier(0.22, 1, 0.36, 1)`,
    willChange: "opacity, transform",
  },
  canvasVisible: {
    opacity: 1,
    transform: "translateY(0) scale(1)",
  },
}));

const Boxer = () => {
  const classes = useStyles();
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
        }, CANVAS_FADE_MS);
      });
    });

    return () => {
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
      if (readyTimer) {
        clearTimeout(readyTimer);
      }
    };
  }, []);

  const spacing = (num) => {
    return <div style={{ marginTop: "3px", width: "30px", height: num }}></div>;
  };

  return (
    <>
      <Container>
        {spacing(43)}

        <Grid container direction="row" justify="center" alignItems="center">
          <div
            className={`${classes.root} ${classes.canvas} ${
              canvasVisible ? classes.canvasVisible : ""
            }`}
          >
            <Paper elevation={0}>
              <Grid
                container
                direction="row"
                justify="space-around"
                alignItems="flex-start"
              >
                <Grid item xs={9}>
                  <div style={{ marginLeft: "60px" }}>
                    <Content canvasReady={canvasReady} />
                  </div>
                </Grid>
                <Grid item xs={3}>
                  <div
                    style={{
                      marginRight: "95px",
                      marginTop: "120px",
                      // paddingBottom: "24px",
                    }}
                  >
                    <Sidebar canvasReady={canvasReady} />
                  </div>
                </Grid>
              </Grid>
            </Paper>
          </div>
        </Grid>
      </Container>
    </>
  );
};

export default React.memo(Boxer);
