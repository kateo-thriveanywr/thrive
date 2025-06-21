"use client";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form";
import { useRouter } from "next/navigation";
import { useToast } from "@/components/ui/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ContactValidation } from "@/lib/validations/contact";
import { sendEmail } from "@/lib/actions/contact.actions";

const ContactUs = () => {
    const router = useRouter();
    const { toast } = useToast();

    const form = useForm<z.infer<typeof ContactValidation>>({
        resolver: zodResolver(ContactValidation),
        defaultValues: {
            user: "",
            fullName: "",
            email: "",
            message: "",
        },
    });

    const onSubmit = async (values: z.infer<typeof ContactValidation>) => {
        // console.log(`Contact on Submit`, values);
        sendEmail(values);
        toast({
            title: "Success.",
            description: "Your message has been sent.",
        });
        form.reset();
        router.push(`/about`);
        router.refresh();
    };

    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)}
                className="flex max-w-3xl flex-col gap-4 rounded-lg border p-5">
                <FormField
                    control={form.control}
                    name="fullName"
                    render={({ field }) => (
                        <FormItem className="flex w-full flex-col gap-3">
                            <FormLabel className="text-base-semibold">
                                Full Name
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
                    name="email"
                    render={({ field }) => (
                        <FormItem className="flex w-full flex-col gap-3">
                            <FormLabel className="text-base-semibold">
                                Email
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
                    name="message"
                    render={({ field }) => (
                        <FormItem className="flex w-full flex-col gap-3">
                            <FormLabel className="text-base-semibold">
                                Message
                            </FormLabel>
                            <FormControl>
                                <Textarea
                                    rows={5}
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
                    {form.formState.isSubmitting ? "Submitting..." : "Send Message"}
                </Button>            </form>
        </Form>

    );
};

export { ContactUs };
