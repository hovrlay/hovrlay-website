"use client";

import { useEffect } from "react";
import SuccessCheckIcon from "@/assets/success-check.svg";

const PaymentSuccess = () => {
  useEffect(() => {
    document.title = "Payment Successful | Hovrlay";
    window.location.href = "hovrlay://payment/success";
  }, []);

  return (
    <div className="min-h-screen bg-background px-5">
      <style>{`
        .check-circle {
          stroke-dasharray: 126;
          stroke-dashoffset: 126;
          animation: draw-stroke 0.65s ease-out forwards;
        }

        .check-mark {
          stroke-dasharray: 36;
          stroke-dashoffset: 36;
          animation: draw-stroke 0.45s ease-out 0.25s forwards;
        }

        @keyframes draw-stroke {
          to {
            stroke-dashoffset: 0;
          }
        }
      `}</style>

      <div className="mx-auto flex min-h-screen max-w-xl items-center justify-center py-16">
        <div className="w-full text-center">
          <div className="mb-7 flex justify-center">
            <SuccessCheckIcon className="h-12 w-12 shrink-0" />
          </div>

          <h1 className="text-3xl sm:text-4xl font-semibold text-foreground mb-3">
            Payment Successful
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground mb-7">
            Your Call Credits have been added to your account.
          </p>

          <p className="text-sm sm:text-base text-muted-foreground mb-7">
            You can now close this window and return to Hovrlay.
          </p>
        </div>
      </div>
    </div>
  );
};

export default PaymentSuccess;
