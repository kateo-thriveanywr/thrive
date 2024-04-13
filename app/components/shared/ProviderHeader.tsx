"use client";
import Link from "next/link";
import Image from "next/image";

interface Props {
  authUserId: string | undefined;
  provider: any;
}

function ProviderHeader({ authUserId, provider }: Props) {
  const {
    _id,
    providerName,
    address1,
    address2,
    city,
    province,
    postal,
    user,
    amenities,
    conditions,
    licenseInfo,
    website,
    about,
    image,
    coverImage,
    backgroundCheck,
  } = provider;
  return (
    <div className="flex w-full flex-col justify-start">
      <Image src={coverImage} alt="cover image" width="600" height="400" />
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="relative h-20 w-20 object-cover">
            <Image
              src={image}
              alt="logo"
              fill
              className="rounded-full object-cover shadow-2xl"
            />
          </div>

          <div className="flex-1">
            <h2 className="text-left text-heading3-bold text-light-1">
              {providerName}
            </h2>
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
          </div>
        </div>
        {user === authUserId && (
          <Link href="/provider/edit">
            <div className="flex cursor-pointer gap-3 rounded-lg bg-dark-3 px-4 py-2">
              <Image
                src="/assets/edit.svg"
                alt="logout"
                width={16}
                height={16}
              />

              <p className="text-light-2 max-sm:hidden">Edit</p>
            </div>
          </Link>
        )}
      </div>

      <p className="mt-6 max-w-lg text-base-regular text-light-2">{about}</p>

      <div className="mt-12 h-0.5 w-full bg-dark-3" />
    </div>
  );
}

export default ProviderHeader;
