import { useInfiniteQuery } from "@tanstack/react-query";
import { getAllProductsInfinite } from "../api/infiniteScrollApi";
import ProductCard from "../components/ProductCard";

const Infinite = () => {
  let limit = 40;

  let { data, isPending, fetchNextPage, hasNextPage, isFetchingNextPage } =
    useInfiniteQuery({
      queryKey: ["products"],
      queryFn: ({ pageParam }) => getAllProductsInfinite(limit, pageParam),
      initialPageParam: 0,
      getNextPageParam: (lastPage, allPage) => {
        let loadedData = allPage.length * limit;
        if (loadedData < lastPage.total) return loadedData;
        return undefined;
      },
    });

  if (isPending) return "loading...";

  let allProducts = data?.pages?.flatMap((val) => val.products) ?? [];

  return (
    <div className="flex p-3 flex-col gap-6 items-center">
      <div className="grid w-full p-4 grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {allProducts.map((val) => (
          <ProductCard key={val.id} product={val} />
        ))}
      </div>         
      {hasNextPage && (
        <button className="border px-10 py-4 rounded-full hover:bg-blue-600 transition hover:text-white" onClick={() => fetchNextPage()}>
          {isFetchingNextPage ? "Loading.." : "Load more"}
        </button>
      )}
    </div>
  );
};

export default Infinite;
