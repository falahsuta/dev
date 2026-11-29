import React from "react";

import { EXPERIENCE_LIST } from "../../../data";
import HorizontalCardList from "../../shared/HorizontalCardList";
import ExpCard from "./ExpCard";

const Experience = () => {
  return (
    <HorizontalCardList
      items={EXPERIENCE_LIST}
      getKey={(element) => element.header}
      renderItem={(element) => (
        <ExpCard
          header={element.header}
          role={element.role}
          tenure={element.tenure}
          text={element.text}
          logo={element.logo}
        />
      )}
    />
  );
};

export default React.memo(Experience);
