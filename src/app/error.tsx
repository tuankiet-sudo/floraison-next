"use client";
import { useEffect } from "react";
import { logClientError } from "./actions/logError";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    logClientError(error.message, error.stack || "");
  }, [error]);

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] px-6 text-center">
      <h2 className="text-3xl md:text-5xl mb-6 tracking-tight" style={{ fontFamily: 'var(--font-display)' }}>
        Đã có lỗi xảy ra
      </h2>
      <p className="text-muted-foreground text-sm font-light mb-10 max-w-md mx-auto leading-relaxed">
        Hệ thống gặp sự cố trong quá trình xử lý. Đội ngũ kỹ thuật đã được thông báo tự động để khắc phục.
      </p>
      <div className="flex gap-4">
        <button 
          onClick={() => reset()}
          className="bg-foreground text-background px-8 py-4 uppercase tracking-widest text-xs font-medium hover:bg-foreground/90 transition-colors"
        >
          Thử lại
        </button>
        <button 
          onClick={() => window.location.href = '/'}
          className="border border-border text-foreground px-8 py-4 uppercase tracking-widest text-xs font-medium hover:bg-secondary/50 transition-colors"
        >
          Về trang chủ
        </button>
      </div>
    </div>
  );
}
