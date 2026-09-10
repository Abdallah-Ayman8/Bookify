import DataContext from "@/Context/UseDataProvide";
import { ArrowLeft, X } from "lucide-react";
import { useContext } from "react";

import { motion } from "motion/react";

function Search() {
  const {
    result,
    saved,
    setSaved,
    openModal,
    setOpenModal,
    setSelectedItem,
    isLaoding,
    query,
  } = useContext(DataContext);
  function handleSave(id, title, image) {
    setSaved([...saved, { id: id, title: title, image: image }]);
  }
  function handleOpen(item) {
    setOpenModal((prev) => !prev);
    setSelectedItem(item);
  }

  return (
    <motion.div
      className="w-full"
      initial={{ opacity: 0, filter: "blur(5px)" }}
      animate={{ opacity: 1, filter: "blur(0px)" }}
      exit={{ opacity: 0, filter: "blur(5px)" }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
    >
      <section className="relative flex w-full flex-col bg-[#dbd5bd] h-dvh justify-start items-start">
        <div
          className="flex flex-wrap w-full gap-3 my-2 
         overflow-auto rounded-md"
        >
          {!result?.length > 0 &&
            !isLaoding &&
            result?.books?.map((item) => (
              <div key={item.id} className="flex flex-wrap w-full gap-5 p-4">
                <div className="bg-[#cac4ac] w-full gap-5 p-4 rounded-xl flex justify-between items-start">
                  <div className="flex gap-5">
                    <img
                      src={item?.volumeInfo?.imageLinks?.thumbnail}
                      alt={item?.volumeInfo?.title}
                      className="cursor-pointer"
                      onClick={() => handleOpen(item)}
                    />
                    <div className="flex flex-col gap-4 justify-between items-center">
                      <p className="self-start">
                        {item.volumeInfo.authors
                          ? item?.volumeInfo?.authors?.at(0)
                          : "There's no authors name"}
                      </p>
                      <p
                        className={`h-35 ${item?.volumeInfo?.description && "overflow-auto"}`}
                      >
                        {item?.volumeInfo?.description
                          ? item.volumeInfo.description
                          : "there's no description"}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-col items-center justify-center gap-4">
                    <button
                      className="px-2 cursor-pointer rounded-full bg-[#1a3532] text-[#cac4ac]"
                      onClick={() =>
                        handleSave(
                          item.id,
                          item.volumeInfo.title,
                          item.volumeInfo.imageLinks.thumbnail,
                        )
                      }
                    >
                      Save
                    </button>
                  </div>
                </div>
              </div>
            ))}
          {result?.length === 0 && (
            <div className="flex items-center justify-center w-full h-dvh">
              <p
                className="text-4xl
                font-bold text-[#454545]"
              >
                Search for books 📖📔
              </p>
            </div>
          )}
          {query === "" && (
            <div className="flex items-center justify-center w-full h-dvh">
              <p
                className="text-4xl
                font-bold text-[#454545]"
              >
                Search for books 📖📔
              </p>
            </div>
          )}
          {openModal && <Modal />}
          {openModal && (
            <div
              className="fixed inset-0 z-40 bg-black/40"
              onClick={() => setOpenModal((prev) => !prev)}
            ></div>
          )}
        </div>
      </section>
    </motion.div>
  );
}
function Modal() {
  const { openModal, selectedItem, setOpenModal } = useContext(DataContext);
  function handleCloseModal() {
    setOpenModal((prev) => !prev);
  }
  return (
    <div
      className={`w-2/3 h-1/2 left-1/2 top-1/2
     -translate-x-1/2 -translate-y-1/2 p-4 rounded-md opacity-90 bg-[#1a3532] z-9999
      ${openModal ? "absolute" : "hidden"}`}
    >
      {selectedItem && (
        <div className="flex flex-col items-center justify-between w-full">
          <div className="flex items-center justify-between w-full">
            <button
              type="button"
              className="cursor-pointer bg-amber-800 rounded-full p-2"
              onClick={() => handleCloseModal()}
            >
              <ArrowLeft />
            </button>
          </div>
          <div className="flex items-center justify-start w-full gap-5 mt-5">
            <img
              src={selectedItem?.volumeInfo?.imageLinks?.thumbnail}
              alt={selectedItem?.volumeInfo?.title}
            />
            <div className="flex flex-col items-center justify-center gap-5">
              <h2 className="self-end px-2 bg-amber-800 font-semibold rounded-xl">
                {selectedItem?.volumeInfo?.title}
              </h2>
              <p
                className={`text-[#dbd5bd] h-35
                ${selectedItem?.volumeInfo?.description && "overflow-y-scroll"}`}
              >
                {selectedItem.volumeInfo.description
                  ? selectedItem?.volumeInfo?.description
                  : "There's no description"}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Search;
