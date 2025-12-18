"use client";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { SignedIn, SignedOut } from "@clerk/nextjs";
import Tiplist from "../shared/Tiplist";
import Badgelist from "../shared/Badgelist";
import { ensureHttp } from "@/lib/utils";
import { useRouter } from "next/navigation";
import { use } from "react";

interface Props {
  provider: any;
  showView?: boolean;
}

function ProviderCard({ provider, showView = true }: Props) {
  const {
    _id,
    providerName,
    address1,
    address2,
    city,
    province,
    postal,
    amenities,
    conditions,
    services,
    insurance,
    licenseState,
    licenseInfo,
    website,
    image,
  } = provider;

  const router = useRouter();

  const handleNavigate = () => {
    router.push(`/provider/${_id}`);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      handleNavigate();
    }
  };

  const showRating = false;
  const imageSrc = image ? image : '/assets/img/placeholderdoc.png';


  return (
    <article
      className="user-card cursor-pointer"
      role="link"
      tabIndex={0}
      onClick={handleNavigate}
      onKeyDown={handleKeyDown}
    >
      <div className="user-card_avatar">
        <div className='relative h-20 w-20 object-cover'>
          <Image
            src={imageSrc}
            alt={`${providerName}_logo`}
            fill
            className="object-cover shadow-2xl"
          />
        </div>

        <div className="flex-1 text-ellipsis">
          <h4 className="text-base-semibold text-dark-1">{providerName}</h4>
          <p className="text-small-medium text-gray-1">{address1}</p>
          {address2 && (
            <p className="text-small-medium text-gray-1">{address2}</p>
          )}
          <p className="text-small-medium text-gray-1">
            {city} {province} {postal}
          </p>
          {website && (
            <p className="text-small-medium text-gray-1">
              <a
                href={ensureHttp(website)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
              >
                {website}
              </a>
            </p>
          )}
          {licenseInfo && (
            <p className="text-small-medium text-gray-1">
              License: {licenseState} {licenseInfo}
            </p>
          )}

          {showRating && <p className="text-small-medium text-gray-1">
            Rating:
            <SignedIn>4/5</SignedIn>
            <SignedOut>Must Be logged in to see.</SignedOut>
          </p>}
          {showView && <>
            <Tiplist list={amenities} name="Amenities" />
            <Tiplist list={conditions} name="Conditions" />
            <Tiplist list={services} name="Services" />
            <Tiplist list={insurance} name="Insurance" />
          </>}
          {!showView && <>
            <Badgelist list={amenities} name="Amenities" />
            <Badgelist list={conditions} name="Conditions" />
            <Badgelist list={services} name="Services" />
            <Badgelist list={insurance} name="Insurance" />
          </>}
        </div>
      </div>
      {showView && (
        <Button type="button" onClick={(e) => { e.stopPropagation(); handleNavigate(); }} className="user-card_btn">
          View
        </Button>
      )}
    </article>
  );
}

export default ProviderCard;
