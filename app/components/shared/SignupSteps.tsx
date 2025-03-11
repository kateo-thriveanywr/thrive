import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, UserPlus, ShieldCheck } from "lucide-react";

const steps = [
  {
    title: "Step 1: Sign Up",
    description: "Enter your details to create an account.",
    icon: <UserPlus className="w-8 h-8" />,
  },
  {
    title: "Step 2: Create a Provider",
    description: "Enter your provider details that you wish to display on the app.",
    icon: <ShieldCheck className="w-8 h-8" />,
  },
  {
    title: "Step 3: Choose and Pay",
    description: "Select the payment options that work for you and complete the payment!",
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
