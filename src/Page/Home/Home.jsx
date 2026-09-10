import { motion } from "framer-motion";

function Home() {
  return (
    <motion.div
      className="w-full"
      initial={{ opacity: 0, filter: "blur(5px)" }}
      animate={{ opacity: 1, filter: "blur(0px)" }}
      exit={{ opacity: 0, filter: "blur(5px)" }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
    >
      <section className="flex w-full flex-col bg-[#dbd5bd] h-dvh justify-center items-center">
        <div className="flex flex-col items-center justify-center w-full gap-5">
          <div>
            <h1 className="text-4xl font-bold text-[#454545]">Home</h1>
          </div>
          <div className="flex flex-col items-start justify-start w-3/4 gap-2 text-[#454545] font-semibold">
            <p>ideas for home screen:</p>
            <p>
              1-recommended section == will be a random list of books based on
              book categroy, will store some of discoverd books category and
              later use it to show recommended.
            </p>
            <p>
              2-recent activity section == will appear after several search
              attempts, will store some of searched books and later display
              them.
            </p>
          </div>
        </div>
      </section>
    </motion.div>
  );
}

export default Home;
