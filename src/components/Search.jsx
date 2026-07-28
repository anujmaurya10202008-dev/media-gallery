import { useState } from "react";
import { useDispatch } from "react-redux";
import { setQuery } from "../Redux/features/search";
const Search = () => {
  const dispatch = useDispatch();
  const [text, setText] = useState("");
  const formHandling = (e) => {
    e.preventDefault();
    dispatch(setQuery(text));
    setText("");
  };
  return (
    <div>
      <form
        onSubmit={(e) => formHandling(e)}
        className="py-6 px-10 bg-(--c1) flex justify-between items-center"
      >
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="px-4 py-2 border-2 w-[80%] outline-none rounded"
          type="text"
          placeholder="Enter name..."
        />
        <button
          type="submit"
          className="cursor-pointer px-4 py-2 border-2 outline-none rounded"
        >
          Search
        </button>
      </form>
    </div>
  );
};

export default Search;
