import { Button } from "@/components/ui/button";
import { faEnvelope, faPhone } from "@fortawesome/free-solid-svg-icons";
// import { FaFacebook, FaTwitter, FaInstagram } from "react-icons/fa";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";


export default function Footer() {
    return (
        <footer className="bg-gray-900 text-white py-6">
            <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between">
                <div className="col-md-6 col-lg-4 col-xl-4 px-5 px-md-5 text-center text-md-start">
                    <p>Thrive Anywhere, Inc.<br />6b Glen Ed Professional Drive<br />Glen Carbon, IL 62034</p>
                    <a className="email-link d-block fw-semibold mb-1" href="#"><FontAwesomeIcon icon={faPhone} className="me-2" /><span>(123) 456-7890</span></a>
                    <a className="email-link d-block fw-semibold" href="#"><FontAwesomeIcon icon={faEnvelope} className="me-2" /><span>support@thrive-anywhere.com</span></a>
                    <p className="text-sm">&copy; {new Date().getFullYear()} Thrive. All rights reserved.</p>
                </div>
                <div className="col-sm-6 col-md-6 col-lg-auto col-xl-2 py-3 py-md-5 d-none d-md-block">
                    <ul className="list-unstyled">
                        <li className="mb-2"><a href="/about-us" className="link d-block">About Thrive</a></li>
                        <li className="mb-2"><a href="#" className="link d-block">Careers</a></li>
                        <li className="mb-2"><a href="#" className="link d-block">Explore</a></li>
                        <li className="mb-2"><a href="/blog" className="link d-block">Blog</a></li>
                        <li className="mb-2"><a href="#" className="link d-block">Investor Relations</a></li>
                        <li className="mb-2"><a href="#" className="link d-block">Responsible Recycling</a></li>
                    </ul>
                </div>

            </div>
        </footer>
    );
}


// import { faFacebookF, faInstagram, faTwitter } from "@fortawesome/free-brands-svg-icons";
// import { faEnvelope, faPhone } from "@fortawesome/free-solid-svg-icons";
// import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

// export default function Footer() {
//     return (
//         <>
//         <footer className="main-footer footer-dark pt-5">
//             <div className="container pt-3">
//                 <div className="appointment p-3 p-md-5 p-sm-4 rounded-3 text-center bg-img-hero" data-image-src="assets/img/pattern.png">
//                     <h2 className="h1 fw-bold mb-0 text-capitalize appointment-title">Find a Clinician! <a href="/directory" className="text-primary underline position-relative">Near You</a></h2>
//                 </div>
//                 <div className="row">
//                     <div className="col-md-6 col-lg-4 col-xl-4 py-5 py-md-5 text-center text-md-start">
//                         <div className="footer-about">
//                             <p>Thrive Anywhere, Inc.<br/>6b Glen Ed Professional Drive<br/>Glen Carbon, IL 62034</p>
//                             <a className="email-link d-block fw-semibold mb-1" href="#"><FontAwesomeIcon icon={faPhone} className="me-2" /><span>(123) 456-7890</span></a>
//                             <a className="email-link d-block fw-semibold" href="#"><FontAwesomeIcon icon={faEnvelope} className="me-2" /><span>support@thrive-anywhere.com</span></a>
//                         </div>
//                     </div>
//                     <div className="col-sm-6 col-md-6 col-lg-auto col-xl-2 py-3 py-md-5 d-none d-md-block">
//                         <h3 className="fs-21 fw-bold link-title mb-3 position-relative">About us</h3>
//                         <ul className="footer-link list-unstyled menu mb-0">
//                             <li className="mb-2"><a href="/about-us" className="link d-block">About Thrive</a></li>
//                             <li className="mb-2"><a href="#" className="link d-block">Careers</a></li>
//                             <li className="mb-2"><a href="#" className="link d-block">Explore</a></li>
//                             <li className="mb-2"><a href="/blog" className="link d-block">Blog</a></li>
//                             <li className="mb-2"><a href="#" className="link d-block">Investor Relations</a></li>
//                             <li className="mb-2"><a href="#" className="link d-block">Responsible Recycling</a></li>
//                         </ul>
//                     </div>
//                     <div className="col-sm-6 col-md-4 col-lg-auto col-xl-2 py-3 py-md-5 d-none d-md-block">
//                             <h3 className="fs-21 fw-bold link-title mb-3 position-relative">Customer care</h3>
//                             <ul className="footer-link list-unstyled menu mb-0">
//                                 <li className="mb-2"><a href="#" className="link d-block">My Account</a></li>
//                                 <li className="mb-2"><a href="#" className="link d-block">Order Tracking</a></li>
//                                 <li className="mb-2"><a href="#" className="link d-block">Wish List</a></li>
//                                 <li className="mb-2"><a href="#" className="link d-block">Customer Service</a></li>
//                                 <li className="mb-2"><a href="/faqs" className="link d-block">FAQs</a></li>
//                                 <li className="mb-2"><a href="#" className="link d-block">Support</a></li>
//                             </ul>
//                     </div>
//                     <div className="col-sm-6 col-md-4 col-lg-auto col-xl-2 py-3 py-md-5 d-none d-md-block">
//                         <h3 className="fs-21 fw-bold link-title mb-3 position-relative">Connect with us</h3>
//                         <ul className="list-unstyled social-icon">
//                             <li><a href="#"><div className="icon-wrap fs-19 d-inline-block bg-primary text-white text-center inst"><FontAwesomeIcon icon={faInstagram} /></div>Instagram</a></li>
//                             <li><a href="#"><div className="icon-wrap fs-19 d-inline-block bg-primary text-white text-center twi"><FontAwesomeIcon icon={faTwitter} /></div>Twitter</a></li>
//                             <li><a href="#"><div className="icon-wrap fs-19 d-inline-block bg-primary text-white text-center fb"><FontAwesomeIcon icon={faFacebookF} /></div>Facebook </a></li>
//                         </ul>
//                     </div>
//                 </div>
//             </div>
//         </footer>
//         <div className="py-4 py-lg-3 sub-footer sub-footer__dark">
//             <div className="container">
//                 <div className="row align-items-center">
//                     <div className="col">
//                         <div className="align-items-center justify-content-center justify-content-lg-start row">
//                             <div className="col-sm-auto footer-logo mb-3 mb-sm-0 text-center">
//                                 <img className="footer-logo__white" src="/images/thrive-logo-wht.png" alt="Thrive Logo" style={{ height: "45px", position: "relative", top: "-15px"}} />
//                             </div>
//                             <div className="col-sm-auto copy text-center">&copy; {(new Date()).getFullYear()} Thrive Anywhere - All Rights Reserved</div>
//                         </div>
//                     </div>
//                     <div className="col-lg-auto">
//                             <ul className="list-unstyled text-center mb-0">
//                                 <li className="list-inline-item"><a href="/privacy">Privacy</a></li>
//                                 <li className="list-inline-item"><a href="#">Sitemap</a></li>
//                                 <li className="list-inline-item"><a href="#">Cookies</a></li>
//                                 <li className="list-inline-item"><a href="/terms-conditions">Terms &amp; Conditions</a></li>
//                             </ul>
//                     </div>
//                 </div>
//             </div>
//         </div>
//         </>
//     );
// }