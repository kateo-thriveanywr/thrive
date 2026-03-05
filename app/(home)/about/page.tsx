import Founders from "@/app/components/about/Founders";
import Mission from "@/app/components/about/Mission";
import Team from "@/app/components/about/Team";
import PageHero from "@/app/components/shared/PageHero";
import Link from "next/link";

async function About() {
  return (
    <>
    <PageHero title="About Us" imgPath="/assets/img/header/05.jpg" />
    <div className="pb-12 w-screen">
        <Mission />
        <div className="max-w-screen-xl mx-auto">
          <Founders />
        </div>

        <Team />

        <section className="max-w-screen-xl mx-auto py-10">
          <div className="container px-4 md:px-6">
            <div className="max-w-3xl mx-auto text-center space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold">We want to <span className="curve-underline relative">hear</span> from you</h2>
              <p className="text-lg text-muted-foreground">We are available for questions, feedback, or suggestions. Let us know how we can help!</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                <Link href="/contact" className="block font-bold max-w-80 text-center py-4 px-3 rounded-lg text-white uppercase" style={{ backgroundColor: "#033d69"}}>Get in Touch</Link>
              </div>
            </div>
          </div>
        </section>
    </div>
    </>
  );
}

export default About;
