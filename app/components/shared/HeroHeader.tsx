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
      <div className="absolute absolute bg-cover bg-center oblique hero-header-inset" style={{ opacity: '35%', backgroundImage: "url('/assets/img/header/05.jpg')" }}></div>
      <div className="relative z-10 p-2 text-left">
        <h1 className="head-text">Find a <span className="curve-underline relative">Private Practice Clinician</span> Near You</h1>
        <p className="fs-17 font-semibold">Private Practices offer more personalized care.</p>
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
        <p className="fs-17 font-semibold">You can search by diagnosis, symptoms, or services you&apos;re looking for.</p>
      </div>
    </section>
  );
}
