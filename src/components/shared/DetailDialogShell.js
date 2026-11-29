import React from "react";
import { makeStyles } from "@material-ui/core/styles";
import { Paper, Grid } from "@material-ui/core";

const useStyles = makeStyles((theme) => ({
  root: {
    display: "flex",
    flexWrap: "wrap",
    "& > *": {
      margin: theme.spacing(1),
      width: theme.spacing(55),
      height: (props) => theme.spacing(props.height),
      borderRadius: "14px",
      fontFamily: "Recursive",
      fontSize: "14px",
      userSelect: "none",
      marginBottom: "20px",
      "@media (max-width:430px)": {
        width: theme.spacing(54),
        height: (props) =>
          theme.spacing(((props.mobileHeight ?? props.height) || 0) + props.mobileExtraHeight),
      },
    },
  },
  inner: {
    width: "85%",
    margin: "0 auto",
    marginTop: "16px",
    marginLeft: "32px",
  },
}));

const DetailDialogShell = ({
  height,
  mobileHeight,
  mobileExtraHeight = 2,
  children,
}) => {
  const classes = useStyles({ height, mobileHeight, mobileExtraHeight });

  return (
    <div className={classes.root}>
      <Paper elevation={0}>
        <Grid container direction="column" justify="center" alignItems="flex-start">
          <div className={classes.inner}>{children}</div>
        </Grid>
      </Paper>
    </div>
  );
};

export default React.memo(DetailDialogShell);
