import HeroHeader from "../components/shared/HeroHeader";
import { Card, CardContent } from "../components/ui/card";

async function Home({
  searchParams,
}: {
  searchParams: { [key: string]: string | undefined };
}) {

  return (
    <>
      <HeroHeader />

      <section className="pt-12">
        <h1 className="head-text">Welcome to <span className="curve-underline relative">Thrive Everywhere</span></h1>

        <p className="text-lg font-semibold">
          At Thrive Everywhere, we’re dedicated to empowering individuals to take control of their healthcare journey. Navigating today’s medical landscape can be frustrating for both patients and clinicians — and we’re here to change that.
        </p>
      </section>

      <section className="pt-12">
        <h2 className="text-2xl font-semibold mb-4">Our <span className="curve-underline relative">Mission</span></h2>
        <Card>
          <CardContent className="pt-6 space-y-4 text-base font-semibold">
            <p>
              We believe healthcare has become too corporate, often driven by management decisions that restrict clinicians’ ability to offer the best possible care. We want to change that. You are not just a number — you are a whole person deserving of personalized, thoughtful treatment.
            </p>
            <p>
              Through a direct payment model in private practice, we make it easier for you to receive optimal care tailored to your needs. Independent clinicians are empowered to focus entirely on delivering high-quality care without corporate constraints.
            </p>
          </CardContent>
        </Card>
      </section>

      <section className="pt-12">
        <h2 className="text-2xl font-semibold mb-4">How We <span className="curve-underline relative">Help</span></h2>
        <Card>
          <CardContent className="pt-6 space-y-4 text-base font-semibold">
            <p>
              We understand how overwhelming it can be to find the right healthcare professional. That’s why we’ve built smart, intuitive search filters — helping you discover clinicians based on services offered, conditions treated, or specific diagnoses.
            </p>
            <p>
              Thrive Everywhere is a grassroots, privately-operated initiative. We're always working to better serve our community, and we welcome your suggestions and feedback as we grow and improve.
            </p>
          </CardContent>
        </Card>
      </section>

      <section className="text-center pt-12 font-semibold">
        <p className="text-lg italic">Thank you for supporting Thrive Everywhere. We look forward to assisting you in living your best life!</p>
        <p className="mt-4">~ Kate & Doug</p>
      </section>
    </>
  );
}

export default Home;
