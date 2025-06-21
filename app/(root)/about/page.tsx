import { ContactUs } from "@/app/components/shared/Contact";

async function About() {
  return (
    <>
      <h1 className="head-text text-left"><span className="curve-underline relative">About Us</span></h1>

      <section className="mt-9 flex flex-col gap-10">
        <p className="text-left">
          We&apos;ll put all of our about information and links in here.
        </p>
      </section>


      <hr className="py-6"></hr>

      <h1 className="head-text text-left"><span className="curve-underline relative">Legal</span></h1>

      <section className="mt-9 flex flex-col gap-10">
        <p className="text-left">
          We&apos;ll put all of our legal docs and links in here.
        </p>
      </section>

      <hr className="py-6"></hr>

      <h1 className="head-text text-left"><span className="curve-underline relative">Contact</span></h1>

      <section className="mt-9 flex flex-col gap-10">
        <p className="text-left">
          We are available for questions, feedback, or suggestions. Let us know how we can help!
        </p>
        <ContactUs />
      </section>
    </>
  );
}

export default About;
