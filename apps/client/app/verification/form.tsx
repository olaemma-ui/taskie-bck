'use client'
import { useEffect, useState } from 'react';
import OtpInput from 'react-otp-input';
import { Button } from '../../../../packages/ui/src/button';
import { useRouter } from 'next/navigation';
import { toast } from 'react-toastify';
import { LocalStorageKeys } from '../../../../packages/core/localstorage/local_storage_keys';
import { useVerifyOtp } from '../_hooks/useVerify';
import { useResendOTP } from '../_hooks/useResendOTP';
import { formatTime } from '../../../../packages/core/utils/time-utils';


export const OtpVerificationForm = () => {

    const [timeLeft, setTimeLeft] = useState(60); // countdown timer (seconds)


    const [otp, setOtp] = useState("");
    const router = useRouter();

    const { mutate: verifyOtp, isPending } = useVerifyOtp();
    const { mutate: resendOtp } = useResendOTP();

    // countdown effect
    useEffect(() => {
        if (timeLeft <= 0) return;

        const timer = setInterval(() => {
            setTimeLeft((prev) => prev - 1);
        }, 1000);

        return () => clearInterval(timer);
    }, [timeLeft]);

    const handleResend = () => {
        const email = localStorage.getItem(LocalStorageKeys.EMAIL) ?? '';
        setOtp('');
        resendOtp(
            { email },
            {
                onSuccess(res) {
                    if (res.success) {
                        localStorage.setItem(
                            LocalStorageKeys.VERIFICATION_TOKEN,
                            res.data?.verificationToken ?? ''
                        );
                        toast.success(res.message);
                        setTimeLeft(60); // reset countdown
                    } else {
                        console.log({ res });
                        toast.error(res.error.message ?? "Invalid OTP");
                    }
                },
            }
        );
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (otp.length !== 4) {
            toast.error("Please enter the 4-digit code");
            return;
        }

        verifyOtp(
            { otp: otp },
            {
                onSuccess: (res) => {
                    if (res.success) {
                        localStorage.removeItem(LocalStorageKeys.VERIFICATION_TOKEN);
                        localStorage.setItem(
                            LocalStorageKeys.ACCESS_TOKEN,
                            res.data?.accessToken ?? ''
                        );
                        router.push("/verification/success");
                    } else {
                        console.log({ res });
                        toast.error(res.error.message ?? "Invalid OTP");
                    }
                },
                onError: (err) => {
                    toast.error(err.message ?? "Something went wrong");
                },
            }
        );
    };


    return (
        <form
            onSubmit={handleSubmit}
            className="w-full flex flex-col gap-5 items-center"
        >
            <OtpInput
                value={otp}
                onChange={setOtp}
                numInputs={4}
                renderSeparator={<span className="px-1"></span>}
                renderInput={(props) => (
                    <input
                        {...props}
                        readOnly={isPending}
                        className="bg-white min-w-[50px] h-[50px] rounded-[14px] text-lg text-[#009FD9] outline-none focus:border focus:border-[#009FD9]/40"
                    />
                )}
            />

            {timeLeft > 0 ? (
                <p className="text-black font-semibold text-sm">{formatTime(timeLeft)}</p>
            ) : (
                <button
                    type="button"
                    onClick={handleResend}
                    className="text-[#009FD9] font-semibold text-sm cursor-pointer outline-none"
                >
                    Resend OTP
                </button>
            )}
            <Button
                type="submit"
                className="min-w-full text-sm h-[45px] rounded-full! bg-[#009FD9] mt-5"
                loading={isPending}
            >
                Verify your email
            </Button>
        </form>
    );
};