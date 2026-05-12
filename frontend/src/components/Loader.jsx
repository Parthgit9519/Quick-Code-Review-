const Loader = ({ message = "Loading..." }) => {
   return (
      <div className="flex flex-col items-center justify-center h-full">
         <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
         <p className="mt-3 text-sm text-gray-600 dark:text-gray-400">{message}</p>
      </div>
   );
};

export default Loader;
