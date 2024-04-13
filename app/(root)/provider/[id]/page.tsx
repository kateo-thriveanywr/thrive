import { currentUser } from "@clerk/nextjs";
import { redirect } from "next/navigation";
import Image from "next/image";
// import Provider from "../../components/Provider";
// import ProviderEdit from "../../components/Provider/ProviderEdit";
// import { Container, Empty, Spacing } from "../../components/ui";
import Seo from "@/components/shared/Seo";
import { fetchProvider } from "@/lib/actions/provider.actions";
import ProviderHeader from "@/app/components/shared/ProviderHeader";
import { Button } from "@/app/components/ui/button";

async function ProviderPage({ params }: { params: { id: string } }) {
  const user = await currentUser();
  // const router = useRouter();
  const provider = await fetchProvider(params.id);
  if (!provider) {
    return (
      <section>
        <h1>Oops! Provider not found.</h1>
      </section>
    );
  }

  return (
    <section>
      <Seo title={provider.name} image={provider.image} />
      <ProviderHeader authUserId={user?.id} provider={provider} />
      {/* <Provider provider={provider} />
      {provider && (
        <Container maxWidth="sm" padding="none">
          <ProviderEdit provider={provider} />
        </Container>
      )} */}
      {user?.id === provider.user && (
        <Button
          className="user-card_btn"
          onClick={() => {
            redirect(`/provider/${params.id}/edit`);
          }}
        >
          View
        </Button>
      )}
    </section>
  );
}

export default ProviderPage;
