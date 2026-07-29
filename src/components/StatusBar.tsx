const StatusBar = () => {
  return (
    <section className="w-full status-bar gap-6 md:gap-0 flex  items-baseline md:items-center justify-between ">
      <div className="">
        <button className=" text-sm md:text-normal text-nowrap bg-red-400 text-white font-semibold rounded-md ">
          Clear Completed
        </button>
      </div>

      <article className="flex flex-wrap text-nowrap text-sm md:text-medium items-center gap-2 text-gray-200 justify-end-safe ">
        <span className="bg-gray-600 text-white font-semibold rounded-md">
          10
        </span>
        Items:
        <span className="bg-purple-700 text-white font-semibold rounded-md">
          7
        </span>{" "}
        not completed of which
        <span className="flex-wrap bg-red-400 text-white font-semibold rounded-md">
          3
        </span>
        are important
      </article>
    </section>
  );
};

export default StatusBar;
