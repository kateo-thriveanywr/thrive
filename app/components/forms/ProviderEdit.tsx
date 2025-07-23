"use client";
import * as z from "zod";
import Image from "next/image";
import { useForm } from "react-hook-form";
import { usePathname, useRouter } from "next/navigation";
import { ChangeEvent, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import CreatableSelect from "react-select/creatable";
import { kebabCase } from "lodash";
import { Provider, Option } from "@/lib/constants/types";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useUploadThing } from "@/lib/uploadthing";
import { isBase64Image } from "@/lib/utils";
import { createProvider, updateProvider } from "@/lib/actions/provider.actions";
import { ProviderValidation } from "@/lib/validations/provider";
import {
  amenities as allAmenities,
  conditions as allConditions,
  services as allServices,
  insurance as allInsurance,
  states,
} from "@/lib/constants/data";
import { useToast } from "@/components/ui/use-toast";
import { getLocationFromPostal } from "@/lib/location";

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
  return (
    <div>
      {props.errors.map((err, i) => (
        <p key={i}>{err}</p>
      ))}
    </div>
  );
}

interface ProviderEditProps {
  userId: string;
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
  const { toast } = useToast();

  const [providerAmenities, setProviderAmenities] = useState<any>(
    provider?.amenities.map((value) => createOption(value))
  );
  const [providerConditions, setProviderConditions] = useState<any>(
    provider?.conditions.map((value) => createOption(value))
  );
  const [providerServices, setProviderServices] = useState<any>(
    provider?.services.map((value) => createOption(value))
  );
  const [providerInsurance, setProviderInsurance] = useState<any>(
    provider?.insurance.map((value) => createOption(value))
  );

  const form = useForm<z.infer<typeof ProviderValidation>>({
    resolver: zodResolver(ProviderValidation),
    defaultValues: {
      user: userId,
      providerName: provider?.providerName || "",
      address1: provider?.address1 || "",
      address2: provider?.address2 || "",
      city: provider?.city || "",
      province: provider?.province || "",
      postal: provider?.postal || "",
      keywords: provider?.keywords || "",
      about: provider?.about || "",
      licenseInfo: provider?.licenseInfo || "",
      image: provider?.image || "",
      lat: provider?.lat,
      lon: provider?.lon,
      website: provider?.website || "",
    },
  });

  const onSubmit = async (values: z.infer<typeof ProviderValidation>) => {
    const blob = values.image as string;

    const hasImageChanged = isBase64Image(blob);
    if (hasImageChanged) {
      const imgRes = await startUpload(files);

      if (imgRes && imgRes[0].url) {
        values.image = imgRes[0].url;
      }
    }

    const hasPostalChanged = true;
    if (hasPostalChanged) {
      const location = await getLocationFromPostal(values.postal);
      if (location) {
        values.lat = location.lat;
        values.lon = location.lon;
      }
    }

    // @ts-ignore
    values.amenities = providerAmenities?.map((option) => option.label);
    // @ts-ignore
    values.conditions = providerConditions?.map((option) => option.label);
    // @ts-ignore
    values.services = providerServices?.map((option) => option.label);
    // @ts-ignore
    values.insurance = providerInsurance?.map((option) => option.label);

    let newProvider = null;
    if (provider?._id) {
      newProvider = await updateProvider(provider._id, values);
    } else {
      newProvider = await createProvider(values);
    }
    toast({
      title: "Success.",
      description: "Your changes have been made.",
    });
    if (newProvider?._id) {
      router.push(`/account/${newProvider.user}`);
      router.refresh();
    }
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

  return (
    <Form {...form}>
      <form
        className="flex flex-col justify-start gap-10"
        onSubmit={form.handleSubmit(onSubmit)}
      >
        <FormField
          control={form.control}
          name="image"
          render={({ field }) => (
            <FormItem className="flex items-center gap-4">
              <p className="text-base-semibold">
                Business Photo
              </p>
              <FormLabel className="account-form_image-label">
                {field.value ? (
                  <Image
                    src={field.value}
                    alt="profile_image"
                    width={96}
                    height={96}
                    priority
                    className="rounded-full object-contain"
                  />
                ) : (
                  <Image
                    src="/assets/profile.svg"
                    alt="profile_image"
                    width={24}
                    height={24}
                    className="object-contain"
                  />
                )}
              </FormLabel>
              <FormControl className="flex-1 text-base-semibold">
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
        {["user"].map((fieldName, i) => {
          return (
            <FormField
              key={i}
              control={form.control}
              // @ts-ignore We need to make sure that the array above is one of the form values
              name={fieldName}
              render={({ field }) => (
                <FormItem className="flex w-full flex-col gap-3">
                  <FormControl>
                    <Input
                      type="hidden"
                      className="account-form_input no-focus"
                      value={(field.value === true || field.value === false) ? field.value.toString() : field.value}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          );
        })}

        <FormField
          control={form.control}
          name="providerName"
          render={({ field }) => (
            <FormItem className="flex w-full flex-col gap-3">
              <FormLabel className="text-base-semibold">
                Business Name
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
          name="amenities"
          render={({ field }) => (
            <FormItem className="flex w-full flex-col gap-3">
              <FormLabel className="text-base-semibold">
                Amenities
              </FormLabel>
              <FormControl>
                <CreatableSelect
                  // className="dark-select-container"
                  // classNamePrefix="dark-select"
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
              <FormLabel className="text-base-semibold">
                Conditions Treated
              </FormLabel>
              <FormControl>
                <CreatableSelect
                  // className="dark-select-container"
                  // classNamePrefix="dark-select"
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

        <FormField
          control={form.control}
          name="services"
          render={({ field }) => (
            <FormItem className="flex w-full flex-col gap-3">
              <FormLabel className="text-base-semibold">
                Services Provided
              </FormLabel>
              <FormControl>
                <CreatableSelect
                  // className="dark-select-container"
                  // classNamePrefix="dark-select"
                  instanceId={`react-select-services-19730126`}
                  isMulti
                  options={allServices}
                  onChange={(newValue) => setProviderServices(newValue)}
                  value={providerServices}
                />
              </FormControl>
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="insurance"
          render={({ field }) => (
            <FormItem className="flex w-full flex-col gap-3">
              <FormLabel className="text-base-semibold">
                Insurance Accepted
              </FormLabel>
              <FormControl>
                <CreatableSelect
                  // className="dark-select-container"
                  // classNamePrefix="dark-select"
                  instanceId={`react-select-insurance-19730126`}
                  isMulti
                  options={allInsurance}
                  onChange={(newValue) => setProviderInsurance(newValue)}
                  value={providerInsurance}
                />
              </FormControl>
            </FormItem>
          )}
        />

        {/* {[
          "address1",
          "address2",
          "city",
          "province",
          "postal",
          "keywords",
          "licenseInfo",
          "website",
        ].map((fieldName, i) => {
          return (
            <FormField
              key={i}
              control={form.control}
              // @ts-ignore We need to make sure that the array above is one of the form values
              name={fieldName}
              render={({ field }) => (
                <FormItem className="flex w-full flex-col gap-3">
                  <FormLabel className="text-base-semibold">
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
          );
        })} */}

        <FormField
          control={form.control}
          name={'address1'}
          render={({ field }) => (
            <FormItem className="flex w-full flex-col gap-3">
              <FormLabel className="text-base-semibold">
                Address Line 1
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
          name={'address2'}
          render={({ field }) => (
            <FormItem className="flex w-full flex-col gap-3">
              <FormLabel className="text-base-semibold">
                Address Line 2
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

        <div className="grid grid-cols-3 gap-4">
          <div className="space-y-2">
            <FormField
              control={form.control}
              name={'city'}
              render={({ field }) => (
                <FormItem className="flex w-full flex-col gap-3">
                  <FormLabel className="text-base-semibold">
                    City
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
          </div>
          <div className="space-y-2">
            <FormField
              control={form.control}
              name={'province'}
              render={({ field }) => (
                <FormItem className="flex w-full flex-col gap-3">
                  <FormLabel className="text-base-semibold">
                    State
                  </FormLabel>
                  <FormControl>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a state" />
                      </SelectTrigger>
                      <SelectContent>
                        {states.map((state) => (
                          <SelectItem key={state.abbreviation} value={state.abbreviation}>
                            {state.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
          <div className="space-y-2">
            <FormField
              control={form.control}
              name={'postal'}
              render={({ field }) => (
                <FormItem className="flex w-full flex-col gap-3">
                  <FormLabel className="text-base-semibold">
                    ZIP Code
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
          </div>
        </div>

        <FormField
          control={form.control}
          name={'website'}
          render={({ field }) => (
            <FormItem className="flex w-full flex-col gap-3">
              <FormLabel className="text-base-semibold">
                Website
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
          name={'keywords'}
          render={({ field }) => (
            <FormItem className="flex w-full flex-col gap-3">
              <FormLabel className="text-base-semibold">
                Keywords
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

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <FormField
              control={form.control}
              name={'licenseState'}
              render={({ field }) => (
                <FormItem className="flex w-full flex-col gap-3">
                  <FormLabel className="text-base-semibold">
                    License State
                  </FormLabel>
                  <FormControl>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a state" />
                      </SelectTrigger>
                      <SelectContent>
                        {states.map((state) => (
                          <SelectItem key={state.abbreviation} value={state.abbreviation}>
                            {state.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
          <div className="space-y-2">
            <FormField
              control={form.control}
              name={'licenseInfo'}
              render={({ field }) => (
                <FormItem className="flex w-full flex-col gap-3">
                  <FormLabel className="text-base-semibold">
                    License Number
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
          </div>
        </div>

        <FormField
          control={form.control}
          name="about"
          render={({ field }) => (
            <FormItem className="flex w-full flex-col gap-3">
              <FormLabel className="text-base-semibold">
                About
              </FormLabel>
              <FormControl>
                <Textarea
                  rows={10}
                  className="account-form_input no-focus"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button
          type="submit"
          size="lg"
          disabled={form.formState.isSubmitting}
          className="button col-span-2 w-full bg-primary-500"
        >
          {form.formState.isSubmitting ? "Submitting..." : btnTitle}
        </Button>
      </form>
    </Form>
  );
};

export default ProviderEdit;
