"use client";

import { useLocale } from "@/i18n";

export function ErrorState({ message, onRetry }: { message: string; onRetry?: () => void }) {
  const { t } = useLocale();
  return (
    <div role="alert" className="card items-start">
      <p className="text-sm text-danger">{message}</p>
      {onRetry && (
        <button type="button" onClick={onRetry} className="btn btn-outline">
          {t("retry")}
        </button>
      )}
    </div>
  );
}
