import { ExpandableCards } from "./experiences";
import type { CardData } from "./experiences";

const certifications: CardData[] = [
  {
    id: "cert-aws-saa",
    title: "AWS Certified Solutions Architect – Associate",
    subtitle: "Amazon Web Services (SAA-C03)",
    logo: "aws.svg",
    location: {
      str: "Verify on Credly",
      src: "https://www.credly.com/badges/587abda5-297e-4788-9d12-9ccd1c568189",
    },
    start_month: "Sept. 2026",
    description: [],
  },
  {
    id: "cert-ml-specialization",
    title: "Machine Learning Specialization",
    subtitle: "Stanford Online",
    logo: "stanford.png",
    location: {
      str: "Verify on Coursera",
      src: "https://www.coursera.org/account/accomplishments/specialization/AXEQ1NJV6V4B",
    },
    start_month: "Jul. 2025",
    description: [],
  },
];

export default function Certifications() {
  return <ExpandableCards id="certifications" cards={certifications} />;
}
