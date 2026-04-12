import {
  FilePy, Brain, ChartScatter, Table, MathOperations, TextT,
  FileHtml, FileJs, Wind, FrameCorners,
  Database, Plugs, TelegramLogo, Lightning,
  GitBranch, GithubLogo, TerminalWindow, CodeBlock, Triangle, LinuxLogo
} from "@phosphor-icons/react/dist/ssr";

export const skillCategories = [
  {
    number: "01",
    title: "AI & Machine Learning",
    subtitle: "Intelligent Systems & Models",
    badges: [
      { label: "PYTHON", Icon: FilePy },
      { label: "TENSORFLOW", Icon: Brain },
      { label: "SCIKIT-LEARN", Icon: ChartScatter },
      { label: "PANDAS", Icon: Table },
      { label: "NUMPY", Icon: MathOperations },
      { label: "NLP", Icon: TextT },
    ],
  },
  {
    number: "02",
    title: "Frontend Eng.",
    subtitle: "Interactive Web Interfaces",
    badges: [
      { label: "HTML/CSS", Icon: FileHtml },
      { label: "JAVASCRIPT", Icon: FileJs },
      { label: "TAILWIND CSS", Icon: Wind },
      { label: "NEXT.JS", Icon: FrameCorners },
    ],
  },
  {
    number: "03",
    title: "Backend & API",
    subtitle: "Scalable Server Architectures",
    badges: [
      { label: "MYSQL", Icon: Database },
      { label: "REST APIS", Icon: Plugs },
      { label: "TELEGRAM API", Icon: TelegramLogo },
      { label: "FASTAPI", Icon: Lightning },
    ],
  },
  {
    number: "04",
    title: "Devops & Tools",
    subtitle: "Infrastructure & Environment",
    badges: [
      { label: "GIT", Icon: GitBranch },
      { label: "GITHUB", Icon: GithubLogo },
      { label: "VS CODE", Icon: TerminalWindow },
      { label: "JUPYTER", Icon: CodeBlock },
      { label: "VERCEL", Icon: Triangle },
      { label: "LINUX", Icon: LinuxLogo },
    ],
  },
];
