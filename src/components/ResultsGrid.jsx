import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchUnsplash, fetchPexel, fetchGif } from "../api/mediaApi";
import { setResults, setLoading, setError } from "../Redux/features/search";
import ResultCard from "./ResultCard";

const ResultsGrid = () => {
  const [page, setPage] = useState(1);
  const dispatch = useDispatch();
  const { query, activeTab, loading, error, results } = useSelector(
    (store) => store.search,
  );

  const getData = async (pageNumber) => {
    let data = [];

    if (activeTab === "photos") {
      const response = await fetchUnsplash(query, pageNumber);

      data = response.results.map((item) => ({
        id: item.id,
        title: item.alt_description,
        type: "photos",
        thumbnail: item.urls.thumb,
        src: item.urls.full,
        url: item.urls.regular,
      }));
    }

    if (activeTab === "videos") {
      const response = await fetchPexel(query, pageNumber);

      data = response.videos.map((item) => ({
        id: item.id,
        title: item.user.name || "videos",
        type: "video",
        thumbnail: item.image,
        src: item.video_files[0].link,
        url: item.url,
      }));
    }

    if (activeTab === "gif") {
      const response = await fetchGif(query, (pageNumber - 1) * 20);

      data = response.data.map((item) => ({
        id: item.id,
        title: item.title,
        type: "gif",
        thumbnail: item.images.fixed_width.url,
        src: item.images.original.url,
        url: item.url,
      }));
    }

    return data;
  };
  useEffect(() => {
    if (!query) return;

    const loadFirstPage = async () => {
      try {
        dispatch(setLoading(true));

        const data = await getData(1);

        dispatch(setResults(data));
        setPage(1);
      } catch (error) {
        dispatch(setError(error.message));
      } finally {
        dispatch(setLoading(false));
      }
    };

    loadFirstPage();
  }, [query, activeTab, dispatch,]);

  const handleLoadMore = async () => {
    try {
      const nextPage = page + 1;

      const newData = await getData(nextPage);

      dispatch(setResults([...results, ...newData]));

      setPage(nextPage);
    } catch (error) {
      dispatch(setError(error.message));
    }
  };

  if (loading)
    return (
      <h1 className="absolute top-1/2 left-1/2  text-white -translate-x-1/2 -translate-y-1/2 text-5xl">
        Loading...
      </h1>
    );
  if (error)
    return (
      <h1 className="absolute top-1/2 left-1/2  text-white -translate-x-1/2 -translate-y-1/2 text-xl">
        {error}
      </h1>
    );

  return (
    <>
      <div className="flex flex-wrap overflow-auto gap-4 p-10 justify-center">
        {results.map((item) => (
          <ResultCard key={item.id} item={item} />
        ))}
      </div>

      <div className="flex justify-center pb-10">
        <button
          onClick={handleLoadMore}
          className="bg-blue-600 text-white px-5 py-2 rounded cursor-pointer"
        >
          Load More
        </button>
      </div>
    </>
  );
};

export default ResultsGrid;
