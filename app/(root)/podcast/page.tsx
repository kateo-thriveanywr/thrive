"use client";
import FormfacadeEmbed from "@formfacade/embed-react";
import { Button } from "@/app/components/ui/button";
import { Input } from "@/app/components/ui/input";
import Link from "next/link";

async function Podcast() {

  return (
    <>
      <h1 className="head-text">We have a <span className="curve-underline relative">podcast</span>!</h1>
      <h2 className='text-left text-heading3-bold'>
        The healing journey: a safe space to engage in vulnerable discussion pertaining to healing.</h2>
        <section className="w-full py-6 md:py-12 lg:py-12 dark:bg-gray-700">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h2 className="text-heading3-bold sm:text-5xl">Featured Episodes</h2>
                <p className="mx-auto max-w-[600px] text-gray-800 md:text-xl dark:text-gray-900">
                  Here are some of our top episodes. Click on any episode to listen now.
                </p>
              </div>
            </div>
            <div className="grid gap-6 lg:grid-cols-3 lg:gap-12 mt-8">
              <div className="bg-white rounded-lg shadow-md overflow-hidden relative">
                <img
                  alt="Featured image for Episode 1"
                  className="w-full h-64 object-cover"
                  height="200"
                  src="/assets/placeholder.svg"
                  style={{ aspectRatio: "200/200", objectFit: "cover" }}
                  width="200"
                />
                <Button className="relative bottom-4 left-4">Play Episode</Button>
                <div className="p-6">
                  <h3 className="text-xl font-bold">Episode 1: The Beginning</h3>
                  <p className="text-gray-600 dark:text-gray-500">An introduction to the podcast and the hosts.</p>
                </div>
              </div>
              <div className="bg-white rounded-lg shadow-md overflow-hidden relative">
                <img
                  alt="Featured image for Episode 2"
                  className="w-full h-64 object-cover"
                  height="200"
                  src="/assets/placeholder.svg"
                  style={{ aspectRatio: "200/200", objectFit: "cover" }}
                  width="200"
                />
                <Button className="relative relative bottom-4 left-4">
                  Play Episode
                </Button>
                <div className="p-6">
                  <h3 className="text-xl font-bold">Episode 2: The Journey Continues</h3>
                  <p className="text-gray-600 dark:text-gray-500">We dive deeper into our podcast journey.</p>
                </div>
              </div>
              <div className="bg-white rounded-lg shadow-md overflow-hidden relative">
                <img
                  alt="Featured image for Episode 3"
                  className="w-full h-64 object-cover"
                  height="200"
                  src="/assets/placeholder.svg"
                  style={{ aspectRatio: "200/200", objectFit: "cover" }}
                  width="200"
                />
                <Button className="relative bottom-4 left-4">Play Episode</Button>
                <div className="p-6">
                  <h3 className="text-xl font-bold">Episode 3: The Road Ahead</h3>
                  <p className="text-gray-600 dark:text-gray-500">
                    We discuss our plans and hopes for the future of this podcast.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="w-full py-3 md:py-6 lg:py-8 dark:bg-gray-900">
          <FormfacadeEmbed
            formFacadeURL="https://formfacade.com/include/106185152664024361906/form/1FAIpQLSfQuUUMg5k0ksBPZbXEYA9pWiOxshIvZldgFMgeW9n2fhoDFg/classic.js/?div=ff-compose"
            onSubmitForm={() => console.log('Form submitted')}
          />          
        </section>

        <section className="w-full py-3 md:py-6 lg:py-8 dark:bg-gray-900">
          <FormfacadeEmbed
            formFacadeURL="https://formfacade.com/include/106185152664024361906/form/1FAIpQLSfa7o3KECZliiiOFpxwFZWi3lMQNviqWk_3ukipiAV4LtDoMQ/classic.js/?div=ff-compose"
            onSubmitForm={() => console.log('Form submitted')}
          />
        </section>

        <section className="w-full py-3 md:py-6 lg:py-8 dark:bg-gray-900">
          <div className="container grid items-center justify-center gap-4 px-4 text-center md:px-6">
            <div className="space-y-3">
              <h2 className="text-3xl font-bold tracking-tighter md:text-4xl/tight">Subscribe to Our Podcast</h2>
              <p className="mx-auto max-w-[600px] text-gray-400 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed dark:text-gray-500">
                Never miss an episode! Subscribe and get notified about new episodes.
              </p>
            </div>
            <div className="mx-auto w-full max-w-sm space-y-2">
              <form className="flex space-x-2">
                <Input className="max-w-lg flex-1" placeholder="Enter your email" type="email" />
                <Button type="submit">Subscribe</Button>
              </form>
              <p className="text-xs text-gray-400 dark:text-gray-500">
                By subscribing, you agree to our
                <Link className="underline underline-offset-2" href="#" prefetch={false}>
                  Terms & Conditions
                </Link>
                .
              </p>
            </div>
          </div>
        </section>
    </>
  );
}

export default Podcast;
