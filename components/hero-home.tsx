import Image from "next/image";
import PageIllustration from "@/components/page-illustration";
import Avatar01 from "@/public/images/avatar-01.jpg";
import Avatar02 from "@/public/images/avatar-02.jpg";
import Avatar03 from "@/public/images/avatar-03.jpg";
import Avatar04 from "@/public/images/avatar-04.jpg";
import Avatar05 from "@/public/images/avatar-05.jpg";
import Avatar06 from "@/public/images/avatar-06.jpg";

export default function HeroHome() {
  return (
    <section className="relative">
      <PageIllustration />
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Hero content */}
        <div className="pb-5 pt-32 md:pb-5 md:pt-40">
          {/* Card Blog */}
          <div className="">
            {/* Grid */}
            <div className="grid sm:grid-cols-3 sm:items-center gap-8">
              <div className="sm:order-2">
                <div className="relative pt-[50%] sm:pt-[100%] rounded-lg">
                  <img className="size-full absolute top-0 start-0 object-cover rounded-2xl" src="https://images.unsplash.com/photo-1528291954423-c0c71c12baeb?q=80&w=560&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Blog Image"/>
                </div>
              </div>

              <div className="sm:order-1 col-span-2 h-full p-8 bg-blue-400 rounded-2xl flex items-center">
                <div>
                  <h2 className="text-2xl font-bold md:text-3xl lg:text-4xl lg:leading-tight xl:text-5xl xl:leading-tight text-gray-400 dark:text-neutral-200">
                    <p className="dark:text-neutral-300 dark:hover:text-gray-400 dark:focus:text-white">
                      High-Quality Sign Post Installation Services Across Texas
                    </p>
                  </h2>

                  <div className="mt-5">
                    <p className="inline-flex items-center gap-x-1.5 text-white decoration-2 font-xl dark:text-blue-500">
                      Make Your Marketing Easier
                    </p>
                  </div>
                </div>                
              </div>
            </div>
            {/* End Grid */}
          </div>
          {/* End Card Blog */}
          {/* Section header */}
          {/* <div className="pb-12 text-center md:pb-5">
            <h1
              className="mb-6 border-y text-4xl font-bold [border-image:linear-gradient(to_right,transparent,theme(colors.slate.300/.8),transparent)1] md:text-5xl"
              data-aos="zoom-y-out"
              data-aos-delay={150}
            >
              High-Quality Sign Post Installation Services <br className="max-lg:hidden" />
              Across Texas
            </h1>
            <div className="mx-auto max-w-3xl">
              <p
                className="mb-8 text-lg text-gray-700"
                data-aos="zoom-y-out"
                data-aos-delay={300}
              >
                Make Your Marketing Easier
              </p>
            </div>
          </div> */}
          {/* Hero image */}
          {/* <div
            className="mx-auto max-w-3xl"
            data-aos="zoom-y-out"
            data-aos-delay={600}
          >
            <div className="relative aspect-video rounded-2xl bg-gray-900 px-5 py-3 shadow-xl before:pointer-events-none before:absolute before:-inset-5 before:border-y before:[border-image:linear-gradient(to_right,transparent,theme(colors.slate.300/.8),transparent)1] after:absolute after:-inset-5 after:-z-10 after:border-x after:[border-image:linear-gradient(to_bottom,transparent,theme(colors.slate.300/.8),transparent)1]">
              <div className="relative mb-8 flex items-center justify-between before:block before:h-[9px] before:w-[41px] before:bg-[length:16px_9px] before:[background-image:radial-gradient(circle_at_4.5px_4.5px,_theme(colors.gray.600)_4.5px,_transparent_0)] after:w-[41px]">
                <span className="text-[13px] font-medium text-white">
                  cruip.com
                </span>
              </div>
              <div className="font-mono text-gray-500 [&_span]:opacity-0">
                <span className="animate-[code-1_10s_infinite] text-gray-200">
                  npm login
                </span>{" "}
                <span className="animate-[code-2_10s_infinite]">
                  --registry=https://npm.pkg.github.com
                </span>
                <br />
                <span className="animate-[code-3_10s_infinite]">
                  --scope=@phanatic
                </span>{" "}
                <span className="animate-[code-4_10s_infinite]">
                  Successfully logged-in.
                </span>
                <br />
                <br />
                <span className="animate-[code-5_10s_infinite] text-gray-200">
                  npm publish
                </span>
                <br />
                <span className="animate-[code-6_10s_infinite]">
                  Package published.
                </span>
              </div>
            </div>
          </div> */}
        </div>
      </div>
    </section>
  );
}
