import Nav from "../components/Nav";
import Search from "../components/Search";
import { useSelector } from "react-redux";
import Tab from "../components/Tab";
import ResultsGrid from "../components/ResultsGrid";

const Home = () => {
  const query = useSelector((state) => state.search.query);
  console.log(query);

  return (
    <>
      <Nav />
      <Search />
      {query !== "" ? (
        <div>
          <Tab /> <ResultsGrid />
        </div>
      ) : (
        ""
      )}
    </>
  );
};

export default Home;
