"use client";

import { useEffect, useState } from "react";
import NotFound from "@/views/NotFound";
import SuccessCheckIcon from "@/assets/success-check.svg";

const AuthCallback = () => {
  const [shouldShow404, setShouldShow404] = useState(false);

  useEffect(() => {
    const searchParams = new URLSearchParams(window.location.search);
    const error = searchParams.get("error");
    const code = searchParams.get("code");

    if (error || !code) {
      setShouldShow404(true);
      return;
    }

    document.title = "Authentication Successful | Hovrlay";

    const deeplinkUrl = `hovrlay://auth/callback?code=${code}`;
    window.location.href = deeplinkUrl;
  }, []);

  if (shouldShow404) {
    return <NotFound />;
  }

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

          <h1 className="text-3xl sm:text-4xl font-semibold text-foreground mb-7">
            Authentication Successful
          </h1>

          <p className="text-sm sm:text-base text-muted-foreground mb-7">
            You can now close this window and return to Hovrlay.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AuthCallback;
