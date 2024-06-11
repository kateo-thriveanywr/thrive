import { currentUser } from "@clerk/nextjs";
import { redirect } from "next/navigation";
import { education } from "@/lib/constants/data";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/app/components/ui/card";

async function Education() {
  const user = await currentUser();

  return (
    <>
      <h1 className="head-text text-left">Education</h1>

      <section className="mt-9 flex flex-col gap-10">
        <p className="text-left text-light-2">
          Figuring out your healthcare insurance can be complicated, so let us
          help you. Here are some FAQs to get you started.
        </p>
        {education.map((faq) => (
          <Card key={faq.slug}>
            <CardHeader>
              <CardTitle className="text-light-2">{faq.question}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-light-2">{faq.answer}</p>
            </CardContent>
          </Card>
        ))}
      </section>
    </>
  );
}

export default Education;
