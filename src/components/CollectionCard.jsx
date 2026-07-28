import { useDispatch } from "react-redux";
import { removeFromCollection } from "../Redux/features/collection";
import toast from "react-hot-toast";

const CollectionCard = ({ item }) => {
  const removeCollection = (item) => {
    dispatch(removeFromCollection(item));
    toast.success("Removed from collection");
  };

  const dispatch = useDispatch();
  return (
    <>
      <div className="group relative h-70 w-full sm:w-[45vw] md:w-[30vw] lg:w-[20vw] bg-white rounded-xl overflow-hidden border border-gray-200 shadow-md hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 ease-out">
        <a
          href={item.url}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute inset-0 z-0"
        >
          {item.type === "photos" && (
            <img
              src={item.src}
              alt={item.title}
              className="w-full h-full object-cover rounded-xl transition-transform duration-500 ease-out group-hover:scale-110"
            />
          )}

          {item.type === "video" && (
            <video
              autoPlay
              loop
              muted
              className="w-full h-full object-cover rounded-xl transition-transform duration-500 ease-out group-hover:scale-110"
            >
              <source src={item.src} type="video/mp4" />
            </video>
          )}

          {item.type === "gif" && (
            <img
              src={item.src}
              alt={item.title}
              className="w-full h-full object-cover rounded-xl transition-transform duration-500 ease-out group-hover:scale-110"
            />
          )}
        </a>

        <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-2/3 bg-linear-to-t from-black/80 via-black/40 to-transparent" />

        <div className="p-3 items-end absolute z-10 w-full justify-between gap-3 bottom-0 flex">
          <h1 className="text-white text-base font-semibold capitalize line-clamp-2 leading-snug drop-shadow-md">
            {item.title}
          </h1>
          <button
            onClick={() => removeCollection(item)}

            className="relative z-20 shrink-0 px-4 py-1.5 text-sm font-medium text-white active:scale-95 hover:bg-red-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black/50 transition-all duration-200 cursor-pointer bg-red-600 rounded-md shadow-sm"
          >
            Remove
          </button>
        </div>
      </div>
    </>
  );
};

export default CollectionCard;
