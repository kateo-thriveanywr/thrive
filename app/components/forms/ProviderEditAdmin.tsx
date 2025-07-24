"use client";
import * as z from "zod";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { Provider } from "@/lib/constants/types";
import {
    Form,
    FormControl,
    FormDescription,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { updateProvider } from "@/lib/actions/provider.actions";
import { ProviderAdminValidation } from "@/lib/validations/provider";
import { useToast } from "@/components/ui/use-toast";
import { Switch } from "@/components/ui/switch";
import { states } from "@/lib/constants/data";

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

interface ProviderEditAdminProps {
    provider: Provider;
}

const ProviderEditAdmin = ({ provider }: ProviderEditAdminProps) => {
    const router = useRouter();
    const { toast } = useToast();

    const form = useForm<z.infer<typeof ProviderAdminValidation>>({
        resolver: zodResolver(ProviderAdminValidation),
        defaultValues: {
            keywords: provider.keywords || "",
            licenseState: provider.licenseState || "",
            licenseInfo: provider.licenseInfo || "",
            licenseVerified: provider.licenseVerified || false,
            approved: provider.approved || false,
            backgroundCheck: provider.backgroundCheck || false,
        },
    });

    const onSubmit = async (values: z.infer<typeof ProviderAdminValidation>) => {
        const newProvider = await updateProvider(provider._id, values);
        toast({
            title: "Success.",
            description: "Your changes have been made.",
        });
        // if (newProvider?._id) {
        //   router.push(`/account/${newProvider.user}`);
        //   router.refresh();
        // }
    };

    return (
        <Form {...form}>
            <form
                className="flex flex-col justify-start gap-10"
                onSubmit={form.handleSubmit(onSubmit)}
            >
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
                    name={'licenseVerified'}
                    render={({ field }) => (
                        <FormItem className="flex flex-row items-center justify-between rounded-lg border p-3 shadow-sm">
                            <div className="space-y-0.5">
                                <FormLabel>License Verified</FormLabel>
                                <FormDescription>
                                    We have verified this license.
                                </FormDescription>
                            </div>
                            <FormControl>
                                <Switch
                                    checked={field.value}
                                    onCheckedChange={field.onChange}
                                />
                            </FormControl>
                        </FormItem>
                    )}
                />

                <FormField
                    control={form.control}
                    name={'approved'}
                    render={({ field }) => (
                        <FormItem className="flex flex-row items-center justify-between rounded-lg border p-3 shadow-sm">
                            <div className="space-y-0.5">
                                <FormLabel>Approved</FormLabel>
                                <FormDescription>
                                    This provider is approved by an admin.
                                </FormDescription>
                            </div>
                            <FormControl>
                                <Switch
                                    checked={field.value}
                                    onCheckedChange={field.onChange}
                                />
                            </FormControl>
                        </FormItem>
                    )}
                />

                <FormField
                    control={form.control}
                    name={'backgroundCheck'}
                    render={({ field }) => (
                        <FormItem className="flex flex-row items-center justify-between rounded-lg border p-3 shadow-sm">
                            <div className="space-y-0.5">
                                <FormLabel>Background Check</FormLabel>
                                <FormDescription>
                                    This provider has a completed background check.
                                </FormDescription>
                            </div>
                            <FormControl>
                                <Switch
                                    checked={field.value}
                                    onCheckedChange={field.onChange}
                                />
                            </FormControl>
                        </FormItem>
                    )}
                />


                <Button
                    type="submit"
                    size="lg"
                    disabled={form.formState.isSubmitting}
                    className="button col-span-2 w-full bg-primary-500"
                >
                    {form.formState.isSubmitting ? "Submitting..." : "Update"}
                </Button>
            </form>
        </Form>
    );
};

export default ProviderEditAdmin;
