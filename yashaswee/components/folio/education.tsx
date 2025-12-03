import React from "react";

import { Education as EducationFeature } from "@/features/education";

interface EducationProps {
  title?: string;
  filteredData?: Parameters<typeof EducationFeature>[0]["filteredData"];
  gridCols?: string;
}

const Education = (props: EducationProps) => {
  return <EducationFeature {...props} />;
};

export { Education };
