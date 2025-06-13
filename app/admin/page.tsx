import Link from "next/link";

async function Admin() {
  return (
    <>
      <h1 className="head-text text-left">Admin</h1>
      <Link href={"/admin/approveProviders"}>
        <p className="max-lg:hidden">Approve Providers</p>
      </Link>
    </>
  );
}

export default Admin;
