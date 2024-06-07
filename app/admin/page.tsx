import { currentUser } from "@clerk/nextjs";
import Link from "next/link";
import { redirect } from "next/navigation";

async function Admin() {
  const user = await currentUser();

  return (
    <>
      <h1 className="head-text text-left">Admin</h1>
      <Link href={"/admin/approveProviders"}>
        <p className="text-light-1 max-lg:hidden">Approve Providers</p>
      </Link>
    </>
  );
}

export default Admin;
