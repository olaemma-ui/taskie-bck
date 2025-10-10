"use client";

import { useState } from "react";
import { validate } from '../../../../../packages/core/validation/index';
import { Button } from "../../../../../packages/ui/src/button";
import { Input } from "../../../../../packages/ui/src/Input";
import Link from "next/link";
import { RegisterDto } from "../../../../../packages/core/domain/entities/Auth";
import { BsLinkedin, BsGoogle, BsEnvelopeFill } from "react-icons/bs";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";
import { LocalStorageKeys } from '../../../../../packages/core/localstorage/local_storage_keys';
import { useRegister } from "../../_hooks/useRegister";
import { motion } from "framer-motion";

const schema = {
  fullName: { required: true },
  email: { required: true },
  password: { required: true, strongPassword: true },
  confirmPassword: { required: true },
  role: { required: true }
} as const;

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay },
  }),
};

export default function SignUpForm() {
  const router = useRouter();

  const [form, setForm] = useState<RegisterDto>({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "CLIENT"
  });

  const { mutate: register, error, isPending } = useRegister();
  const [errors, setErrors] = useState<Partial<Record<keyof RegisterDto, string>>>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const result = validate<RegisterDto>(form, schema);
    if (!result.success) {
      setErrors(result.errors);
      return;
    }
    if (form.fullName.split(" ").length <= 1) {
      setErrors({ fullName: "Enter your full name" });
      return;
    }

    if (form.confirmPassword !== form.password) {
      setErrors({ confirmPassword: "Passwords do not match" });
      return;
    }

    setErrors({});
    register(form, {
      onSuccess: (data) => {
        if (data.success) {
          localStorage.setItem(
            LocalStorageKeys.VERIFICATION_TOKEN,
            data.data?.verificationToken ?? ""
          );
          localStorage.setItem(LocalStorageKeys.EMAIL, form.email);
          router.push("/verification");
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
      className="mx-auto my-auto w-full max-w-md"
    >
      <motion.h2
        custom={0.1}
        variants={fadeInUp}
        className="text-2xl font-semibold text-black text-center mb-8"
      >
        Sign Up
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
            label="Full Name"
            name="fullName"
            placeholder="John Doe"
            value={form.fullName}
            readOnly={isPending}
            onChange={handleChange}
            error={errors.fullName}
          />
        </motion.div>

        <motion.div custom={0.5} variants={fadeInUp}>
          <Input
            label="Work email"
            name="email"
            placeholder="example@example.com"
            type="email"
            value={form.email}
            readOnly={isPending}
            onChange={handleChange}
            error={errors.email}
          />
        </motion.div>

        <motion.div custom={0.6} variants={fadeInUp}>
          <Input
            label="Password"
            name="password"
            placeholder="********"
            type="password"
            readOnly={isPending}
            value={form.password}
            onChange={handleChange}
            error={errors.password}
          />
        </motion.div>

        <motion.div custom={0.7} variants={fadeInUp}>
          <Input
            label="Confirm Password"
            name="confirmPassword"
            placeholder="********"
            type="password"
            readOnly={isPending}
            value={form.confirmPassword}
            onChange={handleChange}
            error={errors.confirmPassword}
          />
        </motion.div>

        <motion.div custom={0.8} variants={fadeInUp}>
          <Button
            type="submit"
            className="w-full rounded-full! bg-[#009FD9] mt-5"
            loading={isPending}
          >
            Sign Up
          </Button>
        </motion.div>

        <motion.p
          custom={0.9}
          variants={fadeInUp}
          className="mt-4 text-center text-sm text-black/80"
        >
          Already have an account?{" "}
          <Link href="/" className="text-[#009FD9]">
            Login
          </Link>
        </motion.p>
      </motion.form>
    </motion.div>
  );
}
