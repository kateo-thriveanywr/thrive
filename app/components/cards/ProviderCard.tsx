import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Tooltip } from "@/components/ui/tooltip";
import { TooltipTrigger } from "@/components/ui/tooltip";
import { TooltipContent } from "@/components/ui/tooltip";
import { CommunityIcon, PlusIcon } from "@/components/ui/icons";
import { SignedIn, SignedOut } from "@clerk/nextjs";
import Tiplist from "../shared/Tiplist";
import Badgelist from "../shared/Badgelist";
import { faCheckSquare } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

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
    backgroundCheck,
  } = provider;

  const showRating = false;

  return (
    <article className="user-card">
      <div className="user-card_avatar">
        {image && (<div className='relative h-20 w-20 object-cover'>
          <Image
            src={image}
            alt={`${providerName}_logo`}
            fill
            className="rounded-full object-cover shadow-2xl"
          />
        </div>)}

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
            <p className="text-small-medium text-gray-1">{website}</p>
          )}
          {licenseInfo && (
            <p className="text-small-medium text-gray-1">
              License: {licenseState} {licenseInfo}
            </p>
          )}
          {backgroundCheck && (
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <h4 className="flex text-base-semibold">Background <FontAwesomeIcon icon={faCheckSquare} className="mx-1 px-1 w-8 h-8" /></h4>
                </TooltipTrigger>
                <TooltipContent>
                  {providerName} has completed a background check.
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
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
        <Link href={`/provider/${_id}`}>
          <Button className="user-card_btn">View</Button>
        </Link>
      )}
    </article>
  );
}

export default ProviderCard;
