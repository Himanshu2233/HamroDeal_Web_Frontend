"use client";

import "reflect-metadata";
import Link from "next/link";
import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { useForm } from "react-hook-form";
import { ForgetPasswordDto } from "@/lib/dto/forget-password.dto";

const resolver = classValidatorResolver(ForgetPasswordDto);

export function ForgetPasswordForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitSuccessful },
  } = useForm<ForgetPasswordDto>({ resolver });

  return (
    <form
      noValidate
      className="flex flex-col gap-6"
      onSubmit={handleSubmit(() => undefined)}
    >
      <div className="flex flex-col gap-[7px]">
        <label htmlFor="email" className="text-[13px] font-medium">
          Email address
        </label>
        <input
          {...register("email")}
          id="email"
          type="email"
          required
          placeholder="you@example.com"
          autoComplete="email"
          inputMode="email"
          autoCapitalize="none"
          spellCheck={false}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "forgot-email-error" : undefined}
          className="h-12 w-full rounded-lg border border-[#e4e9f0] bg-white px-[14px] text-[14px] placeholder:text-[#8994a6] focus:border-[#2563eb] focus:outline-none"
        />
        {errors.email && (
          <p
            id="forgot-email-error"
            className="text-[12px] text-red-600"
            role="alert"
          >
            {errors.email.message}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-5">
        <button
          type="submit"
          className="h-12 w-full rounded-lg bg-[#2563eb] text-[14px] font-semibold text-white hover:bg-[#1d4ed8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563eb]"
        >
          Send reset link
        </button>
        {isSubmitSuccessful && (
          <p className="text-center text-[12px] text-[#237357]" role="status">
            Form is valid. Password reset is not connected yet.
          </p>
        )}
        <Link
          href="/login"
          className="text-center text-[13px] font-semibold leading-[1.5] text-[#2563eb]"
        >
          Back to login
        </Link>
      </div>
    </form>
  );
}
