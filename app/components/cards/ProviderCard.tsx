import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Tooltip } from "@/components/ui/tooltip";
import { TooltipTrigger } from "@/components/ui/tooltip";
import { TooltipContent } from "@/components/ui/tooltip";
import { CommunityIcon, PlusIcon } from "@/components/ui/icons";
import { SignedIn, SignedOut } from "@clerk/nextjs";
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
    licenseInfo,
    website,
    image,
    backgroundCheck,
  } = provider;

  const rating = "Hidden";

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
            {city}, {province} {postal}
          </p>
          {website && (
            <p className="text-small-medium text-gray-1">{website}</p>
          )}
          {licenseInfo && (
            <p className="text-small-medium text-gray-1">
              License: {licenseInfo}
            </p>
          )}
          {backgroundCheck && (
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button size="icon">
                    <PlusIcon />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  This Provider has completed a Background Check on Dec 10,
                  2023.
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          )}
          <p className="text-small-medium text-gray-1">
            Rating:
            <SignedIn>4/5</SignedIn>
            <SignedOut>Must Be logged in to see.</SignedOut>
          </p>
          <p>
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="outline">
                    Amenities ({amenities.length})
                  </Button>
                </TooltipTrigger>
                {amenities.length > 0 && (
                  <TooltipContent>
                    {amenities?.map((item: string, i: number) => (
                      <p key={i}>{item}</p>
                    ))}
                  </TooltipContent>
                )}
              </Tooltip>
            </TooltipProvider>
            &nbsp;
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="outline">
                    Conditions ({conditions.length})
                  </Button>
                </TooltipTrigger>
                {conditions.length > 0 && (
                  <TooltipContent>
                    {conditions?.map((item: string, i: number) => (
                      <p key={i}>{item}</p>
                    ))}
                  </TooltipContent>
                )}
              </Tooltip>
            </TooltipProvider>
            &nbsp;
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="outline">
                    Services ({services.length})
                  </Button>
                </TooltipTrigger>
                {services.length > 0 && (
                  <TooltipContent>
                    {services?.map((item: string, i: number) => (
                      <p key={i}>{item}</p>
                    ))}
                  </TooltipContent>
                )}
              </Tooltip>
            </TooltipProvider>
            &nbsp;
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="outline">
                    Insurance ({insurance.length})
                  </Button>
                </TooltipTrigger>
                {insurance.length > 0 && (
                  <TooltipContent>
                    {insurance?.map((item: string, i: number) => (
                      <p key={i}>{item}</p>
                    ))}
                  </TooltipContent>
                )}
              </Tooltip>
            </TooltipProvider>
          </p>
        </div>
      </div>

      {showView && (
        <Link href={`/provider/${_id}`}>
          <Button className="user-card_btn">View</Button>
        </Link>
      )}
      {/* <Link href={`/provider/${_id}`}>
        <Button className="user-card_btn">Edit</Button>
      </Link> */}
    </article>
  );
}

export default ProviderCard;
