import { Progress } from "@/components/ui/progress";

export default function Loading() {
  return (
    <div className="fixed inset-x-0 top-14 z-40 px-0">
      <Progress className="h-1 rounded-none" value={40} />
    </div>
  );
}
