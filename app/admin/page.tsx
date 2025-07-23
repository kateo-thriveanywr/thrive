import { fetchUser } from "@/lib/actions/user.actions";
import { currentUser } from "@clerk/nextjs";

import Link from "next/link";

async function Admin() {

  return (
    <>
      <h1 className="head-text text-left">Admin</h1>
      <Link href={"/admin/approveProviders"}>
        <p className="max-lg:hidden">Approve Providers</p>
      </Link>
            <Link href={"/admin/providers"}>
        <p className="max-lg:hidden">Providers List</p>
      </Link>
    </>
  );
}

export default Admin;
