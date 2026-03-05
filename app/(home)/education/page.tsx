import { education } from "@/lib/constants/data";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/app/components/ui/accordion";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs"
import { Card, CardContent } from "@/app/components/ui/card";
import PageHero from "@/app/components/shared/PageHero";

async function Education() {
  return (
    <>
    <PageHero title="Education" imgPath="/assets/img/header/05.jpg" />
    
    <div className="my-12 w-screen">
        <div className="max-w-screen-xl px-4 mx-auto">
          <h2 className="head-text">You have <span className="curve-underline relative">questions</span>, we have answers.</h2>
          <Tabs defaultValue="navigate">
            <TabsList className="h-20 bg-transparent p-1 rounded-md flex gap-2 justify-normal">
              <TabsTrigger
                value="navigate"
                className="inline-flex items-center justify-center px-4 py-2 rounded-md text-sm font-medium transition-colors outline focus:outline-none focus:ring-black-500 hover:bg-gray-100 dark:hover:bg-gray-800 data-[state=active]:bg-gray-600 data-[state=active]:text-white data-[state=active]:shadow-sm"
              >
                How to Navigate Your Health Insurance
              </TabsTrigger>
              <TabsTrigger
                value="start"
                className="inline-flex items-center justify-center px-4 py-2 rounded-md text-sm font-medium transition-colors outline focus:outline-none focus:ring-black-500 hover:bg-gray-100 dark:hover:bg-gray-800 data-[state=active]:bg-gray-600 data-[state=active]:text-white data-[state=active]:shadow-sm"
              >
                How to Start Your Own Private Practice
              </TabsTrigger>
              <TabsTrigger
                value="impact"
                className="inline-flex items-center justify-center px-4 py-2 rounded-md text-sm font-medium transition-colors outline focus:outline-none focus:ring-black-500 hover:bg-gray-100 dark:hover:bg-gray-800 data-[state=active]:bg-gray-600 data-[state=active]:text-white data-[state=active]:shadow-sm"
              >
                Impact Healthshare Information
              </TabsTrigger>
            </TabsList>
            <TabsContent value="impact">The Impact Content</TabsContent>
            <TabsContent value="navigate">
              <p className="fs-17">Find the answers for the most frequently asked questions below</p>
              <section className="mt-9 flex flex-col gap-10">
                <Accordion type="single" collapsible className="w-full">
                  {education.map((faq) => (
                    <AccordionItem key={faq.slug} value={faq.slug}>
                      <AccordionTrigger>
                        {faq.question}
                      </AccordionTrigger>
                      <AccordionContent>
                        {faq.answer}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </section>
            </TabsContent>
            <TabsContent value="start">
              <div className="mx-auto">
                <section>
                  <h1 className="head-text">Build Your Own Practice <span className="curve-underline relative">Checklist</span></h1>
                  <p className="text-lg">
                    Starting your own practice can be wonderfully rewarding, allowing you to earn what you deserve.
                    We want to assist you in making the process less overwhelming.
                    This step-by-step checklist will help you get your practice up and running.
                    (Assumes you're licensed and educated.)
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-semibold mb-4">Checklist Steps</h2>
                  <Card>
                    <CardContent className="space-y-4 pt-6">
                      <ol className="list-decimal list-inside space-y-2 text-base">
                        <li>
                          Obtain a business EIN number: It&apos;s free for sole proprietorships. Be cautious of third-party sites that charge. Apply directly via the
                          <a
                            href="https://irs-tax-id-ein-gov.com/irs-2021/?utm_medium=cpc&utm_campaign=15581835982&utm_term=apply%20for%20ein&gclid=Cj0KCQjwgO2XBhCaARIsANrW2X2vU9UPTTeVONZgF8BThFFCdn-2Gp-QdwQY_oBP-eSc1VUFCGlPwgQaAk_SEALw_wcB"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-600 underline ml-1"
                          >
                            IRS Website
                          </a>.
                        </li>
                        <li>Consult your CPA about tax setup, EIN, and payment structuring.</li>
                        <li>Register and obtain an NPI number at <a href="https://nppes.cms.hhs.gov/login" target="_blank" className="text-blue-600 underline ml-1">https://nppes.cms.hhs.gov/login</a></li>
                        <li>Research and obtain liability insurance.</li>
                        <li>
                          Create a space for your practice. If from home, check HOA regulations. Look for existing professionals leasing space.
                        </li>
                        <li>
                          Create a list of services. Include a mission or values statement to help clarify your practice to new clients.
                        </li>
                        <li>Upload your information to Thrive Everywhere.</li>
                        <li>Create a Google Maps business page to improve discoverability.</li>
                        <li>
                          List professionals you&apos;d like to educate about your services. Referrals are vital for sustainability.
                        </li>
                        <li>Design a logo.</li>
                        <li>Create business cards and possibly a brochure.</li>
                        <li>
                          Decide how you&apos;ll document sessions: software or custom templates (e.g., Word docs).
                        </li>
                        <li>Create a business social media account or page. Consider launching a website.</li>
                        <li>
                          Once ready, hang your shingle and start your practice — it&apos;s time to earn your value!
                        </li>
                      </ol>
                    </CardContent>
                  </Card>
                </section>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
      </>
  );
}

export default Education;
