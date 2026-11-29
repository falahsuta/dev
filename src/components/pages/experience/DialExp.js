import React from "react";
import { getSocialLink } from "../../../data";
import DetailDialogShell from "../../shared/DetailDialogShell";
import Logo from "../about/Logo";

const DialExp = ({ header, data }) => {
  const hasBullets = Array.isArray(data?.descriptions);
  const resumeLogo = getSocialLink("resume");

  return (
    <DetailDialogShell
      height={data?.height}
      mobileHeight={data?.mobileHeight}
    >
      <h2 style={{ color: "rgba(61, 61, 61, 0.82)" }}>
        My Experience in {header}
      </h2>
      <h4 style={{ color: "rgba(61, 61, 61, 0.79)" }}>
        {`Stacks: ${data.stacks}`}
      </h4>

      <h3 style={{ color: "rgba(61, 61, 61, 0.82)", marginBottom: "-5px" }}>
        Descriptions
      </h3>

      {!hasBullets && (
        <p
          style={{
            lineHeight: 1.1,
            color: "rgba(61, 61, 61, 0.62)",
            fontSize: "13px",
          }}
        >
          {data?.descriptions || ""}
        </p>
      )}

      {hasBullets && (
        <ul
          style={{
            marginTop: "8px",
            paddingLeft: "18px",
            lineHeight: 1.4,
            color: "rgba(61, 61, 61, 0.62)",
            fontSize: "13px",
          }}
        >
          {data.descriptions
            .filter((item) => typeof item === "string" && item.trim())
            .map((item) => (
              <li key={item}>{item}</li>
            ))}
        </ul>
      )}

      <div style={{ marginLeft: "255px", marginTop: "25px" }}>
        <Logo
          text={resumeLogo?.text}
          rep={resumeLogo?.rep}
          linkto={resumeLogo?.href}
          iconClass={resumeLogo?.iconClass}
        />
      </div>
    </DetailDialogShell>
  );
};

export default React.memo(DialExp);
