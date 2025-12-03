import { Certifications as CertificationsFeature } from "@/features/certifications";

interface StudentOutreachProps {
  heading?: string;
  description?: string;
  filteredCertifications?: Parameters<
    typeof CertificationsFeature
  >[0]["filteredCertifications"];
}

//todo: add the date of completion logo of the organisation
const Certifications = (props: StudentOutreachProps) => {
  return <CertificationsFeature {...props} />;
};

export { Certifications };
