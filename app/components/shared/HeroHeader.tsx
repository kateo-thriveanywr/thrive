"use client";
import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faAngleRight,
  faSearch,
  faUserDoctor,
  faCalendar,
  faCircleQuestion,
  faChevronRight,
} from "@fortawesome/free-solid-svg-icons";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { Input } from "../ui/input";
import { Button } from "../ui/button";

export default function HeroHeader() {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const handleKeyDown = (e: { key: string; }) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };
  const handleSearch = () => router.push(`/search?q=` + search);

  return (
    <section className="align-items-center hero-header position-relative flex">
        <div className="absolute absolute bg-cover bg-center oblique hero-header-inset" style={{ height: '50%', backgroundImage: "url('/assets/img/header/05.jpg')" }}></div>
        <div className="relative z-10 w-1/2 p-12 text-left">
          <h1 className="head-text">Find a <span className="curve-underline relative">Private Provider</span> Near You</h1>
          <p className="fs-17">Direct Payments equals better care.</p>
          <div className="relative flex py-2">
            <Search className="absolute left-2 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
            <Input
              type="text"
              placeholder="Search for treatments, clinics, conditions, etc."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onKeyDown={handleKeyDown}
              className="pl-8 w-full"
            />
            <Button className="ml-1" onClick={handleSearch}><Search size={16} /></Button>
          </div>
        </div>
      {/* // <section className="align-items-center d-flex hero-header hero-header__six overflow-hidden position-relative">
    //   <div className="d-md-block d-none h-100 oblique overflow-hidden position-absolute top-0">
    //     <div
    //       className="h-100 oblique-image bg-img-hero"
    //       style={{ backgroundImage: "url(/assets/img/header/05.jpg)" }}
    //     ></div>
    //   </div>
    //   <div className="container position-relative">
    //     <div className="row">
    //       <div className="col-lg-10 col-xl-7">
    //         <p className="title-sm">BEAT TRAFFIC JAMS AND CLINIC QUEUES.</p>
    //         <h1 className="hero-header_title fw-bold mb-5 display-4">
    //           Find a{" "}
    //           <span className="underline position-relative text-primary">
    //             Clinician
    //           </span>
    //           Near You
    //           <br className="d-sm-none" /> <span className="typed"></span>
    //         </h1>
    //         <div className="tab-content" id="myTabContent">
    //           <div
    //             className="tab-pane show active"
    //             id="doctor"
    //             role="tabpanel"
    //             aria-labelledby="doctor-tab"
    //           >
    //             <form className="main-search position-relative">
    //               <span className="position-absolute search-icon top-50">
    //                 <FontAwesomeIcon icon={faSearch} />
    //               </span>
    //               <input
    //                 type="text"
    //                 className="form-control"
    //                 placeholder="Search provider directory"
    //                 style={{ borderColor: "#383047" }}
    //                 value={search}
    //                 onChange={(e) => setSearch(e.target.value)}
    //               />
    //               <button
    //                 type="button"
    //                 className="btn btn-primary search-btn position-absolute top-50"
    //                 onClick={(e) => console.log("search", search, e)}
    //               >
    //                 <FontAwesomeIcon icon={faAngleRight} />
    //               </button>
    //             </form>
    //           </div>
    //         </div>
    //       </div>
    //     </div >
    //     <div className="align-items-center g-xl-5 gx-3 gy-3 row mt-3">
    //       <div className="col-auto">
    //         <div className="align-items-center d-flex justify-content-center justify-content-md-start">
    //           <div className="work-icon me-3">
    //             <FontAwesomeIcon
    //               icon={faUserDoctor}
    //               className="fs-35 text-primary"
    //             />
    //           </div>
    //           <div className="media-body">
    //             <h5 className="fs-18 fw-bold mb-0 work-title">
    //               Choose your provider
    //             </h5>
    //           </div>
    //         </div>
    //       </div>
    //       <div className="col-auto fs-18 p-0 text-primary">
    //         <FontAwesomeIcon icon={faChevronRight} />
    //       </div>
    //       <div className="col-auto">
    //         <div className="align-items-center d-flex justify-content-center justify-content-md-start">
    //           <div className="work-icon me-3">
    //             <FontAwesomeIcon
    //               icon={faCalendar}
    //               className="fs-35 text-primary"
    //             />
    //           </div>
    //           <div className="media-body">
    //             <h5 className="fs-18 fw-bold mb-0 work-title">
    //               Make an Appointment
    //             </h5>
    //           </div>
    //         </div>
    //       </div>
    //       <div className="col-auto fs-18 p-0 text-primary">
    //         <FontAwesomeIcon icon={faChevronRight} />
    //       </div>
    //       <div className="col-auto">
    //         <div className="align-items-center d-flex justify-content-center justify-content-md-start">
    //           <div className="work-icon me-3">
    //             <FontAwesomeIcon
    //               icon={faCircleQuestion}
    //               className="fs-35 text-primary"
    //             />
    //           </div>
    //           <div className="media-body">
    //             <h5 className="fs-18 fw-bold mb-0 work-title">Get Help</h5>
    //           </div>
    //         </div>
    //       </div>
    //     </div>
    //   </div>
    // </section> */}
    </section>
  );
}
