import { useDispatch, useSelector } from "react-redux";
import { setActiveTabs } from "../Redux/features/search";

const Tab = () => {
  const dispatch = useDispatch();
  const activeTabs = useSelector((state) => state.search.activeTab);

  const tab = ["photos", "videos", "gif"];
  return (
    <div className="p-10 flex gap-5">
      {tab.map((elem, idx) => {
        return (
          <button
            onClick={() => dispatch(setActiveTabs(elem))}
            className={`${activeTabs == elem ? "bg-blue-600" : "bg-gray-500"} cursor-pointer px-4 py-2 transition rounded active:scale-95`}
            key={idx}
          >
            {elem}{" "}
          </button>
        );
      })}
    </div>
  );
};

export default Tab;
