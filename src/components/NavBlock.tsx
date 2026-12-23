import { ChartNoAxesCombined, Dot, MonitorCheck } from "lucide-react";
const sections = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
];
export default function NavBlock({ activeSection }: { activeSection: string }) {
  console.log("Active section:", activeSection);
  return (
    <div className="text-center lg:text-left">
      <TaglineBlock />
      <h1 className="relative mb-4 text-balance font-interTight text-6xl font-normal">
        Isaac Weymouth
      </h1>
      <h2 className="tracking mb-6 text-lg font-normal text-white/100">
        Senior web developer{" "}
        <span className="font-normal text-white/65">for</span> search-driven
        marketing experiences
      </h2>
      <ul className="mb-14 hidden flex-col justify-center gap-2 text-lg font-normal text-white/80 lg:mb-0 lg:mt-24 lg:flex lg:justify-start lg:gap-4">
        {sections.map((section) => (
          <li key={section.id}>
            <a
              href={`#${section.id}`}
              className={`flex transition-colors duration-200 ${
                activeSection === section.id ? "text-white" : "text-white/50"
              }`}
            >
              {section.label}
              <div
                className={`via-current/50 to-current/20 ml-8 mt-4 block h-px w-auto flex-grow bg-gradient-to-r from-current transition-colors ${
                  activeSection === section.id
                    ? "text-fin-yellow"
                    : "text-white/20"
                }`}
              />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

const TaglineBlock = ({
  center,
  border,
}: {
  center?: boolean;
  border?: boolean;
}) => (
  <div
    className={`${
      center == true ? "mx-auto justify-self-center" : "inline-flex flex-col"
    } ${border == true ? "border border-lilac px-4 py-2 pb-3" : ""} rounded-lg text-sm font-normal text-fin-orange`}
  >
    <p className="mb-1 flex justify-between">
      <ChartNoAxesCombined />
      <Dot className="animate-pulsebig" />
      <Dot className="animate-pulsebig [animation-delay:.25s]" />
      <Dot className="animate-pulsebig [animation-delay:.5s]" />
      <Dot className="animate-pulsebig [animation-delay:.75s]" />
      {/* <Dot className="animate-pulse [animation-delay:2s]" /> */}
      <MonitorCheck />
    </p>

    <p className="mb-6 text-base text-fin-orange/80">
      Turning <span className="font-normal text-fin-orange">KPI&rsquo;s</span>{" "}
      into <span className="font-normal text-fin-orange">API&rsquo;s</span>
    </p>
  </div>
);
