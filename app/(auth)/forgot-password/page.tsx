import { AuthLayout } from "@/components/auth/AuthLayout";
import { ForgetPasswordForm } from "@/components/auth/ForgetPasswordForm";

export default function Page() {
  return (
    <AuthLayout>
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-2">
          <h1 className="text-[29px] font-semibold leading-[1.25]">
            Forgot your password?
          </h1>
          <p className="text-[14px] leading-[1.5] text-[#637187]">
            Enter the email address associated with your account. We’ll send you
            a link to reset your password.
          </p>
        </div>
        <ForgetPasswordForm />
      </div>
    </AuthLayout>
  );
}
