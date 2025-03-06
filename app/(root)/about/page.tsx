async function About() {
  return (
    <>
      <h1 className="head-text text-left">About Us</h1>

      <section className="mt-9 flex flex-col gap-10">
        <p className="text-left">
          We&apos;ll put all of our about information and links in here.
        </p>
      </section>


      <hr className="py-6"></hr>

      <h1 className="head-text text-left">Legal</h1>

      <section className="mt-9 flex flex-col gap-10">
        <p className="text-left">
          We&apos;ll put all of our legal docs and links in here.
        </p>
      </section>

      <hr className="py-6"></hr>

      <h1 className="head-text text-left">Contact</h1>

      <section className="mt-9 flex flex-col gap-10">
        <p className="text-left">
          We&apos;ll put all of our contact info here.
        </p>
      </section>
    </>
  );
}

export default About;
