import { useDispatch, useSelector } from "react-redux";
import Nav from "../components/Nav.jsx";
import CollectionCard from "../components/CollectionCard.jsx";
import { clearCollection } from "../Redux/features/collection.js";
import toast from "react-hot-toast";

const Collection = () => {
  const { item } = useSelector((store) => store.collection);
  const dispatch = useDispatch();
  const clearAll = () => {
    dispatch(clearCollection());
    toast.error("Collection cleared");
  };

  return (
    <>
      <Nav />
      {item.length > 0 ? (
        <div className="bg-gray-950 flex justify-between items-center py-5 px-10">
          <h2 className="text-lg">Your Collection</h2>
          <button
            onClick={() => clearAll()}
            className="text-base font-medium active:scale-95 bg-red-500  rounded px-4 py-2 cursor-pointer"
          >
            Clear All
          </button>
        </div>
      ) : (
        <div className="nothing w-full flex justify-center items-center p-5 ">
          <h1 className="text-2xl">Collection is Empty</h1>
        </div>
      )}

      <div className="flex flex-wrap overflow-auto gap-4 p-10 justify-center">
        {item.map((items) => (
          <CollectionCard key={items.id} item={items} />
        ))}
      </div>
    </>
  );
};

export default Collection;
