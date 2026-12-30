"use client";

import "reflect-metadata";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { useForm, useWatch } from "react-hook-form";
import { RegisterDto } from "@/lib/dto/register.dto";
import { PasswordStrength } from "./PasswordStrength";

const resolver = classValidatorResolver(RegisterDto);

export function RegisterForm() {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitSuccessful },
  } = useForm<RegisterDto>({ resolver });
  const password = useWatch({ control, name: "password" }) ?? "";
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  return (
    <form
      noValidate
      className="flex flex-col gap-[18px]"
      onSubmit={handleSubmit(() => undefined)}
    >
      <div className="flex flex-col gap-[18px]">
        <div className="flex flex-col gap-[7px]">
          <label htmlFor="name" className="text-[13px] font-medium">
            Full name
          </label>
          <input
            {...register("name")}
            id="name"
            type="text"
            required
            placeholder="Enter your full name"
            autoComplete="name"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "register-name-error" : undefined}
            className="h-12 w-full rounded-lg border border-[#e4e9f0] bg-white px-[14px] text-[14px] placeholder:text-[#8994a6] focus:border-[#2563eb] focus:outline-none"
          />
          {errors.name && (
            <p
              id="register-name-error"
              className="text-[12px] text-red-600"
              role="alert"
            >
              {errors.name.message}
            </p>
          )}
        </div>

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
            aria-describedby={errors.email ? "register-email-error" : undefined}
            className="h-12 w-full rounded-lg border border-[#e4e9f0] bg-white px-[14px] text-[14px] placeholder:text-[#8994a6] focus:border-[#2563eb] focus:outline-none"
          />
          {errors.email && (
            <p
              id="register-email-error"
              className="text-[12px] text-red-600"
              role="alert"
            >
              {errors.email.message}
            </p>
          )}
        </div>

        <div className="flex flex-col gap-[7px]">
          <label htmlFor="password" className="text-[13px] font-medium">
            Password
          </label>
          <div className="flex h-12 items-center gap-3 rounded-lg border border-[#e4e9f0] bg-white px-[14px] focus-within:border-[#2563eb]">
            <input
              {...register("password")}
              id="password"
              type={showPassword ? "text" : "password"}
              required
              placeholder="Create a password"
              autoComplete="new-password"
              aria-invalid={Boolean(errors.password)}
              aria-describedby="password-strength register-password-note"
              className="min-w-0 flex-1 bg-transparent text-[14px] placeholder:text-[#8994a6] focus:outline-none"
            />
            <button
              type="button"
              onClick={() => setShowPassword((visible) => !visible)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              aria-pressed={showPassword}
              className="rounded p-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563eb]"
            >
              <Image src="/auth/eye.svg" width={18} height={18} alt="" />
            </button>
          </div>
          <PasswordStrength id="password-strength" password={password} />
          {errors.password ? (
            <p
              id="register-password-note"
              className="text-[12px] text-red-600"
              role="alert"
            >
              {errors.password.message}
            </p>
          ) : (
            <p
              id="register-password-note"
              className="text-[12px] leading-[1.5] text-[#637187]"
            >
              Use at least 8 characters, including a letter and a number.
            </p>
          )}
        </div>

        <div className="flex flex-col gap-[7px]">
          <label htmlFor="confirmPassword" className="text-[13px] font-medium">
            Confirm password
          </label>
          <div className="flex h-12 items-center gap-3 rounded-lg border border-[#e4e9f0] bg-white px-[14px] focus-within:border-[#2563eb]">
            <input
              {...register("confirmPassword")}
              id="confirmPassword"
              type={showConfirm ? "text" : "password"}
              required
              placeholder="Enter your password again"
              autoComplete="new-password"
              aria-invalid={Boolean(errors.confirmPassword)}
              aria-describedby={
                errors.confirmPassword ? "register-confirm-error" : undefined
              }
              className="min-w-0 flex-1 bg-transparent text-[14px] placeholder:text-[#8994a6] focus:outline-none"
            />
            <button
              type="button"
              onClick={() => setShowConfirm((visible) => !visible)}
              aria-label={
                showConfirm ? "Hide confirm password" : "Show confirm password"
              }
              aria-pressed={showConfirm}
              className="rounded p-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563eb]"
            >
              <Image src="/auth/eye.svg" width={18} height={18} alt="" />
            </button>
          </div>
          {errors.confirmPassword && (
            <p
              id="register-confirm-error"
              className="text-[12px] text-red-600"
              role="alert"
            >
              {errors.confirmPassword.message}
            </p>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-5">
        <p className="text-[12px] leading-[1.7] text-[#637187]">
          By creating an account, you agree to our{" "}
          <span className="font-medium text-[#2563eb]">Terms of use</span> and{" "}
          <span className="font-medium text-[#2563eb]">Privacy policy</span>.
        </p>
        <button
          type="submit"
          className="h-12 w-full rounded-lg bg-[#2563eb] text-[14px] font-semibold text-white hover:bg-[#1d4ed8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563eb]"
        >
          Create account
        </button>
        {isSubmitSuccessful && (
          <p className="text-center text-[12px] text-[#237357]" role="status">
            Form is valid. Signup is not connected yet.
          </p>
        )}
        <p className="text-center text-[13px] text-[#637187]">
          Already have an account?{" "}
          <Link href="/login" className="font-semibold text-[#2563eb]">
            Login
          </Link>
        </p>
      </div>

      <div className="flex items-start gap-[9px] rounded-lg bg-[#f6f8fb] p-3 text-[12px] leading-[1.5] text-[#637187]">
        <Image src="/auth/lock-keyhole.svg" width={16} height={16} alt="" />
        <p>Your account email isn’t shown on your public profile.</p>
      </div>
    </form>
  );
}
