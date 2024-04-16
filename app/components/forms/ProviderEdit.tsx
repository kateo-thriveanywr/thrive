"use client";
import * as z from "zod";
import Image from "next/image";
import { useForm } from "react-hook-form";
import { usePathname, useRouter } from "next/navigation";
import { ChangeEvent, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import CreatableSelect from 'react-select/creatable';
import { kebabCase } from 'lodash';
import { Provider, Option } from '@/lib/constants/types';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useUploadThing } from "@/lib/uploadthing";
import { isBase64Image } from "@/lib/utils";
import { createProvider, updateProvider } from "@/lib/actions/provider.actions";
import { ProviderValidation } from '@/lib/validations/provider';
import { amenities as allAmenities, conditions as allConditions } from "@/lib/constants/data";
import { useToast } from "@/components/ui/use-toast"

const MenuProps = {
  PaperProps: {
    style: {
      maxHeight: 350,
      width: 250,
    },
  },
};

function Errors(props: { errors?: string[] }) {
  if (!props.errors?.length) return null;
  return <div>{props.errors.map((err, i) => <p key={i}>{err}</p>)}</div>
}

interface ProviderEditProps {
  userId: string,
  provider: Provider | null;
  btnTitle: string;
}

const createOption = (label: string) => ({
  label,
  value: kebabCase(label),
});

const ProviderEdit = ({ userId, provider, btnTitle }: ProviderEditProps) => {
  const router = useRouter();
  const pathname = usePathname();
  const { startUpload } = useUploadThing("media");
  const [files, setFiles] = useState<File[]>([]);
  // const emptyOptionArray: Option[] = [];
  const { toast } = useToast()

  const [providerAmenities, setProviderAmenities] = useState<any>(provider?.amenities.map(value => createOption(value)));
  const [providerConditions, setProviderConditions] = useState<any>(provider?.conditions.map(value => createOption(value)));

  const form = useForm<z.infer<typeof ProviderValidation>>({
    resolver: zodResolver(ProviderValidation),
    defaultValues: {
      user: userId,
      providerName: provider?.providerName || '',
      address1: provider?.address1 || '',
      address2: provider?.address2 || '',
      city: provider?.city || '',
      province: provider?.province || '',
      postal: provider?.postal || '',
      keywords: provider?.keywords || '',
      about: provider?.about || '',
      licenseInfo: provider?.licenseInfo || '',
      // backgroundCheck: provider?.backgroundCheck || false,
      // active: provider?.active || false,
      website: provider?.website || '',
      // amenities: provider?.amenities || emptyOptionArray,
      // conditions: provider?.conditions || emptyOptionArray,
    },
    // hidden: {['user']},
    // values:{{ user: 'abc123' }}
  });

  // const result = ProviderValidation.safeParse(form);
  // const errors = result.success ? {} : result.error.format();

  const onSubmit = async (values: z.infer<typeof ProviderValidation>) => {
    const blob = values.image as string;

    const hasImageChanged = isBase64Image(blob);
    if (hasImageChanged) {
      const imgRes = await startUpload(files);

      if (imgRes && imgRes[0].url) {
        values.image = imgRes[0].url;
      }
    }
    // @ts-ignore
    values.amenities = providerAmenities?.map(option => option.label);
    // values.amenities = providerAmenities;
    // @ts-ignore
    values.conditions = providerConditions?.map(option => option.label);
    // values.conditions = providerConditions;

    if (provider?._id) {
      await updateProvider(provider._id, values);
    } else {
      await createProvider(values)
    }
    // TODO: fix this
    toast({
      title: "Success.",
      description: "Your changes have been made.",
    })
    
  };

  const handleImage = (
    e: ChangeEvent<HTMLInputElement>,
    fieldChange: (value: string) => void
  ) => {
    e.preventDefault();

    const fileReader = new FileReader();

    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      setFiles(Array.from(e.target.files));

      if (!file.type.includes("image")) return;

      fileReader.onload = async (event) => {
        const imageDataUrl = event.target?.result?.toString() || "";
        fieldChange(imageDataUrl);
      };

      fileReader.readAsDataURL(file);
    }
  };

  // const shortValue = (selected) => {
  //   const amenitiesString = selected.join(', ');
  //   return amenitiesString.length > 30 ? amenitiesString.substring(0, 27) + '...' : amenitiesString;
  // };

  return (
    <Form {...form}
    // hiddenFields={['user']}
    // values={{ user: 'abc123' }}
    >
      <form
        className="flex flex-col justify-start gap-10"
        onSubmit={form.handleSubmit(onSubmit)}
      >
        <FormField
          control={form.control}
          name="image"
          render={({ field }) => (
            <FormItem className="flex items-center gap-4">
              <FormLabel className="account-form_image-label">
                {field.value ? (
                  <Image
                    src={field.value}
                    alt="profile_icon"
                    width={96}
                    height={96}
                    priority
                    className="rounded-full object-contain"
                  />
                ) : (
                  <Image
                    src="/assets/profile.svg"
                    alt="profile_icon"
                    width={24}
                    height={24}
                    className="object-contain"
                  />
                )}
              </FormLabel>
              <FormControl className="flex-1 text-base-semibold text-gray-200">
                <Input
                  type="file"
                  accept="image/*"
                  placeholder="Add profile image"
                  className="account-form_image-input"
                  onChange={(e) => handleImage(e, field.onChange)}
                />
              </FormControl>
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="user"
          render={({ field }) => (
            <FormItem className="flex w-full flex-col gap-3">
              <FormLabel className="text-base-semibold text-light-2">
                User
              </FormLabel>
              <FormControl>
                <Input
                  type="text"
                  className="account-form_input no-focus"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="providerName"
          render={({ field }) => (
            <FormItem className="flex w-full flex-col gap-3">
              <FormLabel className="text-base-semibold text-light-2">
                Provider Name
              </FormLabel>
              <FormControl>
                <Input
                  type="text"
                  className="account-form_input no-focus"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {['address1', 'address2', 'city', 'province', 'postal', 'keywords', 'about', 'licenseInfo', 'website'].map((fieldName, i) => {
          return <FormField key={i}
            control={form.control}
            // @ts-ignore We need to make sure that the array above is one of the form values
            name={fieldName}
            render={({ field }) => (
              <FormItem className="flex w-full flex-col gap-3">
                <FormLabel className="text-base-semibold text-light-2">
                  {fieldName}
                </FormLabel>
                <FormControl>
                  <Input
                    type="text"
                    className="account-form_input no-focus"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        })}

        <FormField
          control={form.control}
          name="amenities"
          render={({ field }) => (
            <FormItem className="flex w-full flex-col gap-3">
              <FormLabel className="text-base-semibold text-light-2">
                Amenities
              </FormLabel>
              <FormControl>
                <CreatableSelect
                  instanceId={`react-select-amenities-19730126`}
                  isMulti
                  options={allAmenities}
                  onChange={(newValue) => setProviderAmenities(newValue)}
                  value={providerAmenities}
                />
              </FormControl>
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="conditions"
          render={({ field }) => (
            <FormItem className="flex w-full flex-col gap-3">
              <FormLabel className="text-base-semibold text-light-2">
                Amenities
              </FormLabel>
              <FormControl>
                <CreatableSelect
                  instanceId={`react-select-conditions-19730126`}
                  isMulti
                  options={allConditions}
                  onChange={(newValue) => setProviderConditions(newValue)}
                  value={providerConditions}
                />
              </FormControl>
            </FormItem>
          )}
        />
        <Button type="submit" className="bg-primary-500">
          {btnTitle}
        </Button>
      </form>
    </Form>

  );

  /*            
  
    return (
      <form onSubmit={handleSubmit}>
        <InputLabel id="amenities-label">Amenities: {formValues.amenities.join(', ')}</InputLabel>
        <InputLabel id="conditions-label">Conditions: {formValues.conditions.join(', ')}</InputLabel>
  
        <Row>
          <Column>
            <Select
              labelId="amenities-label"
              id="amenities-checkbox"
              name="amenities"
              multiple
              value={formValues.amenities}
              onChange={(e) => handleChange(e)}
              input={<OutlinedInput label="Tag" />}
              renderValue={(selected) => shortValue(selected)}
              MenuProps={MenuProps}
              sx={{ background: 'white' }}
            >
              {allAmenities.map(({ name, id }) => (
                <MenuItem key={id} value={name}>
                  <Checkbox checked={formValues.amenities?.includes(name)} />
                  <ListItemText primary={name} />
                </MenuItem>
              ))}
            </Select>
          </Column>
          <Column>
            <Select
              labelId="conditions-label"
              id="conditions-checkbox"
              name="conditions"
              multiple
              value={formValues.conditions}
              onChange={handleChange}
              input={<OutlinedInput label="Tag" />}
              renderValue={(selected) => shortValue(selected)}
              MenuProps={MenuProps}
              sx={{ background: 'white' }}
            >
              {allConditions.map(({ name, id }) => (
                <MenuItem key={id} value={name}>
                  <Checkbox checked={formValues.conditions?.includes(name)} />
                  <ListItemText primary={name} />
                </MenuItem>
              ))}
            </Select>
          </Column>
        </Row>
        <Spacing top="sm" bottom="md">
          <InputText
            autoFocus
            label="Provider Name"
            onChange={handleChange}
            value={formValues.providerName}
            type="text"
            name="providerName"
            autoComplete="off"
            placeholder="Choose a name for your clinic/provider"
          />
        </Spacing>
  
        {errorMessage && formValues.providerName.length > 0 && (
          <Spacing bottom="sm">
            <Text color="error">{errorMessage}</Text>
          </Spacing>
        )}
        <h4 style={{ marginBottom: '.5em', fontWeight: 600 }}>Address Info</h4>
        <Spacing bottom="xs">
          <InputText
            onChange={handleChange}
            value={formValues.address1}
            type="text"
            name="address1"
            placeholder="Address Line 1"
          />
        </Spacing>
        <Spacing bottom="xs">
          <InputText
            onChange={handleChange}
            value={formValues.address2}
            type="text"
            name="address2"
            placeholder="Address Line 2"
          />
        </Spacing>
        <Spacing bottom="xs">
          <InputText onChange={handleChange} value={formValues.city} type="text" name="city" placeholder="City" />
        </Spacing>
        <Spacing bottom="xs">
          <InputText
            onChange={handleChange}
            value={formValues.province}
            type="text"
            name="province"
            placeholder="State"
          />
        </Spacing>
        <Spacing bottom="xs">
          <InputText onChange={handleChange} value={formValues.postal} type="text" name="postal" placeholder="Postal" />
        </Spacing>
  
        <Spacing bottom="xs">
          <h4 style={{ marginBottom: '.5em', fontWeight: 600 }}>{`Keywords - separated by a space`}</h4>
          <TextAreaAutoSize
            name="keywords"
            onKeyDown={onEnterPress}
            rowLength={3}
            backgroundColorTone={1}
            borderColor="dark"
            onChange={handleChange}
            autoFocus={false}
            value={formValues.keywords}
            placeholder="Enter Keywords you'd like to show up in searches for."
          />
        </Spacing>
  
        <Spacing bottom="xs">
          <h4 style={{ marginBottom: '.5em', fontWeight: 600 }}>{`About Us`}</h4>
          <TextAreaAutoSize
            name="about"
            onKeyDown={onEnterPress}
            rowLength={3}
            backgroundColorTone={1}
            borderColor="dark"
            onChange={handleChange}
            autoFocus={false}
            value={formValues.about}
            placeholder="Enter an About Us description to show in search results."
          />
        </Spacing>
  
        <Spacing bottom="xs">
          <h4 style={{ marginBottom: '.5em', fontWeight: 600 }}>{`License Info`}</h4>
          <InputText
            onChange={handleChange}
            value={formValues.licenseInfo}
            type="text"
            name="licenseInfo"
            placeholder="License Info"
          />
        </Spacing>
  
        <Spacing bottom="xs">
          <h4 style={{ marginBottom: '.5em', fontWeight: 600 }}>{`Website`}</h4>
          <InputText
            onChange={handleChange}
            value={formValues.website}
            type="text"
            name="website"
            placeholder="Website"
          />
        </Spacing>
  
        {apiErrorMessage && (
          <Spacing bottom="sm">
            <Text color="error">{apiErrorMessage}</Text>
          </Spacing>
        )}
  
        <ButtonContainer>
          <Button type="submit" color="primary" disabled={Boolean(errorMessage) || isLoading}>
            Update
          </Button>
        </ButtonContainer>
      </form>
    );
  
  */
};

export default ProviderEdit;
