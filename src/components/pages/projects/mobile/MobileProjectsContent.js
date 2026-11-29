import React from "react";

import { PROJECTS_LIST } from "../../../../data";
import MobileHorizontalCardList from "../../../shared/mobile/MobileHorizontalCardList";
import MobilePortoCard from "./MobilePortoCard";

const getProjectMargin = (index) =>
  index % 2 === 0 ? (index === 0 ? "50px 35px" : "50px 45px") : "100px 45px";

const MobileProjectsContent = () => {
  return (
    <MobileHorizontalCardList
      items={PROJECTS_LIST}
      getKey={(element) => element.header}
      getMargin={getProjectMargin}
      renderItem={(element) => (
        <MobilePortoCard header={element.header} text={element.text} />
      )}
    />
  );
};

export default React.memo(MobileProjectsContent);
