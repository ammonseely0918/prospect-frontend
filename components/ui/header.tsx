import Link from "next/link";
import Logo from "./logo";
import Navbar from '@/components/nav-bar';

export default function Header() {
  return (
    <header className="fixed z-30 w-full">
          {/* Site branding */}
          {/* <div className="flex flex-1 items-center">
            <Logo />
          </div> */}

          <Navbar />

          {/* <ul className="flex flex-1 items-center justify-end gap-3">
            <li>
              <Link
                href="/signin"
                className="btn-sm bg-white text-gray-800 shadow hover:bg-gray-50"
              >
                Login
              </Link>
            </li>
            <li>
              <Link
                href="/signup"
                className="btn-sm bg-gray-800 text-gray-200 shadow hover:bg-gray-900"
              >
                Register
              </Link>
            </li>
          </ul> */}
    </header>
  );
}
