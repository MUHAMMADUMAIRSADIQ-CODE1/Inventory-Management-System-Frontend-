import { LuPackageOpen } from "react-icons/lu";

const EmptyState = ({
  message = "Nothing here yet",
  description = "Items you add will show up in this list.",
  action,
}) => {
  return (
    <div className="flex flex-col items-center justify-center px-6 py-12 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gray-100 text-slate-400">
        <LuPackageOpen className="h-7 w-7" />
      </div>
      <h4 className="mt-4 text-sm font-semibold text-slate-700">{message}</h4>
      <p className="mt-1 max-w-xs text-xs text-slate-400">{description}</p>
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
};

export default EmptyState;
