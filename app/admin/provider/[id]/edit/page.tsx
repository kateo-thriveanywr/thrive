import { currentUser } from "@clerk/nextjs";
import ProviderEditAdmin from "@/app/components/forms/ProviderEditAdmin";
import { fetchUser } from "@/lib/actions/user.actions";
import { fetchProvider } from "@/lib/actions/provider.actions";

const AdminEditProvider = async ({ params }: { params: { id: string } }) => {
    // const clerkUser = await currentUser();
    // if (!clerkUser) return null;
    // const userInfo = await fetchUser(clerkUser.id);
    // if (!userInfo)
    //     return (
    //         <section>
    //             <h1>No User Found.</h1>
    //         </section>
    //     );
    const provider = await fetchProvider(params.id);
    if (!provider) return null;
    return (
        <ProviderEditAdmin
            provider={provider}
        />
    );
};

export default AdminEditProvider;
