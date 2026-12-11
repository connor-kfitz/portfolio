import Image from "next/image";
import Link from "next/link";
import clsx from "clsx";

import { githubUrl, linkedinUrl } from "@/app/lib/constants";

const socialLinks = [
  { name: "GitHub", href: githubUrl, icon: "/images/home/github.svg" },
  { name: "LinkedIn", href: linkedinUrl, icon: "/images/home/linkedin.svg" }
];

type SocialLinksProps = {
  className?: string;
}

export default function SocialLinks({ className }: SocialLinksProps) {
  return (
    <ul className={clsx("flex items-center", className)}>
      {socialLinks.map((link) => (
        <li key={link.name}>
          <Link
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group block p-3 rounded-full bg-secondary hover:bg-primary transition-colors"
          >
            <Image
              src={link.icon}
              alt=""
              width={20}
              height={20}
              className="dark:invert group-hover:invert dark:group-hover:invert-0 transition-[filter]"
            />
            <span className="sr-only">{link.name} (opens in new tab)</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
