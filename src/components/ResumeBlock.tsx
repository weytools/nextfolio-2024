/* eslint-disable @next/next/no-img-element */
import { experience } from "@/data/experience";
import { FileText } from "lucide-react";
import Link from "next/link";
import type { CSSProperties } from "react";
export default function ResumeBlock() {
  return (
    // <div className="bg-gray p-8 rounded-lg flex flex-col gap-2">
    // <div className="relative before:block before:absolute before:-inset-px before:bg-lilac before:rounded-lg before:accent-background-rotating">
    <section className="relative w-full" id="experience">
      <h2 className="mb-8 font-interTight text-5xl font-normal">Experience</h2>
      <div className="glass-border rounded-lg bg-fin-blue/50 p-8 pt-7 backdrop-blur-3xl">
        <div className="space-y-8">
          <div className="flex items-baseline justify-between"></div>
          <div className="flex flex-col gap-y-12">
            {experience.map((e) => (
              <ResumeChunk key={e.dates} {...e} />
            ))}
          </div>
        </div>
        <div className="relative mt-16 text-center text-base">
          <Link
            href="/Resume-Isaac-Weymouth.pdf"
            target="_blank"
            className="shimmer-button resume-button inline-flex items-center gap-2 rounded-lg border border-transparent px-3 py-1 font-medium text-fin-cream shadow motion-reduce:before:hidden"
          >
            <FileText className="inline h-auto w-4" />
            Full Resume
          </Link>
          <div className="pointer-events-none absolute -top-1 flex w-full">
            <div className="mt-2 block h-px shrink-0 flex-grow self-center rounded-full bg-gradient-to-r from-white/20 via-white/50 to-white/50" />
            <h2 className="invisible mt-auto self-center px-8 py-1 text-center font-normal text-transparent text-white">
              <FileText className="inline h-auto w-4" />
              Full Resume
            </h2>
            <div className="mt-2 block h-px shrink-0 flex-grow self-center rounded-full bg-gradient-to-l from-white/20 via-white/50 to-white/50" />
          </div>
        </div>
      </div>
    </section>
    // </div>
    // </div>
  );
}
export type ChunkInfo = {
  dates: string;
  role: string;
  company: string;
  location: string;
  icon: string;
  techs: string[];
  responsibilities?: string[];
  continues?: boolean;
  continued?: boolean;
};

function ResumeChunk({
  dates,
  role,
  company,
  location,
  techs,
  responsibilities,
  continues,
  continued,
  icon,
}: ChunkInfo) {
  return (
    <>
      <div className="flex flex-row items-baseline gap-6">
        <div className="flex grow flex-col">
          <div className="mb-1 flex items-center">
            <div className="inline min-w-max rounded-md py-1 font-interTight text-xs uppercase text-fin-cream">
              {dates.replace(/-/g, `–`)}
            </div>
            <div className="ml-2 block h-px w-auto flex-grow bg-gradient-to-l from-white/20 via-white/50 to-white/80" />
          </div>
          <h3 className="mb-1 flex font-interTight text-3xl font-medium">
            {role}
          </h3>
          <p
            className={`mb-2 inline-flex items-center gap-x-3 text-balance text-white/80`}
          >
            <img
              className="inline h-4 w-4"
              alt={`${company} logo`}
              src={icon}
            />
            <span className="text-white">{company}</span>{" "}
            <span>{location}</span>
          </p>
          <ul className="mt-2 flex list-disc flex-col gap-2 pl-5 text-sm leading-relaxed text-white/80 marker:text-fin-orange">
            {responsibilities?.map((responsibility, i) => (
              <li key={i}>{responsibility}</li>
            ))}
          </ul>
          <ul className="group/ul mt-4 flex flex-row flex-wrap gap-x-3 gap-y-2">
            {techs.map((tech, i) => {
              const stagger: CSSProperties & { "--tech-border-delay": string } =
                { "--tech-border-delay": `${i * 50 - i * 30}ms` };

              return (
                <li
                  key={i}
                  style={stagger}
                  className="glass-border rounded-lg px-3 py-1 text-xs font-normal tracking-wide text-white/50 transition-[color,border-color] group-hover/ul:border-white/80 group-hover/ul:text-white/80 group-hover/ul:[transition-delay:0ms,var(--tech-border-delay)]"
                >
                  {tech}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </>
  );
}
function ResumeChunkOld({
  dates,
  role,
  company,
  location,
  responsibilities,
  continues,
  continued,
}: ChunkInfo) {
  return (
    <div className="relative">
      {/* <div className="bg-fin-yellow text-dark px-3 py-1 rounded-md text-sm font-medium inline-block">
        {company}
      </div> */}
      <div className="mb-4 flex items-baseline gap-6">
        <div className="flex flex-col">
          <h3 className="mb-1 text-xl font-bold">{role}</h3>
          {!continued && (
            <p className={`inline-block text-gray2`}>
              {company} <span className="mx-1">|</span> {location}
            </p>
          )}
        </div>
        {!continued && (
          <div className="h-px flex-grow self-center rounded-full bg-gradient-to-r from-blue/20 via-blue/80 to-blue/80"></div>
        )}
        {/* <div className="ml-auto bg-muted px-3 py-1 rounded-md text-sm font-medium">{company}</div> */}
        {/* after:h-[calc(100%+2rem)] after:bg-fin-yellow after:w-1 after:absolute after:block after:top-4 after:right-0 */}
        <div className="ml-auto inline-block self-center rounded-md bg-blue px-3 py-1 text-sm font-medium uppercase tracking-tight text-dark">
          {dates}
        </div>
      </div>
      <div className="flex flex-row">
        <ul
          className={`text-muted-foreground ml-6 list-disc space-y-3 marker:text-fin-yellow`}
        >
          {responsibilities.map((r, i) => (
            <li key={i} className="">
              {r}
            </li>
          ))}
        </ul>
        {true && (
          <div className="-mb-10 -mt-5 ml-4 mr-3 w-px flex-shrink-0 rounded-full bg-gradient-to-b from-blue/80 via-blue/80 to-blue/20"></div>
        )}
      </div>
    </div>
  );
}
