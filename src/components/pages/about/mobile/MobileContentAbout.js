import React from "react";
import MobileGridOfLogo from "./MobileGridOfLogo";
import { ABOUT_CONTENT } from "../../../../data";

const MobileContentAbout = () => {
  return (
    <div className="m-about">
      <h2 className="m-aboutTitle">{ABOUT_CONTENT.title}</h2>
      <div className="m-aboutDesc">{ABOUT_CONTENT.desc}</div>

      <div className="m-aboutLogos">
        <div className="m-aboutDesc">{ABOUT_CONTENT.contact}</div>
        <MobileGridOfLogo />
      </div>
    </div>
  );
};

export default React.memo(MobileContentAbout);
