import HomeHeader from "../components/home/HomeHeader";
import SpecialtySelect from "../components/home/SpecialtySelect";
import { Card, CardContent } from "../components/ui/card";
import Image from "next/image";

async function Home() {
  return (
    <>
      <HomeHeader />

      <section className="py-12 px-4 w-full">
          <div className="flex items-center flex-wrap md:flex-nowrap container">
            <div className="w-full mb-5 md:mb-0 md:mr-6">
              <Image width={400} height={300} src="/assets/img/home/home-weight.jpg" alt="Patient holding weight" className="md:mr-12 mx-auto rounded-xl" />
            </div>
            <div>
              <h2 className="head-text mb-6">Welcome to <span className="text-blue relative">Thrive Everywhere</span></h2>
              <p className="text-lg anti-aliased">
                At Thrive Everywhere, we&apos;re dedicated to empowering individuals to take control of their healthcare journey. Navigating today&apos;s medical landscape can be frustrating for both patients and clinicians — and we&apos;re here to change that.
              </p>
            </div>
        </div>
      </section>

      <SpecialtySelect />

      <section className="py-12 px-4 text-center w-full">
          <div className="container">
            <h2 className="text-2xl font-semibold mb-4">How We <span className="curve-underline relative">Help</span></h2>
            <Card>
              <CardContent className="pt-6 space-y-4 text-base font-semibold">
                <p>
                  We understand how overwhelming it can be to find the right healthcare professional. That&apos;s why we&apos;ve built smart, intuitive search filters — helping you discover clinicians based on services offered, conditions treated, or specific diagnoses.
                </p>
                <p>
                  Thrive Everywhere is a grassroots, privately-operated initiative. We're always working to better serve our community, and we welcome your suggestions and feedback as we grow and improve.
                </p>
              </CardContent>
            </Card>
          </div>
      </section>
    </>
  );
}

export default Home;
