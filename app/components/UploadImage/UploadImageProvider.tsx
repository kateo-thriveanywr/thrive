import React, { FC, ChangeEvent, useEffect } from 'react';
import axios from 'axios';
import { Input, Label, Text } from './style';
import { UploadIcon } from '../ui/icons';
import { MaxImageSize } from '../../constants';
import { useMutation } from 'react-query';
import { useDispatch } from 'react-redux';
import { addImage, addCover } from '../../store/auth';
import { ProviderLoading } from '../Provider/Provider';

interface UploadImageProps {
  isCover?: boolean;
  provider?: any;
  setIsLoading: (param: ProviderLoading) => void;
  handleUpdateImage: (param: string) => void;
}

const createUploadImage = async ({ image, isCover, imagePublicId, coverImagePublicId }) => {
  const formData = new FormData();
  formData.append('image', image);
  formData.append('isCover', isCover);
  formData.append('imagePublicId', imagePublicId);
  formData.append('coverImagePublicId', coverImagePublicId);

  const newImage = await axios.post('/provider/upload-photo', formData);
  return newImage;
};

const UploadImage: FC<UploadImageProps> = ({ isCover, provider, setIsLoading, handleUpdateImage }) => {
  const dispatch = useDispatch<any>();

  const { mutateAsync, isLoading: isFetching } = useMutation(createUploadImage);

  useEffect(() => {
    if (!isFetching) {
      return;
    }

    setIsLoading(isCover ? ProviderLoading.CoverPicture : ProviderLoading.ProviderPicture);
  }, [isFetching, setIsLoading, isCover]);

  const handleChange = async (e: ChangeEvent) => {
    const file = (e.target as HTMLInputElement).files[0];

    if (!file) return;
    if (!file.type.match(/image-*/)) return;
    if (file.size >= MaxImageSize.Post) {
      alert(`File size should be less than ${MaxImageSize.Post / 1000000}MB`);
      return;
    }
    try {
      const updateImage = await mutateAsync({
        image: file,
        isCover: isCover,
        imagePublicId: provider.imagePublicId ? provider.imagePublicId : '',
        coverImagePublicId: provider.coverImagePublicId ? provider.coverImagePublicId : '',
      });
      // dispatch doesn't really work in this case, because we don't have a provider
      // we could probably re-work that whole thing so provider is a part of the auth User
      // so we just created State on the Provider component and update it right below.
      const imageToUpdate = isCover ? updateImage.data.coverImage : updateImage.data.image;
      handleUpdateImage(imageToUpdate);
      setIsLoading(null);
      if (isCover) {
        dispatch(
          addCover({
            coverImage: updateImage.data.coverImage,
            coverImagePublicId: updateImage.data.coverImagePublicId,
          })
        );
      } else {
        dispatch(
          addImage({
            image: updateImage.data.image,
            imagePublicId: updateImage.data.imagePublicId,
          })
        );
      }
    } catch (error) {
      console.error('An error occurred while uploading an image: ', error);
    }

    (e.target as HTMLInputElement) = null;
  };
  return (
    <form>
      <Input
        name="image"
        type="file"
        onChange={handleChange}
        id={isCover ? 'cover-upload' : 'provider-upload'}
        accept="image/x-png,image/jpeg"
      />

      <Label isCover={isCover} htmlFor={isCover ? 'cover-upload' : 'provider-upload'}>
        <UploadIcon width="16" />
        {isCover && <Text>Edit Cover Photo</Text>}
      </Label>
    </form>
  );
};

UploadImage.defaultProps = {
  isCover: false,
};

export default UploadImage;
