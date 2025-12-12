import PageIllustration from "@/components/page-illustration";

export default function About() {
  return (
    <section id="about_section" className="relative">
      <PageIllustration />
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="pb-5 pt-32 md:pb-5 md:pt-40">
          <div className="pb-12 md:pb-5">
              {/* About page */}
              <div className="mb-10">
                <div className="mb-10 max-w-2xl text-center mx-auto">
                  <h1 className="block font-bold text-gray-800 text-4xl md:text-5xl lg:text-6xl dark:text-neutral-200">
                    <span className="bg-clip-text bg-gradient-to-tl from-blue-600 to-violet-600 text-transparent">Who We Are</span>
                  </h1>
                </div>

                <div className="mt-5 max-w-3xl text-center mx-auto">
                  <p className="text-lg text-gray-600 dark:text-neutral-400">
                    Prospect Post specializes in high-quality signpost installation and removal services designed to simplify advertising for realtors and marketers. With a focus on durability, compliance, and customer satisfaction, we aim to deliver exceptional service for your marketing needs.
                  </p>
                </div>
              </div>

              <div className="mx-auto max-w-md overflow-hidden rounded-xl bg-white shadow-md md:max-w-2xl py-6">
                <div className="md:flex">
                  <div className="p-8">
                    <div className="text-xl font-semibold tracking-wide text-indigo-500 uppercase text-center">Our Commitment to Customer Support</div>
                    <p className="mt-2 text-gray-500">
                    Our team is dedicated to providing outstanding customer care, from the moment you place an order to the installation and removal of your signpost. We house your inventory in our warehouse at no additional cost to ensure fast, reliable installations.
                    </p>
                  </div>
                </div>
              </div>

              

              {/* Card Blog */}
              <div className="max-w-[85rem] px-4 py-20 sm:px-6 lg:px-8 lg:py-20 mx-auto">
                {/* Title */}
                <div className="max-w-2xl mx-auto text-center mb-8 lg:mb-8">
                  <h2 className="text-2xl font-bold md:text-4xl md:leading-tight dark:text-white text-[#1E3454]">Why Choose Us?</h2>
                  <p className="mt-1 text-gray-600 dark:text-neutral-400">Stay in the know with insights from industry experts.</p>
                </div>
                {/* End Title */}

                {/* Grid */}
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {/* Card */}
                  <a className="group flex flex-col focus:outline-none" href="#">
                    <div className="mt-7">
                      <h3 className="text-xl font-semibold text-gray-800 group-hover:text-gray-600 dark:text-neutral-300 dark:group-hover:text-white">
                        Compliance-Driven
                      </h3>
                      <p className="mt-3 text-gray-800 dark:text-neutral-200">
                        Adhering to Texas811 digging laws for community safety.
                      </p>
                    </div>
                  </a>
                  {/* End Card */}

                  {/* Card */}
                  <a className="group flex flex-col focus:outline-none" href="#">
                    <div className="mt-7">
                      <h3 className="text-xl font-semibold text-gray-800 group-hover:text-gray-600 dark:text-neutral-300 dark:group-hover:text-white">
                        Eco-Friendly Practices
                      </h3>
                      <p className="mt-3 text-gray-800 dark:text-neutral-200">
                        We use sustainable materials like natural cedar wood.
                      </p>
                    </div>
                  </a>
                  {/* End Card */}

                  {/* Card */}
                  <a className="group flex flex-col focus:outline-none" href="#">
                    <div className="mt-7">
                      <h3 className="text-xl font-semibold text-gray-800 group-hover:text-gray-600 dark:text-neutral-300 dark:group-hover:text-white">
                        Tech-Enabled Solutions
                      </h3>
                      <p className="mt-3 text-gray-800 dark:text-neutral-200">
                        From NFC-embedded signposts to real-time notifications, we leverage technology to make the process seamless.
                      </p>
                    </div>
                  </a>
                  {/* End Card */}
                </div>
                {/* End Grid */}
              </div>
              {/* End Card Blog */}

              <div className="max-w-2xl mx-auto text-center mb-10">
                <h2 className="text-3xl leading-tight font-bold md:text-4xl md:leading-tight lg:text-5xl lg:leading-tight bg-clip-text bg-gradient-to-r from-violet-600 to-fuchsia-700 text-transparent">
                  Our Vision
                </h2>
                <p className="mt-2 lg:text-lg text-gray-800 dark:text-neutral-200">
                  To be the trusted leader in signpost installation services, helping marketers and realtors achieve their goals efficiently and effectively.
                </p>
              </div>

          </div>
        </div>
      </div>
    </section>
  )
}