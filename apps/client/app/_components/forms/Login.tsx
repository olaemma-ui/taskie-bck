"use client";

import { useState } from "react";
import { validate } from '../../../../../packages/core/validation/index';
import { Button } from "../../../../../packages/ui/src/button";
import { Input } from "../../../../../packages/ui/src/Input";
import Link from "next/link";
import { BsEnvelopeFill, BsGoogle, BsLinkedin } from "react-icons/bs";
import { LoginDto } from '../../../../../packages/core/domain/entities/Auth';
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { LocalStorageKeys } from "../../../../../packages/core/localstorage/local_storage_keys";
import { useLogin } from "../../_hooks/useLogin";
import { motion } from "framer-motion";

const schema = {
  email: { required: true },
  password: { required: true },
} as const;

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay },
  }),
};

export default function LoginForm() {
  const router = useRouter();

  const [form, setForm] = useState<LoginDto>({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState<
    Partial<Record<keyof LoginDto, string>>
  >({});

  const { mutate: login, error, isPending } = useLogin();
  const [errorMessage, setErrorMessage] = useState<string | undefined>(
    undefined
  );

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setErrorMessage(undefined);
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(undefined);

    const result = validate<LoginDto>(form, schema);
    if (!result.success) {
      setErrors(result.errors);
      return;
    }

    login(form, {
      onSuccess: (data) => {
        if (data.success) {
          localStorage.setItem(
            LocalStorageKeys.ACCESS_TOKEN,
            data?.data?.accessToken ?? ""
          );
          router.push("/complete-profile");
        } else {
          toast.error(data.error?.message);
        }
      },
      onError: (error) => {
        if (error instanceof Error) {
          toast.error(error.message);
        } else {
          toast.error("An error occurred");
        }
      },
    });
    setErrors({});
  };

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      className="w-full max-w-md mx-auto my-auto"
    >
      <motion.h2
        custom={0.1}
        variants={fadeInUp}
        className="text-2xl font-semibold text-black text-center mb-8"
      >
        Sign In
      </motion.h2>

      <motion.form
        onSubmit={handleSubmit}
        className="space-y-4"
        custom={0.2}
        variants={fadeInUp}
      >
        <motion.div
          custom={0.3}
          variants={fadeInUp}
          className="flex justify-center md:gap-16 gap-8"
        >
          <Link href="" className="bg-[#F5F7FA] p-3 rounded-full">
            <BsLinkedin className="text-black" />
          </Link>
          <Link href="" className="bg-[#F5F7FA] p-3 rounded-full">
            <BsGoogle className="text-black" />
          </Link>
          <Link href="" className="bg-[#F5F7FA] p-3 rounded-full">
            <BsEnvelopeFill className="text-black" />
          </Link>
        </motion.div>

        <motion.div custom={0.4} variants={fadeInUp}>
          <Input
            label="Email"
            placeholder="example@domain.com"
            name="email"
            type="email"
            value={form.email}
            readOnly={isPending}
            onChange={handleChange}
            error={errors.email}
          />
        </motion.div>

        <motion.div custom={0.5} variants={fadeInUp}>
          <Input
            label="Password"
            placeholder="********"
            name="password"
            type="password"
            value={form.password}
            error={errors.password}
            onChange={handleChange}
            readOnly={isPending}
          />
        </motion.div>

        <motion.div custom={0.6} variants={fadeInUp}>
          <Link href={"/forget-password"} className="text-sm text-[#009FD9]">
            Forget Password?
          </Link>
        </motion.div>

        <motion.div custom={0.7} variants={fadeInUp}>
          <Button
            type="submit"
            className="w-full rounded-full! mt-5 bg-[#009FD9]!"
            loading={isPending}
          >
            Sign In
          </Button>
        </motion.div>

        <motion.p
          custom={0.8}
          variants={fadeInUp}
          className="mt-4 text-center text-sm text-black/80"
        >
          {"Don't have an account?"}{" "}
          <Link href="/register" className="text-[#009FD9]">
            Register
          </Link>
        </motion.p>
      </motion.form>
    </motion.div>
  );
}
