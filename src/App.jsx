import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Pagination from "./pages/Pagination";
import InfiniteScroll from "./pages/InfiniteScroll";

const App = () => {
  const [isTanstackActive, setIsTanstackActive] = useState(true);

  return (
    <div>
      <Navbar setIsTanstackActive={setIsTanstackActive} />
      {isTanstackActive ? (
        <Pagination />
      ) : (
        <InfiniteScroll />
      )}
    </div>
  );
};

export default App;
