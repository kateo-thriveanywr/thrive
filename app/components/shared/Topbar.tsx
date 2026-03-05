"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRightFromBracket } from "@fortawesome/free-solid-svg-icons";
import { useEffect, useState } from "react";

function Topbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState<boolean>(false);

  const items = [
    { href: "/", label: "Home" },
    { href: "/search", label: "Directory" },
    { href: "/education", label: "Education" },
    { href: "/about", label: "About Us" },
    { href: "/podcast", label: "Podcast" },
    //{ href: "/products", label: "Healthful Products" },
    { href: "/provider", label: "Join as a Provider" },
  ];

  const toggleMenu = () => {
    setIsOpen(prev => !prev);
  }

  useEffect(() => {
    setIsOpen(false); // Close the navigation panel
  }, [ pathname ]);

  return (
    <>
      <nav className="bg-neutral-primary w-full border-b border-default">
        <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">
          <Link href="/" className="flex items-center space-x-3 rtl:space-x-reverse">
              <Image src="/ThriveEverywhereLogo-noBG.png" width={116} height={77} alt="Thrive Everywhere" />
          </Link>
          <div className="items-center p-2 w-10 h-10 justify-center text-sm text-body rounded-base lg:hidden hamburger">
            <button type="button" className={`main-nav-toggle ${isOpen ? 'active-menu' : ''}`} aria-controls="navbar-default" aria-expanded={isOpen} onClick={toggleMenu}>
                <i>Open main menu</i>
            </button>
          </div>
          <div className={`w-full lg:block lg:w-auto ${isOpen ? 'open': 'closed'}`} id="navbar-default">
            <ul className="font-medium flex flex-col p-4 md:p-0 mt-4 border border-default items-center rounded-base bg-neutral-secondary-soft md:flex-row md:space-x-8 rtl:space-x-reverse md:mt-0 md:border-0 md:bg-neutral-primary">
              {items.map((it, idx) => {
                const isActive = pathname === it.href;
                return (
                  <li key={idx}>
                    <Link
                      key={it.href}
                      href={it.href}
                      className={
                        "block py-2 px-3 anti-aliased" +
                        (isActive
                          ? "text-white bg-brand rounded md:bg-transparent md:text-fg-brand md:p-0"
                          : "text-heading rounded hover:bg-neutral-tertiary md:hover:bg-transparent md:border-0 md:hover:text-fg-brand md:p-0 md:dark:hover:bg-transparent")
                      }
                      aria-current={isActive ? "page" : undefined}
                      prefetch={false}
                    >
                      <span className={isActive ? "text-blue relative" : "relative"}>
                        {it.label}
                      </span>
                    </Link>
                  </li>
                );
              })}
              <li>
                {/*<ClerkAuth />*/}
                <button className="login_btn ms-2 ms-xl-0">
                    <FontAwesomeIcon icon={faArrowRightFromBracket} width={16} height={16} />
                    <span className="ms-2 d-none d-sm-inline-block">Provider Login</span>
                </button>
              </li>
            </ul>
          </div>
        </div>
      </nav>
      
    </>
  );
}

export default Topbar;
