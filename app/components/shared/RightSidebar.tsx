import { currentUser } from "@clerk/nextjs";

async function RightSidebar() {
  const clerkUser = await currentUser();
  if (!clerkUser) return null;

  return (
    <section className="custom-scrollbar rightsidebar">
      Right Side Bar
    </section>
  );
}

export default RightSidebar;
