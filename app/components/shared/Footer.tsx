import { Button } from "@/components/ui/button";
import { faEnvelope, faPhone } from "@fortawesome/free-solid-svg-icons";
// import { FaFacebook, FaTwitter, FaInstagram } from "react-icons/fa";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export default function Footer() {
    return (
        <footer className="bg-gray-900 text-white py-6">
            <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between">
                <div className="col-md-6 col-lg-4 col-xl-4 px-5 px-md-5 text-center text-md-start">
                    <p>Thrive Anywhere, Inc.<br />25 Glen Ed Professional Park<br />Glen Carbon, IL 62034</p>
                    <a className="email-link d-block fw-semibold" href="#">support@thrive-anywhere.com</a>
                    <p className="text-sm">&copy; {new Date().getFullYear()} Thrive. All rights reserved.</p>
                </div>
                <div className="col-sm-6 col-md-6 col-lg-auto col-xl-2 py-3 py-md-5 d-none d-md-block">
                    <ul className="list-unstyled">
                        <li className="mb-2"><a href="/about" className="link d-block">About Us</a></li>
                        <li className="mb-2"><a href="/education" className="link d-block">Education</a></li>
                        <li className="mb-2"><a href="/search" className="link d-block">Directory</a></li>
                        <li className="mb-2"><a href="/about#contact" className="link d-block">Contact</a></li>
                    </ul>
                </div>

            </div>
        </footer>
    );
}