import DataContext from "@/Context/UseDataProvide";
import { useContext } from "react";

import { motion } from "motion/react";

function Library() {
  const { saved } = useContext(DataContext);
  return (
    <motion.div
      className="w-full"
      initial={{ opacity: 0, filter: "blur(5px)" }}
      animate={{ opacity: 1, filter: "blur(0px)" }}
      exit={{ opacity: 0, filter: "blur(5px)" }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
    >
      <section className="flex flex-3 flex-col bg-[#dbd5bd] h-dvh justify-center items-center">
        <div className="flex flex-wrap items-center justify-center w-full gap-5">
          {saved.map((item) => (
            <div key={item.id} className="bg-[#cac4ac] w-30 rounded-md">
              <img
                src={item.image}
                alt={item.title}
                className="border-b rounded-t-md"
              />
              <p className="flex flex-wrap p-2">{item.title}</p>
            </div>
          ))}
        </div>
        <button className="px-3 py-1 duration-75 rounded-md cursor-pointer ring mt-15 active:scale-90 hover:scale-110">
          Clear
        </button>
      </section>
    </motion.div>
  );
}

export default Library;
