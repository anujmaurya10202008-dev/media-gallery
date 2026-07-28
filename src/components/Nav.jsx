import { Link } from "react-router-dom";

const Nav = () => {
  return (
    <div className="py-6 px-10 bg-(--c2) flex justify-between items-center">
      <Link to="/">
        {" "}
        <h1 className="text-xl">Media Search</h1>
      </Link>
      <div className="flex gap-5 items-center">
        <Link
          to="/"
          className="text-base font-medium active:scale-95 bg-(--c4) text-(--c1) rounded px-4 py-2"
        >
          Search
        </Link>
        <Link
          to="/collection"
          className="text-base font-medium active:scale-95 bg-(--c4) text-(--c1) rounded px-4 py-2"
        >
          Collection
        </Link>
      </div>
    </div>
  );
};

export default Nav;
