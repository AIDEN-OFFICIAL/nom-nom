const RestaurantCardShimmer = () => {
  return (
    <div className="grid lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2 gap-4 ">
      {Array.from({ length: 12 }).map((_, index) => (
        <div key={index} className="w-65 mb-75 h-6  animate-pulse">
          <div className="h-40 rounded-xl bg-zinc-300" />

          <div className="mt-2 mx-3 space-y-2">
            <div className="h-5 w-3/4 rounded bg-zinc-300" />

            <div className="h-4 w-1/4 rounded bg-zinc-300" />

            <div className="h-4 w-3/4 rounded bg-zinc-300" />

            <div className="h-4 w-2/5 rounded bg-zinc-300" />
          </div>
        </div>
      ))}
    </div>
  );
};

export default RestaurantCardShimmer;
