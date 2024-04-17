import Link from "next/link";
import Image from "next/image";

interface Props {
  authUserId: string;
  profile: any;
}

function ProfileHeader({  authUserId,  profile}: Props) {
  const {id, fullName, image, coverImage, bio, email, emailVerified, role } =  profile;
  return (
    <div className='flex w-full flex-col justify-start'>
      <div className='flex items-center justify-between'>
        <div className='flex items-center gap-3'>
          {image && <div className='relative h-20 w-20 object-cover'>
            <Image
              src={image}
              alt='profile image'
              fill
              className='rounded-full object-cover shadow-2xl'
            />
          </div>}

          <div className='flex-1'>
            <h2 className='text-left text-heading3-bold text-light-1'>
              {fullName}
            </h2>
            <p className='text-base-medium text-gray-1'>{email} {emailVerified ? 'Verified' : ''}</p>
            <p className='text-base-medium text-gray-1'>Role: {role}</p>
          </div>
        </div>
      </div>

      <p className='mt-6 max-w-lg text-base-regular text-light-2'>Bio:{bio}</p>

      <div className='mt-12 h-0.5 w-full bg-dark-3' />
    </div>
  );
}

export default ProfileHeader;
