import React from "react";

import { PROJECTS_LIST } from "../../../data";
import HorizontalCardList from "../../shared/HorizontalCardList";
import PortoCard from "./PortoCard";

const ContentProject = () => {
  return (
    <HorizontalCardList
      items={PROJECTS_LIST}
      getKey={(element) => element.header}
      renderItem={(element) => (
        <PortoCard header={element.header} text={element.text} />
      )}
    />
  );
};

export default React.memo(ContentProject);
