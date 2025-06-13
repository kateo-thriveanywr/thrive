import { education } from "@/lib/constants/data";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/app/components/ui/accordion";

async function Education() {
  return (
    <>
      <h1 className="head-text">You have <span className="curve-underline relative">questions</span>, we have answers.</h1>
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
    </>
  );
}

export default Education;
