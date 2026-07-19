import { memo } from "react";
import { Loader } from "@/shared/components";

function AdminLoadingComponent() {
  return (
    <Loader
      mode="fullscreen"
      size="lg"
      message="Loading admin workspace..."

      className="min-h-[calc(100vh-140px)] w-full bg-transparent antialiased"
    />
  );
}

const AdminLoading = memo(AdminLoadingComponent);

export default AdminLoading;
