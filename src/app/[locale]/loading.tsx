import { Loader } from "@/shared/components";

export default function LocaleLoading() {
  return (
    <Loader
      mode="fullscreen"
      size="lg"
      message="Assembling structural modules..."
      className="min-h-[80vh]"
    />
  );
}
