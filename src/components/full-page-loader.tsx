import { Loader2 } from "lucide-react";

type FullPageLoaderType = {
  isLoading: boolean;
};

export function FullPageLoader({ isLoading }: FullPageLoaderType) {
  if (!isLoading) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-background/80 backdrop-blur-sm"
      aria-busy="true"
      aria-live="polite"
    >
      <Loader2 className="text-primary size-10 animate-spin" />
    </div>
  );
}
