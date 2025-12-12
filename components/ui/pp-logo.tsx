import Link from "next/link";
import Image from "next/image";

export default function PPLogo({ width, height} : { width: number, height: number }) {
  return (
    <div className="flex justify-center items-center bg-white rounded-[50%]">
      <Link href="/">
        <Image
          src="/Logo-Transparent.png"
          width={width}
          height={height}
          alt="Prospect Post Logo"
        />
      </Link>
    </div>
  );
}