import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUserDoctor, faCalendar, faCircleQuestion, faChevronRight } from "@fortawesome/free-solid-svg-icons";
import Link from "next/link";

export default function HomeHeader() {
    return (
        <section className="size-full items-center flex hero-header overflow-hidden relative border-b">
            <div className="hidden lg:block h-full oblique overflow-hidden absolute top-0">
                <div className="h-full oblique-image bg-img-hero" style={{ backgroundImage: "url(/assets/img/header/05.jpg)" }}></div>
            </div>
            <div className="relative max-w-screen-xl w-full mx-auto p-4">
                <p className="tracking-widest mt-0 mb-2">PERSONALIZED CARE IS JUST A CLICK AWAY</p>
                <h1 className="mb-14 text-5xl font-bold gray-1">Find a <span className="curve-underline relative">Private Practice</span> Near You</h1>
                <div className="flex flex-row items-center text-lg font-bold mb-14 flex-wrap">
                    <div className="flex">
                        <div className="mr-2"><FontAwesomeIcon icon={faUserDoctor} style={{ color: "#033d69", width: 36, height: 37 }} width={36} height={37} /></div>
                        <div className="pt-2 mr-2">Choose your provider</div>
                        <div className="mr-3 pt-2"><FontAwesomeIcon icon={faChevronRight} style={{ width: 16, height: 16 }} /></div>
                    </div>
                    <div className="flex">
                        <div className="mr-2"><FontAwesomeIcon icon={faCalendar} style={{ color: "#033d69", width: 36, height: 37}} width={36} height={37} /></div>
                        <div className="pt-2 mr-2">Make an Appointment</div>
                        <div className="mr-3 pt-2"><FontAwesomeIcon icon={faChevronRight} style={{ width: 16, height: 16 }} /></div>
                    </div>
                    <div className="flex">
                        <div className="pt-1 mr-2"><FontAwesomeIcon icon={faCircleQuestion} style={{ color: "#033d69", width: 36, height: 37 }} width={36} height={37} /></div>
                        <div className="pt-2">Get Help</div>
                    </div>
                </div>
                <Link href="/search" className="block font-bold max-w-80 text-center py-5 rounded-lg text-white uppercase" style={{ backgroundColor: "#033d69"}}>Begin your search</Link>
            </div>
        </section>
    )
}