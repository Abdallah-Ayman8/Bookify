import DataContext from "@/Context/UseDataProvide";
import { Bookmark, Home, Search } from "lucide-react";
import { useContext } from "react";
import { Link, useLocation } from "react-router-dom";

function Sidebar() {
  const { setQuery, query, saved } = useContext(DataContext);
  const { pathname } = useLocation();

  return (
    <aside className="flex w-1/3 flex-col items-center justify-start h-full p-4 bg-[#1a3532]">
      <div className="mt-24 mb-35">
        <h1 className="text-3xl font-bold tracking-tighter text-[#cac4ac] underline">
          <Link to={"/"} href="#" className="p-5 rounded-md">
            Bookify.
          </Link>
        </h1>
      </div>
      <div className="flex flex-col items-center gap-3 ml-4">
        <Link
          to={"/"}
          href="#"
          className="flex items-center justify-start w-full gap-5 px-2 rounded-md"
        >
          <span>
            <Home className="text-[#cac4ac]" />
          </span>
          <p className="text-[#cac4ac]">Home</p>
        </Link>
        <Link
          to={"/search"}
          href="#search"
          className="flex items-center justify-start w-full gap-5 px-2 rounded-md"
        >
          <span>
            <Search className="text-[#cac4ac]" />
          </span>
          <p className="text-[#cac4ac]">Search</p>
        </Link>
        <Link
          to={"/library"}
          href="#library"
          className="flex items-center justify-start w-full gap-5 px-2 rounded-md"
        >
          <span>
            <Bookmark className="text-[#cac4ac]" />
          </span>
          <p className="text-[#cac4ac]">Library</p>
        </Link>
      </div>
      <div className="mt-48">
        {pathname !== "/search" ? (
          <h1 className="text-2xl font-bold text-[#cac4ac]">
            "You Have {saved.length} Books 📚"
          </h1>
        ) : (
          <input
            name="search query"
            placeholder="Search For A Book"
            className="p-2 border-5 focus:outline-2 focus:outline-[#cac4ac]
            duration-300 border-[#1a3532] rounded-full w-7/8
            placeholder:text-[#454545] bg-[#cac4ac]"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        )}
      </div>
    </aside>
  );
}

export default Sidebar;
