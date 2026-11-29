import React from "react";
import { getSocialLink } from "../../../data";
import DetailDialogShell from "../../shared/DetailDialogShell";
import Logo from "../about/Logo";

const DialProj = ({ header, data }) => {
  const githubLogo = getSocialLink("github");

  return (
    <DetailDialogShell
      height={data?.height}
      mobileHeight={data?.mobileHeight}
    >
      <h2 style={{ color: "rgba(61, 61, 61, 0.82)" }}>{header}</h2>
      <h4 style={{ color: "rgba(61, 61, 61, 0.79)" }}>
        {`Stacks: ${data.stacks}`}
      </h4>
      <div style={{ height: "180px" }}>
        <img
          style={{
            borderRadius: "8px",
            marginLeft: "25px",
            marginBottom: "-5px",
            cursor: "pointer",
          }}
          onClick={() => window.open(data.giflink, "_blank")}
          src={data.gif}
          alt={`${header} preview`}
        />
      </div>
      <p
        style={{
          color: "rgba(61, 61, 61, 0.70)",
          marginLeft: "98px",
          marginBottom: "-5px",
          fontSize: "11px",
        }}
      >
        (Click the image for clarity)
      </p>

      <h3 style={{ color: "rgba(61, 61, 61, 0.82)", marginBottom: "-5px" }}>
        Descriptions
      </h3>
      <p
        style={{
          lineHeight: 1.1,
          color: "rgba(61, 61, 61, 0.62)",
          fontSize: "13px",
        }}
      >
        {data.descriptions}
      </p>
      <h3 style={{ color: "rgba(61, 61, 61, 0.82)", marginBottom: "-8px" }}>
        Features
      </h3>
      <p
        style={{
          lineHeight: 1.1,
          color: "rgba(61, 61, 61, 0.62)",
          fontSize: "13px",
        }}
      >
        {data.features}
      </p>

      <div
        style={{
          marginLeft: "255px",
          marginTop: header === "15-Puzzle Solver" ? "30px" : "25px",
        }}
      >
        <Logo
          text={githubLogo?.text || "Github"}
          rep="Repository"
          linkto={data.linkto}
          iconClass={githubLogo?.iconClass}
        />
      </div>
    </DetailDialogShell>
  );
};

export default React.memo(DialProj);
