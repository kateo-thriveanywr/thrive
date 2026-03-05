"use client";
import FormfacadeEmbed from "@formfacade/embed-react";

export default async function GuestApp() {
  return (
     <div className="my-12 w-screen">
        <div className="max-w-screen-xl px-4 mx-auto">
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
        </div>
    </div>
  );
}