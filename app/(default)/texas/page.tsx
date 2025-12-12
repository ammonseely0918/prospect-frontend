
export default function Texas() {
  return (
    <section className="relative">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="pb-5 pt-32 md:pb-5 md:pt-40">
          <div className="pb-12 md:pb-5">
              
            <div className="max-w-3xl px-4 pt-6 lg:pt-10 pb-12 sm:px-6 lg:px-8 mx-auto">
                <div className="max-w-2xl">

                    {/* Content */}
                    <div className="space-y-5 md:space-y-8">
                        <div className="space-y-3">
                            <h2 className="text-2xl font-bold md:text-3xl dark:text-white text-center">Prospect Post – Serving Texas Home Sellers with Exceptional Listing Services</h2>

                            <p className="text-lg text-gray-800 dark:text-neutral-200">
                                Prospect Post is proud to offer our superior listing services to home sellers across Texas, starting with Houston and Austin. Our mission is to provide homeowners with a smarter, more cost-effective way to list and sell their properties while delivering expert guidance, professional marketing, and outstanding support.
                            </p>
                        </div>

                        

                        <div className="space-y-3">
                            <h3 className="text-2xl font-semibold dark:text-white">Where We Operate in Texas</h3>
                        </div>

                        <ul className="list-disc list-outside space-y-5 ps-5 text-lg text-gray-800 dark:text-neutral-200">
                            <li className="ps-2">
                                <strong>Houston, TX</strong> – Covering a 25-mile radius from Houston’s central zip code, ensuring comprehensive support for sellers across the greater Houston area.
                            </li>
                            <li className="ps-2">
                                <strong>Austin, TX</strong> – We extend our services within a 25-mile radius of Austin’s home zip code, helping sellers in and around the capital city maximize their home’s visibility.
                            </li>
                        </ul>

                        <p className="text-lg text-gray-800 dark:text-neutral-200">
                            Our interactive map below highlights our service areas, giving you a clear view of where we operate. Whether you're in Houston or Austin, you can count on Prospect Post to provide a seamless and stress-free selling experience.
                        </p>

                        <div className="relative w-full h-96">
                            <iframe className="absolute top-0 left-0 w-full h-full"
                                src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d12080.73732861526!2d-74.0059418!3d40.7127847!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zM40zMDA2JzEwLjAiTiA3NMKwMjUnMzcuNyJX!5e0!3m2!1sen!2sus!4v1648482801994!5m2!1sen!2sus"
                                frameBorder={0} style={{border:0}} aria-hidden="false" tabIndex={0}>
                            </iframe>
                        </div>
                        <p className="text-lg text-gray-800 dark:text-neutral-200">
                            Stay tuned as we continue to expand our service areas across Texas!
                        </p>

                    </div>
                    {/* End Content */}
                </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}