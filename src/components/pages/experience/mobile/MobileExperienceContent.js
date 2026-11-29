import React from "react";

import { EXPERIENCE_LIST } from "../../../../data";
import MobileHorizontalCardList from "../../../shared/mobile/MobileHorizontalCardList";
import MobileExpCard from "./MobileExpCard";

const getExperienceMargin = (index) =>
  index % 2 === 0 ? "50px 15px" : "100px 25px";

const MobileExperienceContent = () => {
  return (
    <MobileHorizontalCardList
      items={EXPERIENCE_LIST}
      getKey={(element) => element.header}
      getMargin={getExperienceMargin}
      renderItem={(element) => <MobileExpCard {...element} />}
    />
  );
};

export default React.memo(MobileExperienceContent);
