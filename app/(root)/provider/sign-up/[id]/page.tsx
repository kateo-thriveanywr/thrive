"use client";
import React, { useState } from "react";
import { currentUser } from "@clerk/nextjs";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { subscribeAsProvider } from "@/lib/actions/user.actions";

interface Props {
  params: {
    id: string;
  };
}

const ProviderSignUp = ({ params }: Props) => {
  const [loading, setLoading] = useState(false);

  const signUpAsProvider = async () => {
    try {
      setLoading(true);
      const response = await subscribeAsProvider(params.id);
      window.location.href = response;
    } catch (error) {
      console.error(
        "Something went wrong when trying to sign up as a provider.",
        error
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="w-[350px]">
      <CardHeader>
        <CardTitle className="text-light-2">Sign Up as a Provider</CardTitle>
        <CardDescription className="text-light-2">
          It&apos;s easy to sign up and advertise your services to reach new
          clients.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-light-2">
          The monthly fee is only $6. Put some more good selling points here.
        </p>
        {/* <form>
          <div className="grid w-full items-center gap-4">
            <div className="flex flex-col space-y-1.5">
              <Label htmlFor="name">Name</Label>
              <Input id="name" placeholder="Name your provider" />
            </div>
          </div>
        </form> */}
      </CardContent>
      <CardFooter className="flex justify-between">
        <Button disabled={loading} color="primary" onClick={signUpAsProvider}>
          Sign Up
        </Button>
      </CardFooter>
    </Card>
  );
};

export default ProviderSignUp;
