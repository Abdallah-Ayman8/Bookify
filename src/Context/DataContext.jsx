import { useContext } from "react";
import dataContext from "./UseDataProvide";

function UseDataContext() {
  const context = useContext(dataContext);

  if (!context) {
    throw new Error("useDataContext must be used inside DataProvider");
  }

  return context;
}

export default UseDataContext;
