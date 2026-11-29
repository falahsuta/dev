import React from "react";
import PortoCard from "../PortoCard";

const MobilePortoCard = (props) => {
  return <PortoCard {...props} />;
};

export default React.memo(MobilePortoCard);

