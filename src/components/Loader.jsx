const Loader = ({ size = "md", fullHeight = false }) => {
  const sizeMap = {
    sm: "h-5 w-5 border-2",
    md: "h-8 w-8 border-[3px]",
    lg: "h-12 w-12 border-4",
  };

  return (
    <div
      className={`flex items-center justify-center ${
        fullHeight ? "h-64" : "py-6"
      }`}
    >
      <div
        className={`animate-spin rounded-full border-brand-600 border-t-transparent ${sizeMap[size]}`}
      />
    </div>
  );
};

export const SkeletonRow = () => (
  <tr className="animate-pulse">
    {Array.from({ length: 6 }).map((_, i) => (
      <td key={i} className="px-4 py-4">
        <div className="h-3.5 rounded bg-gray-200" />
      </td>
    ))}
  </tr>
);

export const SkeletonCard = () => (
  <div className="card animate-pulse p-5">
    <div className="h-3.5 w-24 rounded bg-gray-200" />
    <div className="mt-3 h-6 w-16 rounded bg-gray-200" />
  </div>
);

export default Loader;
