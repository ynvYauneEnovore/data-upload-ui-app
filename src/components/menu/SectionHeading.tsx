import React from "react";
import { SectionHeading as SectionHeadingProps } from "./models/SectionHeading.interface";

const SectionHeading: React.FC<SectionHeadingProps> = ({ title }) => {
  return (
    <div className="menu-item pt-3 pb-1">
      <span className="menu-heading uppercase px-2.5 text-[11px] tracking-wider font-medium text-neutral-500">
        {title}
      </span>
    </div>
  );
};

export default SectionHeading;
