import Image from "next/image";
import Link from "next/link";

export default function Footer() {
    return (
        <footer className="w-full flex bg-gray-900 text-white pt-4 pb-12 px-4">
            <div className="max-w-screen-xl w-full mx-auto flex">
                <div className="w-full md:grid md:grid-cols-3 md:auto-cols-auto">
                    <div className="block md:mr-12 mb-3 md:mb-0 text-center">
                        <div><Image src="/ThriveEverywhereLogo-wht.png" width={100} height={66} alt="Thrive Everywhere" className="mb-4 mx-auto" /></div>
                        <ul className="flex text-sm divide-x divide-solid justify-center">
                            <li className="pr-3"><Link href="/contact">Contact Us</Link></li>
                            <li className="px-3"><Link href="/privacy">Privacy Policy</Link></li>
                            <li className="px-3"><Link href="/terms">Terms of Service</Link></li>
                        </ul>
                    </div>
                    <div className="self-end text-center mb-3 md:mb-0">
                        <p>Thrive Everywhere, Inc.<br />25 Glen Ed Professional Park<br />Glen Carbon, IL 62034</p>
                    </div>
                    <div className="text-center md:text-right md:self-end"><p className="text-sm">&copy; {new Date().getFullYear()} Thrive. All rights reserved.</p></div>
                </div>
            </div>
        </footer>
    );
}