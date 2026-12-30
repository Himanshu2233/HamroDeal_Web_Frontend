"use client";

import "reflect-metadata";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { useForm } from "react-hook-form";
import { LoginDto } from "@/lib/dto/login.dto";

const resolver = classValidatorResolver(LoginDto);

export function LoginForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitSuccessful },
  } = useForm<LoginDto>({ resolver });
  const [showPassword, setShowPassword] = useState(false);

  return (
    <form
      noValidate
      className="flex flex-col gap-[18px]"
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
          aria-describedby={errors.email ? "login-email-error" : undefined}
          className="h-12 w-full rounded-lg border border-[#e4e9f0] bg-white px-[14px] text-[14px] placeholder:text-[#8994a6] focus:border-[#2563eb] focus:outline-none"
        />
        {errors.email && (
          <p
            id="login-email-error"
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
            placeholder="Enter your password"
            autoComplete="current-password"
            aria-invalid={Boolean(errors.password)}
            aria-describedby={errors.password ? "login-password-error" : undefined}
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
        {errors.password && (
          <p
            id="login-password-error"
            className="text-[12px] text-red-600"
            role="alert"
          >
            {errors.password.message}
          </p>
        )}
        <div className="flex h-8 items-center justify-end">
          <Link
            href="/forgot-password"
            className="text-[13px] font-semibold text-[#2563eb]"
          >
            Forgot password?
          </Link>
        </div>
      </div>

      <div className="flex flex-col gap-5">
        <button
          type="submit"
          className="h-12 w-full rounded-lg bg-[#2563eb] text-[14px] font-semibold text-white hover:bg-[#1d4ed8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563eb]"
        >
          Login
        </button>
        {isSubmitSuccessful && (
          <p className="text-center text-[12px] text-[#237357]" role="status">
            Form is valid. Login is not connected yet.
          </p>
        )}
        <p className="text-center text-[13px] text-[#637187]">
          New to HamroDeal?{" "}
          <Link href="/register" className="font-semibold text-[#2563eb]">
            Sign up
          </Link>
        </p>
      </div>
    </form>
  );
}
