import type { ReactNode } from "react";

import { AlertCircle, Inbox } from "@/components/icons";
import { DataState } from "@/lib/enums";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Loading } from "@/components/ui/loading";

interface ContentStateProps {
  state: DataState;
  section: string;
  message?: string;
  onRetry?: () => void;
  retryLabel?: string;
  className?: string;
  children?: ReactNode;
}

export function ContentState({
  state,
  section,
  message,
  onRetry,
  retryLabel = "Try again",
  className,
}: ContentStateProps) {
  if (state === DataState.Available || state === DataState.Stale) {
    return null;
  }

  return (
    <div
      className={cn(
        "flex min-h-40 items-center justify-center rounded-2xl border border-dashed bg-muted/30 p-8 text-center",
        className
      )}
      role={state === DataState.Error ? "alert" : "status"}
    >
      {state === DataState.Loading ? (
        <Loading text={message ?? `Loading ${section}...`} />
      ) : (
        <div className="flex max-w-md flex-col items-center gap-3">
          {state === DataState.Empty ? (
            <Inbox
              className="size-8 text-muted-foreground"
              aria-hidden="true"
            />
          ) : (
            <AlertCircle
              className="size-8 text-destructive"
              aria-hidden="true"
            />
          )}
          <p className="text-sm text-muted-foreground">
            {message ??
              (state === DataState.Empty
                ? `No ${section} is available yet.`
                : `${section} could not be loaded.`)}
          </p>
          {onRetry && (
            <Button type="button" variant="outline" onClick={onRetry}>
              {retryLabel}
            </Button>
          )}
        </div>
      )}
    </div>
  );
}
