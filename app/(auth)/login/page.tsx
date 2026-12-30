import { LoginForm } from "@/components/auth/LoginForm";
import { AuthLayout } from "@/components/auth/AuthLayout";

export default function Page() {
  return (
    <AuthLayout>
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-2">
          <h1 className="text-[29px] font-semibold leading-[1.25]">
            Welcome back.
          </h1>
          <p className="text-[14px] leading-[1.5] text-[#637187]">
            Login to pick up your conversations, saved finds and local deals.
          </p>
        </div>
        <LoginForm />
      </div>
    </AuthLayout>
  );
}
