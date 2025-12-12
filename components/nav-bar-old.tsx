import { useEffect, useState } from "react";
import { Dialog, Disclosure, Popover, Transition } from "@headlessui/react";
import {
 ArrowPathIcon,
 Bars3Icon,
 ChartPieIcon,
 CursorArrowRaysIcon,
 FingerPrintIcon,
 SquaresPlusIcon,
 XMarkIcon,
} from "@heroicons/react/24/outline";
import {
 ChevronDownIcon,
 PhoneIcon,
 PlayCircleIcon,
} from "@heroicons/react/20/solid";
import Image from "next/image";
import { motion } from "motion/react";
import Link from "next/link";
import { scrollToElement } from "@/app/lib/utility"
import { redirect, usePathname } from 'next/navigation'
import { signOut } from 'next-auth/react';
import { getSession } from '@/app/actions/auth-acts';
// import { AuthContext } from "@/app/contexts/AuthContext";

const navVariants = {
    opened: {
      transition: {
        delayChildren: 1,
        staggerChildren: 0.18
      }
    },
    closed: {
      transition: {
        staggerChildren: 0.06,
        staggerDirection: -1
      }
    }
}
const hideNavItemsVariant = {
    opened: {
      opacity: 0,
      y: "-100%",
      transition: {
        duration: 0.5,
        ease: "easeInOut"
      }
    },
    closed: {
      opacity: 1,
      y: "0%",
      transition: {
        delay: 1.1,
        duration: 0.5,
        ease: "easeInOut"
      }
    }
  }
const details = [
  {
    name: "Profile",
    description: "Get a better understanding of your traffic",
    href: "/account",
    icon: ChartPieIcon,
  },
 {
  name: "Shop",
  description: "Get a better understanding of your traffic",
  href: "/shop",
  icon: ChartPieIcon,
 },
 {
    name: "Dashboard",
    description: "Get a better understanding of your traffic",
    href: "/dashboard",
    icon: ChartPieIcon,
},
{
    name: "Order",
    description: "Get a better understanding of your traffic",
    href: "/order",
    icon: ChartPieIcon,
},
// Add More Here
];

const industry = [
 {
  name: "Real Estate",
  description: "Get a better understanding of your traffic",
  href: "/industries/realestate",
 }
// Add More Here
];

function classNames(...classes: string[]) {
 return classes.filter(Boolean).join(" ");
}

export default function Navbar() {
  const pathname = usePathname()
  // const { data: session } = useSession()
  const [isAuth, setIsAuth] = useState(false);
  console.log('------ Navbar ----------')
  useEffect(() => {
    const checkSession = async () => {
      const session = await getSession()
      console.log('------ Navbar: useEffect: ----------', session)
      session && session?.user ? setIsAuth(true) : setIsAuth(false);
    };
    checkSession();
  }, [pathname])

 const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

 const [scrollPosition, setScrollPosition] = useState(0);
 const [backgroundColor, setBackgroundColor] = useState("bg-transparent");

 useEffect(() => {
  const handleScroll = () => {
   const currentPosition =
    window === undefined
     ? null
     : (window.scrollY as number | null | undefined | any);
   setScrollPosition(currentPosition);

   // Change the background color when scroll position reaches 250px
   if (currentPosition > 150) {
    setBackgroundColor("backdrop-blur-[80px]");
   } else {
    setBackgroundColor("bg-transparent");
   }
  };

  // Attach the event listener to the window
  window.addEventListener("scroll", handleScroll);

  // Clean up the event listener when the component is unmounted
  return () => {
   window.removeEventListener("scroll", handleScroll);
  };
 }, [scrollPosition]);

 const [servicesOpen, setServicesOpen] = useState(false);
 const [industryOpen, setIndustryOpen] = useState(false);
 const [insightsOpen, setInsightsOpen] = useState(false);

 // Function to handle hover event and open the corresponding dropdown
 const handleHover = (menuType: string, isOpen: boolean) => {
  switch (menuType) {
   case "details":
    setServicesOpen(isOpen);
    setIndustryOpen(false);
    setInsightsOpen(false);
    break;
   case "industry":
    setIndustryOpen(isOpen);
    setServicesOpen(false);
    setInsightsOpen(false);
    break;
   case "insights":
    setInsightsOpen(isOpen);
    setServicesOpen(false);
    setIndustryOpen(false);
    break;
   case "all":
    setServicesOpen(false);
    setIndustryOpen(false);
    setInsightsOpen(false);
    break;
   default:
    setServicesOpen(false);
    setIndustryOpen(false);
    setInsightsOpen(false);
    break;
  }
 };

 const onClickAbout = (e: any) => {
  e.preventDefault()
  if (pathname === '/') {
    scrollToElement('about_section')
  } else {
    redirect(`/#about_section`)
  }
 }

 const onClickService = (e: any) => {
  e.preventDefault()
  if (pathname === '/') {
    scrollToElement('service_section')
  } else {
    redirect(`/#service_section`)
  }
 }

 const onClickLogout = async (e: any) => {
  e.preventDefault()
  await signOut({ redirectTo: '/' });
 }

 return (
  <div
   className={`fixed w-full z-50 bg-blue-400`}
   onMouseLeave={() => handleHover("all", true)}
  >
   <motion.nav
    variants={hideNavItemsVariant}
    initial="hidden"
    whileInView="show"
    className="mx-auto flex md:max-w-7xl w-[90%] xl:w-full items-center lg:justify-center justify-between py-3"
    aria-label="Global"
   >
    <div className="flex justify-center items-center bg-white rounded-[50%] w-[60px] h-[60px] flex-none">
      <Link href="/">
        <Image
          src="/Logo-Transparent.png"
          width={78}
          height={60}
          alt="Prospect Post Logo"
        />
      </Link>
    </div>
    <div className="flex lg:hidden">
     <button
      type="button"
      className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-gray-700"
      onClick={() => setMobileMenuOpen(true)}
     >
      <span className="sr-only">Open main menu</span>
      <Bars3Icon className="h-6 w-6 text-white" aria-hidden="true" />
     </button>
    </div>
    <Popover.Group className="hidden lg:flex lg:gap-x-12 grow justify-center items-center">
     <Link href="javascript:void(0);" onClick={(e) => onClickAbout(e)} onMouseEnter={() => handleHover("all", false)} className="text-sm font-semibold leading-6 text-white">
      About
     </Link>
     <Link href="javascript:void(0);" onClick={(e) => onClickService(e)} onMouseEnter={() => handleHover("all", false)} className="text-sm font-semibold leading-6 text-white">
      Services
     </Link>
     {/* <Popover className="relative">
      <Popover.Button
       onMouseEnter={() => handleHover("details", true)}
       className="flex items-center gap-x-1 text-sm font-semibold leading-6 text-white hover:text-gradient outline-none"
      >
       My Account
       <ChevronDownIcon
        className="h-5 w-5 flex-none"
        aria-hidden="true"
       />
      </Popover.Button>

      <Transition
       as={Fragment}
       appear={servicesOpen}
       show={servicesOpen}
       enter="transition ease-out duration-200"
       enterFrom="opacity-0 translate-y-1"
       enterTo="opacity-100 translate-y-0"
       leave="transition ease-in duration-150"
       leaveFrom="opacity-100 translate-y-0"
       leaveTo="opacity-0 translate-y-1"
      >
       <Popover.Panel className="absolute top-full z-10 mt-3 overflow-hidden rounded-xl shadow-lg bg-[#687BA5] flex space-x-1 py-2 w-[160px]">
        <div className="p-2">
         {details.map((item) => (
          <div
           key={item.name}
           className="group relative flex items-center gap-x-6 px-4 py-2 text-sm leading-6 w-auto"
          >
           <div className="flex-auto">
            <a
             href={item.href}
             className="block font-semibold text-white hover:text-gray-300"
            >
             {item.name}
             <span className="absolute inset-0" />
            </a>
           </div>
          </div>
         ))}
        </div>
       </Popover.Panel>
      </Transition>
     </Popover> */}
     {
      !isAuth &&
      <Link href="/login" onMouseEnter={() => handleHover("all", false)} className="text-sm font-semibold leading-6 text-white">
        Login
      </Link>
     }
     {
      isAuth && 
      <Link href="javascript:void(0);" onClick={(e) => onClickLogout(e)} onMouseEnter={() => handleHover("all", false)} className="text-sm font-semibold leading-6 text-white">
        Logout
      </Link>
     }     
     <Link href="/contact" onMouseEnter={() => handleHover("all", false)} className="rounded-md bg-stone-100 px-3.5 py-2.5 text-sm font-semibold text-blue-500 shadow-xs hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
      <div className="flex"> <PhoneIcon className="mr-3 h-5 w-5 text-blue-500" /> Contact </div>
     </Link>
     {
      isAuth &&
      <Link href="/account" onMouseEnter={() => handleHover("all", false)} className="text-sm font-semibold leading-6 text-white">
        My Profile
      </Link>
     }  
    </Popover.Group>
   </motion.nav>

   <Dialog
    as="div"
    className="lg:hidden bg-[#1E3454]"
    open={mobileMenuOpen}
    onClose={setMobileMenuOpen}
   >
    <div className="fixed inset-0 z-10" />
    <Dialog.Panel className="fixed inset-y-0 right-0 w-full overflow-y-auto  px-6 py-6 sm:max-w-sm sm:ring-1 sm:ring-gray-900/10 bg-[#1E3454] z-[60]">
     <div className="flex items-center justify-between">
      <a href="#" className="-m-1.5 p-1.5">
       <span className="sr-only">Giakaa</span>
      </a>
      <button
       type="button"
       className="-m-2.5 rounded-md p-2.5 text-gray-700"
       onClick={() => setMobileMenuOpen(false)}
      >
       <span className="sr-only">Close menu</span>
       <XMarkIcon className="h-6 w-6 text-gray-200" aria-hidden="true" />
      </button>
     </div>
     <div className="mt-6 flow-root">
      <div className="-my-6 divide-y divide-gray-500/10">
       <div className="space-y-2 py-6">
        <Link href="javascript:void(0);" onClick={() => scrollToElement('about_section')} className="-mx-3 block rounded-lg px-3 py-2 text-base font-semibold leading-7 text-white hover:bg-gray-800">
          About
        </Link>

        <Link href="javascript:void(0);" onClick={() => scrollToElement('service_section')} className="-mx-3 block rounded-lg px-3 py-2 text-base font-semibold leading-7 text-white hover:bg-gray-800">
          Services
        </Link>

        {/* <Disclosure as="div" className="-mx-3">
         {({ open }) => (
          <>
           <Disclosure.Button className="flex w-full items-center justify-between rounded-lg py-2 pl-3 pr-3.5 text-base font-semibold leading-7 text-white hover:bg-gray-800">
            My Account
            <ChevronDownIcon
             className={classNames(
              open ? "rotate-180" : "",
              "h-5 w-5 flex-none"
             )}
             aria-hidden="true"
            />
           </Disclosure.Button>
           <Disclosure.Panel className="mt-2 space-y-2">
            {details.map((item) => (
             <Disclosure.Button
              key={item.name}
              as="a"
              href={item.href}
              className="block rounded-lg py-2 pl-6 pr-3 text-sm font-semibold leading-7 text-white hover:bg-gray-800"
             >
              {item.name}
             </Disclosure.Button>
            ))}
           </Disclosure.Panel>
          </>
         )}
        </Disclosure> */}

        <Link href="/login" className="-mx-3 block rounded-lg px-3 py-2 text-base font-semibold leading-7 text-white hover:bg-gray-800">
         Login
        </Link>

        <Link href="/contact" className="-mx-3 block rounded-lg px-3 py-2 text-base font-semibold leading-7 text-white hover:bg-gray-800">
         Contact
        </Link>
       </div>
      </div>
     </div>
    </Dialog.Panel>
   </Dialog>
  </div>
 );
}