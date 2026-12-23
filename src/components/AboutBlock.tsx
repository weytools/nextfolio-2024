// import { Marquee } from "@/components/Marquee";

export default function AboutBlock() {
  return (
    <div className="relative" id="about">
      <div className="glass-border relative flex flex-col gap-2 rounded-lg bg-fin-blue/0">
        <div
          className="before:accent-background-rotating relative before:absolute before:-inset-px before:z-10 before:block before:rounded-lg"
          id="about"
        >
          <div className="relative block gap-2 rounded-lg border-fin-yellow/10 bg-fin-blue/50 p-12 pt-11 backdrop-blur-3xl">
            {/* <div className="absolute top-2 left-2 z-1 aspect-square w-6 rounded-tl-md border-t border-l border-white/20 " />
        <div className="absolute top-2 right-2 z-1 aspect-square w-6 rounded-tr-md border-t border-r border-white/20 " />
        <div className="absolute bottom-2 left-2 z-1 aspect-square w-6 rounded-bl-md border-b border-l border-white/20 " />
        <div className="absolute right-2 bottom-2 z-1 aspect-square w-6 rounded-br-md border-r border-b border-white/20 " /> */}
            <h2 className="relative mb-6 text-balance font-interTight text-6xl font-normal">
              Marketing experiences built for growth
            </h2>
            <h3 className="mb-2 text-lg font-light text-white/80">
              I build{" "}
              <span className="font-semibold italic text-white">
                scalable marketing platforms
              </span>{" "}
              and turn search and conversion opportunities into useful,
              high-performing experiences.
            </h3>
            <h3 className="mb-2 text-lg font-light text-white/80">
              From SEO/AEO-aware content to campaign landing pages, I ship
              <span className="font-semibold italic text-white">
                {" "}
                reusable components
              </span>{" "}
              that extend design resources without slowing teams down.
            </h3>
            {/* <h3 className="text-white/80  text-lg font-light mb-2">I create solutions that <span className="text-white italic font-semibold ">match company goals</span>, and fit within current workflows.</h3> */}
            <h3 className="mb-2 text-lg font-light text-white/80">
              I am collaborative,{" "}
              <span className="font-semibold italic text-white">
                cross-functional developer.
              </span>{" "}
              Working across departments with a skill for requirements
              elicitation and enhancing my speed to delivery via AI-assisted
              development.
            </h3>
            <h3 className="mb-2 text-lg font-light text-white/80">
              Autodidact by nature. From coding to carpentry, I love solving
              problems and{" "}
              <span className="font-semibold italic tracking-wider text-white">
                making things work
              </span>
              .
            </h3>

            {/* <Marquee gradient={false} autoFill={true} speed={120} gradientColor="#013A6355" gradientWidth={50} className="lg:max-w-sm xl:max-w-lg 2xl:max-w-full text-center mx-auto">
              <Image src="/checkmark.svg" alt="" width={16} height={16} className="mr-2 ml-6" />electrical
              <Image src="/checkmark.svg" alt="" width={16} height={16} className="mr-2 ml-6" />plumbing
              <Image src="/checkmark.svg" alt="" width={16} height={16} className="mr-2 ml-6" />HVAC
              <Image src="/checkmark.svg" alt="" width={16} height={16} className="mr-2 ml-6" />carpentry
              <Image src="/checkmark.svg" alt="" width={16} height={16} className="mr-2 ml-6" />small engines
              <Image src="/checkmark.svg" alt="" width={16} height={16} className="mr-2 ml-6" />appliance repair
              <Image src="/checkmark.svg" alt="" width={16} height={16} className="mr-2 ml-6" />midwifery
            </Marquee> */}
          </div>
        </div>
      </div>
    </div>
  );
}
