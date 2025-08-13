import { ContactUs } from "@/app/components/shared/Contact";

async function About() {
  return (
    <>
      <h1 className="head-text text-left"><span className="curve-underline relative">About Us</span></h1>

      <section className="mt-9 flex flex-col gap-10">
        <p className="text-left">
          Dr. Kate Oland, founder of <a href="https://www.vagaro.com/us04/thrivehealthwellnessandphysicaltherapy" target="_blank">Thrive Holistic Physical Therapy</a>, has over 20 years of experience in the healthcare industry and launched her private practice five years ago, specializing in myofascial release. Passionate about helping people live their best lives, she is now dedicated to empowering other clinicians to build their own successful practices. Recognizing a gap in how specialty services are marketed to the public, she founded Thrive Everywhere to connect private practices with those who need them most. Her long-term vision includes establishing Thrive Everyone, a nonprofit scholarship fund providing access to health and wellness services for those who cannot afford care. Guided by the belief that health and wellness is healthcare, Dr. Oland is committed to transforming the healthcare experience so all people can reach their fullest potential.  When she isn't working, she enjoys playing Ultimate Frisbee and has been a leader in that arena ever since she founded the Saint Louis University Ladies Ultimate Team (SLULU) in 2001.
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
        </p>
        <p className="text-left">
          Chris R. Carroll has been legal counsel, and he is a shareholder and patent attorney at The Small
          Patent Law Group LLC, specializing in preparing and prosecuting U.S. and international patent
          applications in software, mechanical, and electrical technologies. Mr. Carroll was selected to
          Missouri Super Lawyers 2022–2024 and advises startups on IP strategy, portfolio development,
          and clearance.
        </p>
        <p className="text-left">
          Lewis Sheats is the Executive Director for the Chaifetz Center for Entrepreneurship at Saint
          Louis University. He has mentored Kate in the art of business ever since they met a few years
          ago.
        </p>
        <p className="text-left">
          Libby Brown is a seasoned marketing research leader with over two decades of experience.
          Libby brings deep expertise in quantitative methodologies and a passion for uncovering
          consumer insights and helping clients make smart, strategic decisions through data.
        </p>
        <p className="text-left">
          Dan Ramirez is A financial advisor to this project. Dan is a Portfolio Manager at Citadel focused
          on the technology sector. He has extensive prior experience in public and private investing as a
          Partner at Whale Rock Capital Partners.
        </p>
        <p className="text-left">Brandon Rochon is the Chief Creative Officer at <a href="https://notorious111.com/" target="_blank">Notorious 111</a>, where he leads the creative vision behind the agency&apos;s branding, design, and cultural strategy. With a background in anthropology-informed audience mapping and persona development, he transforms cultural insights into powerful brand narratives. Brandon plays a key role in shaping “Vision + Vibe”—Notorious 111’s signature approach to building bespoke brand worlds that resonate deeply and authentically. His leadership brings together design, storytelling, and strategic thinking in a zero-ego, impact-driven environment.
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
