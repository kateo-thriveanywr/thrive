import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, UserPlus, ShieldCheck } from "lucide-react";

const steps = [
  {
    title: "Step 1: Create Membership Account",
    description: "All clients will also create a membership account also, this is free!",
    icon: <UserPlus className="w-8 h-8" />,
  },
  {
    title: "Step 2: Choose Plan and Pay",
    description: "",
    icon: <ShieldCheck className="w-8 h-8" />,
  },
  {
    title: "Step 3: Create Provider Profile",
    description: "You will need your basic business information (Name, Address, Phone Number, Professional License number, etc). If you don't have the optional information, you can always come back and easily edit your profile.",
    icon: <CheckCircle className="w-8 h-8" />,
  },
];

export default function SignupSteps() {
  return (
    <div className="flex flex-col md:flex-row gap-6 justify-center items-center p-6">
      {steps.map((step, index) => (
        <Card key={index} className="w-80 shadow-lg rounded-2xl">
          <CardHeader className="flex flex-row items-center gap-4">
            {step.icon}
            <CardTitle>{step.title}</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600">{step.description}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
