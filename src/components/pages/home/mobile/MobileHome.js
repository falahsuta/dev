import React from "react";
import { HOME_CONTENT } from "../../../../data";
import { renderAnimatedChars } from "../../../../hooks";

const MobileHome = () => {
  return (
    <div className="m-page">
      <h1 className="m-heroTitle" style={{ marginTop: "33px" }}>
        {HOME_CONTENT.lines.map((line) => (
          <span key={line} className="m-heroLine">
            {renderAnimatedChars(line, "m-letter")}
          </span>
        ))}
      </h1>
      <p className="m-heroSubtitle font-anime ml12">
        {renderAnimatedChars(HOME_CONTENT.subtitle, "m-lettera")}
      </p>
    </div>
  );
};

export default React.memo(MobileHome);
