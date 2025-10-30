import React from "react";
import { Typography } from "../common";
import "./CopyrightSection.scss";

const { Text } = Typography;

const CopyrightSection = ({ animationDelay = "0.5s" }) => {
  return (
    <div
      className="copyright-section form-item-animated"
      style={{ "--animation-delay": animationDelay }}
    >
      {/* <img
        src="https://e7.pngegg.com/pngimages/470/393/png-clipart-nice-cxone-logo-tech-companies.png"
        alt="NICE CXone Logo"
        className="nice-logo"
      /> */}
      <Text className="copyright-text">
        <a
          href="https://www.nice.com/contact-us"
          target="_blank"
          rel="noopener noreferrer"
          className="copyright-link"
        >
          Copyright © 2005-2025 NICE LTD Inc. All Rights Reserved.
        </a>
      </Text>
    </div>
  );
};

export default CopyrightSection;
