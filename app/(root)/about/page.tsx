import { ContactUs } from "@/app/components/shared/Contact";

async function About() {
  return (
    <>
      <h1 className="head-text text-left"><span className="curve-underline relative">About Us</span></h1>

      <section className="mt-9 flex flex-col gap-10">
        <p className="text-left">
          Dr. Kate Oland BSES, MPT, DPT &amp; Certified Expert Level Myofascial Release Therapist</p>
        <p className="text-left">The founder of this company, Dr. Kate Oland, has over 20 years in the healthcare industry and
          founded her own private practice 5 years ago. She has made many professional connections
          that support this business endeavor as there is a gap in the market between advertising
          specialty services of private practices to the general public. The initial idea for this business was
          developed in a coaching session with her dear friend Brandon Rochon, the Chief Creative
          Officer of Notorious 111. Since then she has been working on growing her private practice
          Thrive Holistic Physical Therapy, where she primarily practices myofascial release. She is
          passionate about helping her clients live their best life, and now she wants to support other
          clinicians on their own journey to becoming their own boss. She also has a vision of Thrive
          Everywhere being a means to support her future non-profit organization, Thrive Everyone, a
          scholarship fund for those who can not afford to pay for health and wellness services. She
          believes that health and wellness is healthcare, and that all people are entitled to equal access
          to quality care. Her goal is to change the healthcare experience so that all people are able to
          reach their potential.
        </p>
        <p className="text-left">
          Thrive Everywhere also has the support of many mentors, and we would like to acknowledge
          that we would not be here today without their support.</p>
        <p className="text-left">
          Chris O&#39;Dell has been an advisor to this project. Chris graduated from William Jewell College
          with a degree in Business Information Systems. He currently serves as the President and co-
          owner of Xander e-Solutions, a web development firm based in Kansas City, Missouri. Chris has
          overseen numerous successful projects, including those for Jiffy Lube International, Shell Oil,
          the Kansas City Missouri Police Department, and the Kansas City National Security Campus.
        </p><p className="text-left">
          Chris R. Carroll has been legal counsel, and he is a shareholder and patent attorney at The Small
          Patent Law Group LLC, specializing in preparing and prosecuting U.S. and international patent
          applications in software, mechanical, and electrical technologies. Mr. Carroll was selected to
          Missouri Super Lawyers 2022–2024 and advises startups on IP strategy, portfolio development,
          and clearance.
        </p><p className="text-left">
          Lewis Sheats is the Executive Director for the Chaifetz Center for Entrepreneurship at Saint
          Louis University. He has mentored Kate in the art of business ever since they met a few years
          ago.
        </p><p className="text-left">
          Libby Brown is a seasoned marketing research leader with over two decades of experience.
          Libby brings deep expertise in quantitative methodologies and a passion for uncovering
          consumer insights and helping clients make smart, strategic decisions through data.
        </p><p className="text-left">
          Dan Ramirez is A financial advisor to this project. Dan is a Portfolio Manager at Citadel focused
          on the technology sector. He has extensive prior experience in public and private investing as a
          Partner at Whale Rock Capital Partners.
        </p>
      </section >


      <hr className="py-6"></hr>

      <h1 className="head-text text-left"><span className="curve-underline relative">Legal</span></h1>

      <section className="mt-9 flex flex-col gap-10">
        <p className="text-left">
          We are obligated to mention that we do not endorse any one clinician more than another.
          Clinicians have the option to purchase premium advertising, which could affect their visibility
          on this site.</p>
        <p className="text-left">
          We do want to mention that we have quality control measures in place. At this time we only
          onboard clinicians that have an official license to practice in their professional field. In the
          future we hope to have the ability to onboard other clinicians that may not have an official
          license but at this time we must maintain our credibility with the resources that are available to
          us.
        </p>
      </section>

      <hr className="py-6"></hr>

      <h1 className="head-text text-left"><span className="curve-underline relative">Contact</span></h1>

      <section id="contact" className="mt-9 flex flex-col gap-10">
        <p className="text-left">
          We are available for questions, feedback, or suggestions. Let us know how we can help!
        </p>
        <ContactUs />
      </section>
    </>
  );
}

export default About;
