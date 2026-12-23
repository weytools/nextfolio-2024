/* eslint-disable @next/next/no-img-element */
import { type ProjectInfo, projects } from "@/data/projects";
import { Images, Play } from "lucide-react";
import {
  type CSSProperties,
  type MouseEvent,
  type RefObject,
  useId,
  useRef,
  useState,
} from "react";

export default function ResumeBlock() {
  let aiTaglineIndex = -1;
  return (
    // <div className="bg-gray p-8 rounded-lg flex flex-col gap-2">
    // <div className="relative before:block before:absolute before:-inset-px before:bg-lilac before:rounded-lg before:accent-background-rotating">
    <section id="projects" className="relative w-full">
      <div className="space-y-8">
        <div className="flex items-baseline justify-between">
          <h2 className="font-interTight text-5xl font-normal">Projects</h2>
        </div>
        <div className="flex flex-col gap-y-12">
          {projects.map((e) => {
            if (e.preAI) aiTaglineIndex++;
            return (
              <ProjectCard
                aiTaglineIndex={aiTaglineIndex}
                key={e.title}
                {...e}
              />
            );
          })}
        </div>
      </div>
    </section>
    // </div>
    // </div>
  );
}
const aiTaglines = [
  "Powered by Stack Overflow",
  "Vintage hand-written code",
  "Zero tokens spent",
  "All natural",
  "100% human-generated",
];
const getAiTagline = (i: number) => aiTaglines[i];
const projectButtonClass =
  "shimmer-button inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-transparent py-1 p-2 text-sm font-medium text-dark shadow " +
  "[background:linear-gradient(135deg,theme(colors.fin-yellow),theme(colors.resend-blue))_padding-box,linear-gradient(315deg,color-mix(in_srgb,theme(colors.fin-yellow)_85%,theme(colors.dark)),color-mix(in_srgb,theme(colors.resend-blue)_75%,theme(colors.white)))_border-box]";

function ProjectCard(props: ProjectInfo) {
  const galleryRef = useRef<HTMLDialogElement>(null);
  const openGallery = () => galleryRef.current?.showModal();

  return (
    <div className="glass-border group relative flex flex-col gap-6 rounded-2xl bg-fin-blue-light/50 backdrop-blur-3xl md:flex-row">
      {/* Content */}
      <div className="flex flex-1 flex-col gap-2 p-5">
        <div className="mb-1 flex items-center">
          <div className="inline min-w-max rounded-md py-1 font-interTight text-xs uppercase text-fin-cream">
            {props.subtitle}
          </div>
          <div className="ml-2 block h-px w-auto flex-grow bg-gradient-to-l from-white/20 via-white/50 to-white/80" />
        </div>
        <div className="flex-row justify-between lg:flex">
          <h3 className="flex items-center gap-2 font-interTight text-3xl font-medium text-white">
            {props.title}
          </h3>
          {props.preAI && (
            <span className="font-mono lg:rotate-2flex-wrap my-1 inline-flex -rotate-2 items-baseline gap-x-2 self-start rounded-sm border border-dashed border-fin-yellow px-2 py-1 text-xs text-fin-yellow">
              <strong className="uppercase tracking-wider">Pre-AI · </strong>
              <span className="italic">
                {getAiTagline(props.aiTaglineIndex)}
              </span>
            </span>
          )}
        </div>
        <div className="flex flex-row flex-wrap gap-8 lg:flex-nowrap">
          <div className="lg:order-0 order-1">
            <div className="prose prose-sm prose-invert mb-4 mt-1 max-w-none text-white/90">
              {props.description}
            </div>
            <div className="flex flex-wrap gap-2">
              {props.screenshots && (
                <button
                  type="button"
                  aria-haspopup="dialog"
                  onClick={openGallery}
                  className={projectButtonClass}
                >
                  View screenshots
                </button>
              )}
              {props.buttons.map((btn, i) =>
                btn.ref ? (
                  <a
                    key={i}
                    href={btn.ref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${projectButtonClass} ${btn.isSource ? "ring-2 ring-fin-yellow/60 ring-offset-2" : ""}`}
                  >
                    {btn.label}
                  </a>
                ) : null,
              )}
            </div>
          </div>
          {props.screenshots ? (
            <ScreenshotGallery
              title={props.title}
              screenshots={props.screenshots}
              dialogRef={galleryRef}
              onOpen={openGallery}
            />
          ) : props.video ? (
            <VideoPlayer
              video={props.video}
              image={props.image}
              alt={props.imageAlt}
            />
          ) : (
            <img
              src={props.image}
              alt={props.imageAlt}
              className="order-0 h-auto w-full object-contain lg:order-1 lg:w-80"
              loading="lazy"
            />
          )}
        </div>

        <ul className="group/ul mt-4 flex flex-wrap gap-2">
          {props.footer.map((tech, i) => {
            const stagger: CSSProperties & { "--tech-border-delay": string } = {
              "--tech-border-delay": `${i * 50 - i * 30}ms`,
            };
            return (
              <li
                key={i}
                style={stagger}
                className="glass-border rounded-lg px-3 py-1 text-xs font-normal tracking-wide text-white/50 transition-colors group-hover/ul:border-white/80 group-hover/ul:text-white/80 group-hover/ul:[transition-delay:var(--tech-border-delay)]"
              >
                {tech}
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

function ScreenshotGallery({
  title,
  screenshots,
  dialogRef,
  onOpen,
}: {
  title: string;
  screenshots: NonNullable<ProjectInfo["screenshots"]>;
  dialogRef: RefObject<HTMLDialogElement>;
  onOpen: () => void;
}) {
  const dialogTitleId = useId();
  const pressedBackdrop = useRef(false);
  const cover = screenshots[0];
  const [selected, setSelected] = useState(cover);

  function isBackdropEvent(event: MouseEvent<HTMLDialogElement>) {
    if (event.target !== event.currentTarget) return false;
    const { left, right, top, bottom } =
      event.currentTarget.getBoundingClientRect();
    return (
      event.clientX < left ||
      event.clientX >= right ||
      event.clientY < top ||
      event.clientY >= bottom
    );
  }

  return (
    <div className="w-full lg:order-1 lg:w-80 lg:shrink-0">
      <button
        type="button"
        aria-haspopup="dialog"
        onClick={onOpen}
        className="group/gallery block w-full overflow-hidden rounded-lg border border-white/30 bg-white/10 text-left text-white hover:bg-white/20"
      >
        <span className="group/image relative block">
          <img
            src={cover.src}
            alt=""
            className="h-auto w-full"
            loading="lazy"
          />
          <span
            aria-hidden="true"
            className="bg-black/30 group-hover/gallery:bg-black/40 absolute inset-0 flex items-center justify-center transition-colors"
          >
            <span className="rounded-full bg-fin-yellow p-3 text-fin-dark-blue shadow-lg transition-transform will-change-transform group-hover/image:scale-110">
              <Images size={24} />
            </span>
          </span>
        </span>
        {/* <span className="block px-3 py-2 text-sm font-medium">
          View {screenshots.length} screenshots
        </span> */}
      </button>
      <dialog
        ref={dialogRef}
        aria-labelledby={dialogTitleId}
        onClose={() => setSelected(cover)}
        onPointerDown={(event) => {
          pressedBackdrop.current = isBackdropEvent(event);
        }}
        onClick={(event) => {
          if (pressedBackdrop.current && isBackdropEvent(event)) {
            event.currentTarget.close();
          }
          pressedBackdrop.current = false;
        }}
        className="max-h-[90dvh] w-11/12 max-w-6xl overflow-y-auto rounded-2xl border border-white/30 bg-fin-dark-blue p-4 text-white [scrollbar-color:theme(colors.fin-yellow)_theme(colors.fin-blue)] backdrop:bg-fin-dark-blue/40 backdrop:backdrop-blur-[2px] sm:p-6 [&::-webkit-scrollbar-thumb]:bg-fin-yellow [&::-webkit-scrollbar-track]:bg-fin-blue [&::-webkit-scrollbar]:w-3"
      >
        <div className="mb-4 flex items-center justify-between gap-4">
          <h4 id={dialogTitleId} className="font-interTight text-xl">
            {title} screenshots
          </h4>
          <form method="dialog">
            <button
              type="submit"
              className="rounded-lg border border-white/30 px-3 py-2 text-sm hover:bg-white/20"
            >
              Close
            </button>
          </form>
        </div>
        <div
          className="mb-4 flex flex-wrap gap-2"
          role="group"
          aria-label="Screenshot steps"
        >
          {screenshots.map((screenshot) => (
            <button
              key={screenshot.src}
              type="button"
              aria-pressed={selected === screenshot}
              onClick={() => setSelected(screenshot)}
              className="rounded-lg border border-white/30 px-3 py-2 text-sm hover:bg-white/20 aria-pressed:bg-fin-yellow aria-pressed:text-fin-dark-blue"
            >
              {screenshot.label}
            </button>
          ))}
        </div>
        <figure>
          <img
            src={selected.src}
            alt={selected.alt}
            className="h-auto w-full rounded-lg"
            loading="lazy"
          />
          <figcaption className="mt-3 flex flex-wrap items-baseline justify-between gap-2 text-sm">
            <span>{selected.caption}</span>
            <a
              href={selected.src}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4"
            >
              Open full size (new tab)
            </a>
          </figcaption>
        </figure>
      </dialog>
    </div>
  );
}

function VideoPlayer({
  video,
  image,
  alt,
}: {
  video: string;
  image: string;
  alt: string;
}) {
  const [isPlaying, setIsPlaying] = useState(false);

  const startVideo = () => {
    setIsPlaying(true);
  };

  return (
    <div className="order-0 flex-basis-[320px] relative h-auto w-full lg:order-1">
      {isPlaying ? (
        <video
          src={video}
          className="h-auto w-full object-contain md:w-96"
          autoPlay
          loop
          muted
          controls
          playsInline
        />
      ) : (
        <div
          className="group/image relative cursor-pointer lg:w-80"
          onClick={startVideo}
        >
          <img
            src={image}
            alt={alt}
            className="h-auto w-full object-contain"
            loading="lazy"
          />
          <div className="bg-black/30 hover:bg-black/40 absolute inset-0 flex items-center justify-center transition-opacity">
            <div className="rounded-full bg-fin-yellow p-3 text-fin-dark-blue shadow-lg transition-transform will-change-transform group-hover/image:scale-110">
              <Play size={24} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
