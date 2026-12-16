import React, { useEffect, useState } from "react";
import axios from "axios";
// import Card from "./Card.jsx"

function App() {
  const [userData, setUserData] = useState([]);
  const [index, setIndex] = useState(1);

  const getData = async () => {
    try {
      const respose = await axios.get(
        `https://picsum.photos/v2/list?page=${index}&limit=12`,
      );
      setUserData(respose.data);
    } catch (error) {
      console.log(error.message);
    }
  };

  useEffect(() => {
    getData();
  }, [index]);

  let printUserData = "Data not Available";

  if (userData.length > 0) {
    printUserData = userData.map((ele, idx) => {
      return (
        <div
          key={idx}
          className="w-full sm:w-[47%] md:w-[30%] lg:w-[22%] xl:w-[15%] bg-gray-900 rounded-xl overflow-hidden border border-gray-800 hover:border-blue-500 transition"
        >
          <a href={ele.url} target="_blank">
            <img
              src={ele.download_url}
              alt="user"
              className="w-full h-64 object-cover"
            />
          </a>

          <div className="p-4">
            <h2 className="text-white text-lg font-semibold text-center">
              {ele.author}
            </h2>
          </div>
        </div>
      );
    });
  }

  return (
    <>
      <div className="bg-black  h-full text-white">
        <div className="min-h-screen bg-gray-950 p-4 sm:p-6">
          <div className="flex flex-wrap gap-5 justify-center">
            {printUserData}
          </div>
        </div>

        <div className="flex justify-center items-center  p-4 gap-4">
          <button
            onClick={() => {
              if (index > 1) {
                setIndex(index - 1);
                console.log("Previous button clicked");
              }
            }}
            className="bg-amber-400 cursor-pointer active:scale-95 text-black rounded px-4 py-2 font-semibold"
          >
            Prev
          </button>

          <h1>Page {index}</h1>

          <button
            onClick={() => {
              setIndex(index + 1);
              console.log("Next button clicked");
            }}
            className="bg-amber-400 cursor-pointer active:scale-95 text-black rounded px-4 py-2 font-semibold"
          >
            Next
          </button>
        </div>
      </div>
    </>
  );
}

export default App;
