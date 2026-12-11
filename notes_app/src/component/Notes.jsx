import React, { useState } from "react";

function Notes() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [task, setTask] = useState([]);

  const fromSubmitHandler = (e) => {
    e.preventDefault();

    const copyTask = [...task];
    copyTask.push({ title, description });
    setTask(copyTask);

    setTitle("");
    setDescription("");
  };

  const deleteButton = (idx) => {
    const copyTask = [...task];
    copyTask.splice(idx, 1);

    setTask(copyTask);
  };

  return (
    <div className="min-h-screen bg-gray-950 px-5 py-12">
      <div className="max-w-5xl mx-auto">
        {/* <!-- Form --> */}
        <div className="max-w-md mx-auto bg-gray-900 p-8 rounded-2xl border border-gray-800 shadow-xl">
          <h1 className="text-3xl font-bold text-white mb-2">My Notes</h1>

          <p className="text-gray-400 mb-6">Create and manage your notes.</p>

          <form
            onSubmit={(e) => {
              fromSubmitHandler(e);
            }}
            className="space-y-5"
          >
            {/* <!-- Input --> */}
            <div>
              <label className="block text-gray-300 mb-2">Title</label>

              <input
                type="text"
                placeholder="Enter note title..."
                className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-xl text-white placeholder-gray-500 outline-none focus:border-blue-500 transition"
                value={title}
                onChange={(e) => {
                  setTitle(e.target.value);
                }}
              />
            </div>

            {/* <!-- Textarea --> */}
            <div>
              <label className="block text-gray-300 mb-2">Description</label>

              <textarea
                rows="4"
                placeholder="Write your description..."
                className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-xl text-white placeholder-gray-500 outline-none resize-none focus:border-blue-500 transition"
                value={description}
                onChange={(e) => {
                  setDescription(e.target.value);
                }}
              ></textarea>
            </div>

            {/* <!-- Add Button --> */}
            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl transition duration-300"
            >
              + Add Note
            </button>
          </form>
        </div>

        {/* <!-- Notes Heading --> */}
        <div className="mt-12 mb-6">
          <h2 className="text-2xl font-bold text-white">Your Notes</h2>
          <p className="text-gray-400 mt-1">All your notes appear here.</p>
        </div>

        {/* <!-- Notes Cards --> */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* <!-- Card 1 --> */}
          {/* <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 hover:border-blue-500 transition duration-300">
  <h3 className="text-xl font-bold text-white mb-3">
    Learn React
  </h3>

  <p className="text-gray-400 text-sm leading-6 mb-5">
    Practice React hooks, components and state management.
  </p>

  <button className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg text-sm font-semibold transition duration-300">
    Delete
  </button>
</div> */}

          {task.map((ele, idx) => {
            return (
              <div
                key={idx}
                className="bg-gray-900 border border-gray-800 rounded-2xl p-6 hover:border-blue-500 transition duration-300"
              >
                <h3 className="text-xl font-bold text-white mb-3">
                  {ele.title}
                </h3>

                <p className="text-gray-400 text-sm leading-6 mb-5">
                  {ele.description}
                </p>

                <button
                  onClick={() => {
                    deleteButton(idx);
                  }}
                  className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg text-sm font-semibold transition duration-300"
                >
                  Delete
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default Notes;
