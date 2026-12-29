"use client";

import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { IsEmail, IsNotEmpty } from "class-validator";
import Image from "next/image";
import Link from "next/link";
import { useForm } from "react-hook-form";

class LoginFields {
  @IsEmail({}, { message: "Enter a valid email address." })
  email!: string;

  @IsNotEmpty({ message: "Enter your password." })
  password!: string;
}

export default function Page() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitSuccessful },
  } = useForm<LoginFields>({
    resolver: classValidatorResolver(LoginFields),
  });

  return (
    <div className="flex min-h-screen flex-col bg-[#f6f8fb] text-[#13233b]">
      <header className="flex h-[88px] shrink-0 items-center justify-between border-b border-[#e4e9f0] bg-white px-5 sm:px-8 lg:px-20">
        <Link href="/" className="flex items-center gap-[7px]" aria-label="HamroDeal home">
          <Image src="/auth/brand-mark.svg" width={32} height={32} alt="" />
          <span className="text-[25px] leading-none">
            Hamro<span className="text-[#2563eb]">Deal</span>
          </span>
        </Link>
        <Link
          href="/"
          className="flex h-11 items-center gap-2 text-[13px] text-[#637187]"
        >
          <Image src="/auth/arrow-left.svg" width={17} height={17} alt="" />
          <span className="hidden sm:inline">Back to marketplace</span>
        </Link>
      </header>

      <main className="w-full flex-1 px-4 pb-6 pt-10 sm:px-8 md:pt-14">
        <section className="mx-auto grid min-h-[740px] w-full max-w-[1080px] overflow-hidden rounded-xl border border-[#e4e9f0] bg-white lg:grid-cols-[492px_minmax(0,1fr)]">
          <div className="flex flex-col bg-[#f6f8fb]">
            <div className="relative h-[220px] w-full shrink-0 md:h-[300px]">
              <Image
                src="/auth/local-connection.png"
                alt="Neighbors sharing a local marketplace"
                fill
                priority
                sizes="(min-width: 1024px) 492px, 100vw"
                className="object-cover"
              />
            </div>
            <div className="flex flex-col gap-[18px] p-6 sm:p-9">
              <p className="text-[11px] text-[#2563eb]">
                NEPAL’S LOCAL MARKETPLACE
              </p>
              <h2 className="text-[30px] leading-[1.18] sm:text-[34px]">
                Great finds.
                <br />
                Closer to home.
              </h2>
              <p className="text-[14px] leading-[1.5] text-[#637187]">
                Buy, sell and connect with real people in your neighborhood.
              </p>
              <div className="flex items-center gap-2 text-[13px] text-[#637187]">
                <Image
                  src="/auth/shield-check.svg"
                  width={18}
                  height={18}
                  alt=""
                />
                <span>Local deals. Real people.</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-center p-6 sm:p-9 lg:p-12">
            <div className="flex flex-col gap-6">
              <div className="flex flex-col gap-2">
                <h1 className="text-[29px] font-semibold leading-[1.25]">
                  Welcome back.
                </h1>
                <p className="text-[14px] leading-[1.5] text-[#637187]">
                  Login to pick up your conversations, saved finds and local deals.
                </p>
              </div>

              <form
                noValidate
                onSubmit={handleSubmit(() => undefined)}
                className="flex flex-col gap-[18px]"
              >
                <div className="flex flex-col gap-[7px]">
                  <label htmlFor="email" className="text-[13px] font-medium">
                    Email address
                  </label>
                  <input
                    {...register("email")}
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    autoComplete="email"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "email-error" : undefined}
                    className="h-12 w-full rounded-lg border border-[#e4e9f0] bg-white px-[14px] text-[14px] placeholder:text-[#8994a6] focus:border-[#2563eb] focus:outline-none"
                  />
                  {errors.email && (
                    <p id="email-error" className="text-[12px] text-red-600" role="alert">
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
                      type="password"
                      placeholder="Enter your password"
                      autoComplete="current-password"
                      aria-invalid={Boolean(errors.password)}
                      aria-describedby={
                        errors.password ? "password-error" : undefined
                      }
                      className="min-w-0 flex-1 bg-transparent text-[14px] placeholder:text-[#8994a6] focus:outline-none"
                    />
                    <Image
                      src="/auth/eye.svg"
                      width={18}
                      height={18}
                      alt=""
                    />
                  </div>
                  {errors.password && (
                    <p
                      id="password-error"
                      className="text-[12px] text-red-600"
                      role="alert"
                    >
                      {errors.password.message}
                    </p>
                  )}
                  <div className="flex h-8 items-center justify-end">
                    <a href="#" className="text-[13px] font-semibold text-[#2563eb]">
                      Forgot password?
                    </a>
                  </div>
                </div>
                <div className="flex flex-col gap-5">
                  <button
                    type="submit"
                    className="h-12 w-full rounded-lg bg-[#2563eb] text-[14px] font-semibold text-white hover:bg-[#1d4ed8]"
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
                    <Link
                      href="/register"
                      className="font-semibold text-[#2563eb]"
                    >
                      Sign up
                    </Link>
                  </p>
                </div>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="flex shrink-0 flex-col items-center gap-4 py-6 text-[12px] text-[#637187]">
        <nav className="flex gap-6" aria-label="Helpful links">
          <span>Help center</span>
          <span>Privacy policy</span>
          <span>Terms of use</span>
        </nav>
        <p className="text-[11px] text-[#8994a6]">
          © 2026 HamroDeal. Made for Nepal.
        </p>
      </footer>
    </div>
  );
}
