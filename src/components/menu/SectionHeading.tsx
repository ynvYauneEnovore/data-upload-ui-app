import React from "react";
import { SectionHeading as SectionHeadingProps } from "./models/SectionHeading.interface";

const SectionHeading: React.FC<SectionHeadingProps> = ({ title }) => {
  return (
    <div className="menu-item pt-2.25 pb-px">
      <span className="menu-heading uppercase pl-[10px] pr-[10px] text-2sm font-semibold text-blue-50">
        {title}
      </span>
    </div>
  );
};

export default SectionHeading;
