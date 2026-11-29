import React from "react";
import { makeStyles } from "@material-ui/core/styles";
import { Paper, Container, Grid } from "@material-ui/core";

import { useCanvasFadeIn } from "../../hooks";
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
  const { canvasVisible, canvasReady } = useCanvasFadeIn(CANVAS_FADE_MS);

  return (
    <Container>
      <div style={{ marginTop: "3px", width: "30px", height: 43 }} />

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
  );
};

export default React.memo(Boxer);
