export const SOCIAL_LINKS = [
  {
    key: "github",
    text: "Github",
    label: "Github",
    iconClass: { line: "ri-github-line", fill: "ri-github-fill" },
    href: "https://github.com/falahsuta",
  },
  {
    key: "linkedin",
    text: "Linkedin",
    label: "Linkedin",
    iconClass: { line: "ri-linkedin-line", fill: "ri-linkedin-fill" },
    href: "https://www.linkedin.com/in/falah-sutawindaya/",
  },
  {
    key: "instagram",
    text: "Instagram",
    label: "Instagram",
    iconClass: { line: "ri-instagram-line", fill: "ri-instagram-fill" },
    href: "https://instagram.com/falahsutawindaya",
  },
  {
    key: "resume",
    text: "Resume",
    label: "Resume/CV",
    iconClass: { line: "ri-suitcase-line", fill: "ri-suitcase-fill" },
    href: "https://drive.google.com/file/d/1dYWr1NCV16PZShSKMlLmCFy-BZ0gVm_b/view?usp=share_link",
    rep: "Resume/CV",
  },
];

export const getSocialLink = (key) =>
  SOCIAL_LINKS.find((item) => item.key === key);
