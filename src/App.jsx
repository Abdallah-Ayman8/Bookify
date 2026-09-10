import Sidebar from "./components/Sidebar/Sidebar";
import Home from "./Page/Home/Home";
import Search from "./Page/Search/Search";
import Library from "./Page/Library/Library";

import { Route, Routes, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";

function App() {
  const location = useLocation();
  return (
    <main className="flex items-center w-full font-sans h-dvh">
      <Sidebar />
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Home />} />
          <Route path="/search" element={<Search />} />
          <Route path="/library" element={<Library />} />
        </Routes>
      </AnimatePresence>
    </main>
  );
}

export default App;
