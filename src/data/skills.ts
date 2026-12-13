import htmlLogo from "../assets/stack-icons/html-logo.png";
import cssLogo from "../assets/stack-icons/css-logo.png";
import jsLogo from "../assets/stack-icons/js-logo.png";
import tsLogo from "../assets/stack-icons/ts-logo.webp";
import reactLogo from "../assets/stack-icons/react-logo.webp";
import figmaLogo from "../assets/stack-icons/figma-logo.png";
import githubLogo from "../assets/stack-icons/github-mark.png";
import bootstrapLogo from "../assets/stack-icons/bootstrap-logo.png";
import tailwindLogo from "../assets/stack-icons/tailwindcss-logo.png";
import nextjsLogo from "../assets/stack-icons/nextjs-logo.png";
import npmLogo from "../assets/stack-icons/npmjs-logo.png";


interface Skill {
  name: string;
  icon: string;
}

export const skills: Skill[] = [
  { name: "HTML", icon: htmlLogo },
  { name: "CSS", icon: cssLogo },
  { name: "JavaScript", icon: jsLogo },
  { name: "TypeScript", icon: tsLogo },
  { name: "React", icon: reactLogo },
  { name: "Figma", icon: figmaLogo },
  { name: "GitHub", icon: githubLogo },
  { name: "Bootstrap", icon: bootstrapLogo },
  { name: "Tailwind CSS", icon: tailwindLogo },
  { name: "Next.js", icon: nextjsLogo },
  { name: "npm", icon: npmLogo },
];