import React from "react";
import ExpCard from "../ExpCard";
import MobileDialExp from "./MobileDialExp";

const MobileExpCard = (props) => {
  return <ExpCard {...props} DialogContentComponent={MobileDialExp} />;
};

export default React.memo(MobileExpCard);

