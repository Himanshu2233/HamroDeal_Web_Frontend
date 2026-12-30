import { AuthLayout } from "@/components/auth/AuthLayout";
import { RegisterForm } from "@/components/auth/RegisterForm";

export default function Page() {
  return (
    <AuthLayout>
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-2">
          <h1 className="text-[29px] font-semibold leading-[1.25]">
            Join your local marketplace.
          </h1>
          <p className="text-[14px] leading-[1.5] text-[#637187]">
            Create an account to buy, sell and connect with people nearby.
          </p>
        </div>
        <RegisterForm />
      </div>
    </AuthLayout>
  );
}
