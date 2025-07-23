"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { updateProvider } from "@/lib/actions/provider.actions";
import { useToast } from "@/components/ui/use-toast";
import ProviderCard from "@/components/cards/ProviderCard";
import { Provider } from "@/lib/constants/types";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch"

interface Props {
  provider: Provider;
}

const ApproveProvider = ({ provider }: Props) => {
  const router = useRouter();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);

  const handleApproveProvider = async (id: string) => {
    try {
      setLoading(true);
      const response = await updateProvider(id, { approved: true });
    } catch (error) {
      console.error(
        "Something went wrong when trying to approve provider.",
        error
      );
    } finally {
      toast({
        title: "Success.",
        description: "Provider approved.",
      });
      setLoading(false);
      router.refresh();
    }
  };

  return (
    <>
      <ProviderCard key={provider._id} provider={provider} />
      <Button
        disabled={loading}
        color="primary"
        onClick={() => handleApproveProvider(provider._id)}
      >
        Approve
      </Button>
    </>
  );
};

export default ApproveProvider;
