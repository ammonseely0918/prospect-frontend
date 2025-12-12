import Link from "next/link";
import PPLogo from "./pp-logo";
import Image from "next/image";
import { redirect, usePathname } from 'next/navigation'
import { scrollToElement } from "@/app/lib/utility";

export default function Footer({ border = false }: { border?: boolean }) {
  const pathname = usePathname()

  const onClickAbout = (e: any) => {
    e.preventDefault()
    if (pathname === '/') {
      scrollToElement('about_section')
    } else {
      redirect(`/#about_section`)
    }
   }

  return (
    <footer className="bg-white">
      <div className="bg-blue-400 mx-auto max-w-6xl px-4 sm:px-6 text-white rounded-t-3xl">
        {/* Top area: Blocks */}
        <div
          className={`grid gap-10 py-8 sm:grid-cols-12 md:py-12 ${border ? "border-t [border-image:linear-gradient(to_right,transparent,theme(colors.slate.200),transparent)1]" : ""}`}
        >
          {/* 1st block */}
          <div className="space-y-2 sm:col-span-12 lg:col-span-4 p-3 mx-auto">
            <div className="">
              <div className="flex items-center space-x-4">
                <img src="pp-logo.svg" alt="Prospect Post Logo" className="h-24" />
              </div>
              <div className="mt-5">
                <ul className="flex gap-1">
                  <li>
                    <Link
                      className="flex items-center justify-center bg-blue-500 rounded-full p-1"
                      href="#0"
                      aria-label="Facebook"
                    >
                      <Image
                        src="/images/icons8-facebook.svg"
                        width={24}
                        height={24}
                        alt="Prospect Post Logo"
                      />
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="flex items-center justify-center bg-blue-500 rounded-full p-1"
                      href="#0"
                      aria-label="Instagram"
                    >
                      <Image
                        src="/images/icons8-instagram.svg"
                        width={24}
                        height={24}
                        alt="Prospect Post Logo"
                      />
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="flex items-center justify-center bg-blue-500 rounded-full p-1"
                      href="#0"
                      aria-label="Linkedin"
                    >
                      <Image
                        src="/images/icons8-linkedin.svg"
                        width={24}
                        height={24}
                        alt="Prospect Post Logo"
                      />
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="flex items-center justify-center bg-blue-500 rounded-full p-1"
                      href="#0"
                      aria-label="Tiktok"
                    >
                      <Image
                        src="/images/icons8-tiktok.svg"
                        width={24}
                        height={24}
                        alt="Prospect Post Logo"
                      />
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* 2nd block */}
          <div className="space-y-2 sm:col-span-6 md:col-span-4 lg:col-span-2 p-4">
            <h3 className="text-md font-medium">Company</h3>
            <ul className="space-y-2 text-xs">
              <li>
                <Link
                  className="transition hover:text-gray-300"
                  href="javascript:void(0);"
                  onClick={(e) => onClickAbout(e)}
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  className="transition hover:text-gray-300"
                  href="/contact"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* 3th block */}
          <div className="space-y-2 sm:col-span-6 md:col-span-4 lg:col-span-2 p-4">
            <h3 className="text-md font-medium">Resources</h3>
            <ul className="space-y-2 text-xs">
              <li>
                <Link
                  className="transition hover:text-gray-300"
                  href="#0"
                >
                  Help
                </Link>
              </li>
              <li>
                <Link
                  className="transition hover:text-gray-300"
                  href="#0"
                >
                  Buyers
                </Link>
              </li>
              <li>
                <Link
                  className="transition hover:text-gray-300"
                  href="#0"
                >
                  Sellers
                </Link>
              </li>
              <li>
                <Link
                  className="transition hover:text-gray-300"
                  href="#0"
                >
                  Directory
                </Link>
              </li>
            </ul>
          </div>

          {/* 4th block */}
          <div className="space-y-2 sm:col-span-6 md:col-span-4 lg:col-span-2 p-4">
            <h3 className="text-md font-medium">Legal</h3>
            <ul className="space-y-2 text-xs">
              <li>
                <Link
                  className="transition hover:text-gray-300"
                  href="#0"
                >
                  Terms & Policies
                </Link>
              </li>
              <li>
                <Link
                  className="transition hover:text-gray-300"
                  href="#0"
                >
                  Refund
                </Link>
              </li>
            </ul>
          </div>

          {/* 5th block */}
          <div className="space-y-2 sm:col-span-6 md:col-span-4 lg:col-span-2 p-4">
            <h3 className="text-md font-medium">Service Areas</h3>
            <ul className="space-y-2 text-xs">
              <li>
                <Link
                  className="transition hover:text-gray-300"
                  href="/texas"
                >
                  Texas
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="bg-blue-400 mx-auto max-w-6xl py-3 dark:bg-neutral-800 text-center rounded-b-3xl" style={{borderTop: '1px solid white'}}>
        <div className="max-w-[85rem] mx-auto px-4 sm:px-6 lg:px-8 text-sm">
          <p className="text-white">&copy; Copyrights Prospect Post 2025 - All rights reserved.</p>
        </div>
      </div>

    </footer>
  );
}
