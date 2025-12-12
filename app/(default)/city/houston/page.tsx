export default function CityHouston() {
    return (
      <section className="relative">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="pb-5 pt-32 md:pb-5 md:pt-40">
            <div className="pb-12 md:pb-5">
                <div className="flex items-center justify-center">
                      <div className="relative overflow-hidden before:absolute before:top-0 before:start-1/2">
                        <div className="max-w-[85rem] mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-10">
                          
                          {/* Title */}
                          <div className="my-5 text-center mx-auto py-10">
                            <h1 className="block font-bold text-gray-800 text-3xl md:text-4xl lg:text-5xl dark:text-neutral-200">
                              Signpost Rentals in Houston, TX
                            </h1>
                          </div>
                          {/* End Title */}

                          <div className="mt-5 max-w-3xl mx-auto">
                            <h1 className="block font-bold text-gray-800 text-xl md:text-2xl lg:text-2xl dark:text-neutral-200 my-2">
                              Introduction
                            </h1>
                            <p className="text-lg text-gray-600 dark:text-neutral-400">
                              Welcome to Prospect Post, Houston’s premier signpost rental service! Whether you're a real estate professional, business owner, or anyone needing high-quality signpost rentals, we’ve got you covered. Our services cater to the Greater Houston area, offering durable natural cedar and white-painted signposts, efficient installation, and reliable removal—all supported by our streamlined online dashboard system.
                            </p>
                          </div>

                          <div className="mt-5 max-w-3xl mx-auto">
                            <h1 className="block font-bold text-gray-800 text-xl md:text-2xl lg:text-2xl dark:text-neutral-200 my-2">
                              Service Area Map
                            </h1>
                            <p className="text-lg text-gray-600 dark:text-neutral-400 pb-5">
                              We proudly service Houston with a standard coverage radius of 25 miles from our designated home zip code. Use our interactive service map below to see if your location qualifies. For areas outside our standard coverage, additional mileage fees may apply.
                            </p>
                            <div className="relative w-full h-96">
                                <iframe className="absolute top-0 left-0 w-full h-full"
                                    src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d12080.73732861526!2d-74.0059418!3d40.7127847!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zM40zMDA2JzEwLjAiTiA3NMKwMjUnMzcuNyJX!5e0!3m2!1sen!2sus!4v1648482801994!5m2!1sen!2sus"
                                    frameBorder={0} style={{border:0}} aria-hidden="false" tabIndex={0}>
                                </iframe>
                            </div>
                          </div>

                          {/* Buttons */}
                          {/* <div className="mt-8 gap-3 flex justify-center">
                            <a className="inline-flex justify-center items-center gap-x-3 text-center bg-gradient-to-tl from-blue-600 to-violet-600 hover:from-violet-600 hover:to-blue-600 focus:outline-none focus:from-violet-600 focus:to-blue-600 border border-transparent text-white text-sm font-medium rounded-full py-3 px-4" href="#">
                              <svg className="shrink-0 size-4" xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                                <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.012 8.012 0 0 0 16 8c0-4.42-3.58-8-8-8z"></path>
                              </svg>
                              Continue with Github
                            </a>
                          </div> */}
                          {/* End Buttons */}
                        </div>
                      </div>
                </div>
            </div>
            </div>
        </div>
      </section>
    )
}