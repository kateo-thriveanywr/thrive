"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Tooltip } from "@/components/ui/tooltip";
import { TooltipTrigger } from "@/components/ui/tooltip";
import { TooltipContent } from "@/components/ui/tooltip";
import { CommunityIcon, PlusIcon } from "@/components/ui/icons";

interface Props {
  provider: any;
}

function ProviderCard({ provider }: Props) {
  const router = useRouter();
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
    licenseInfo,
    website,
    image,
    backgroundCheck,
  } = provider;
  return (
    <article className="user-card">
      <div className="user-card_avatar">
        <div className="relative h-12 w-12">
          <Image
            src={image}
            alt={`${providerName}_logo`}
            fill
            className="rounded-full object-cover"
          />
        </div>

        <div className="flex-1 text-ellipsis">
          <h4 className="text-base-semibold text-light-1">{providerName}</h4>
          <p className="text-small-medium text-gray-1">{address1}</p>
          {address2 && (
            <p className="text-small-medium text-gray-1">{address2}</p>
          )}
          <p className="text-small-medium text-gray-1">
            {city}, {province} {postal}
          </p>
          <p className="text-small-medium text-gray-1">{website}</p>
          <p className="text-small-medium text-gray-1">
            License: {licenseInfo}
          </p>
          {backgroundCheck && (
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button size="icon">
                    <PlusIcon />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  This Provider has completed a Background Check
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          )}
          <p>
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="outline">
                    Amenities ({amenities.length})
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  {amenities?.map((item: string, i: number) => (
                    <p key={i}>{item}</p>
                  ))}
                </TooltipContent>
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
                <TooltipContent>
                  {conditions?.map((item: string, i: number) => (
                    <p key={i}>{item}</p>
                  ))}
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </p>
        </div>
      </div>

      <Button
        className="user-card_btn"
        onClick={() => {
          router.push(`/provider/${_id}`);
        }}
      >
        View
      </Button>
    </article>
  );
}

export default ProviderCard;
