import Link from "next/link";
import Image from "next/image";

interface Props {
  authUserId: string;
  profile: any;
}

function ProfileHeader({ authUserId, profile }: Props) {
  const { id, fullName, image, coverImage, bio, email, emailVerified, role, postal } = profile;
  return (
    <article className="user-card">
      {/* <div className='flex w-full flex-col justify-start'> */}
      {/* <div className='flex items-center justify-between'> */}
      {/* <div className='flex items-center gap-3'> */}
      <div className="user-card_avatar">
        {image && <div className='relative h-20 w-20 object-cover'>
          <Image
            src={image}
            alt='profile image'
            fill
            className='rounded-full object-cover shadow-2xl'
          />
        </div>}

        <div className='flex-1'>
          <h2 className='text-left text-heading3-bold'>{fullName}</h2>
          <p className='text-base-medium'>{email} {emailVerified ? 'Verified' : ''}</p>
          {role !== 'Regular' && <p className='text-base-medium'>Role: {role}</p>}
          {postal && <p className='text-base-medium'>ZIP Code: {postal}</p>}
          <p className='text-base-regular'>{bio}</p>
        </div>
      </div>
      {/* </div> */}
    </article>
    // </div>
  );
}

export default ProfileHeader;
