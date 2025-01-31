"use client";
import React, { useEffect, useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import Pagination from "./pagination";

const ReadTask = ({ setFormData, setEditingTask, formData }) => {
  const [dataArray, setDataArray] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const tasksPerPage = 4;
  const indexOfLastTask = currentPage * tasksPerPage;
  const indexOfFirstTask = indexOfLastTask - tasksPerPage;
  const currentTasks =
    dataArray.length > 4 ? dataArray.slice(indexOfFirstTask, indexOfLastTask) : dataArray;
  const totalPages = dataArray.length > 4 ? Math.ceil(dataArray.length / tasksPerPage) : 1;

  const getData = async () => {
    try {
      const response = await fetch("http://localhost:4040/api/v1/getAllTasks");
      const data = await response.json();
      setDataArray(data.tasks);
    } catch (error) {
      console.error("Error fetching data", error);
      setDataArray([]);
    }
  };

  const handleDelete = async (task) => {
    try {
      const response = await fetch(`http://localhost:4040/api/v1/deleteTask/${task._id}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (response.ok) {
        setDataArray((prevData) => prevData.filter((item) => item._id !== task._id));
        toast.success("Task deleted successfully!");
      } else {
        console.error("Failed to delete task");
      }
    } catch (error) {
      console.error("Error deleting task:", error);
    }
  };

  const handleEdit = (task) => {
    setFormData({ title: task.title, description: task.description });
    setEditingTask(task);
  };

  useEffect(() => {
    getData();
  }, [formData]);

  return (
    <>
      <Toaster />
      <div className="container mx-auto mt-5 pb-5">
        <h2 className="text-2xl font-medium">Task List</h2>
        <div className="w-full flex flex-wrap gap-3">
          {currentTasks.map((task, i) => (
            <div key={i} className="w-[24%] bg-[#212f3c] shadow-lg rounded-lg p-5 relative">
              <h2 className="text-lg font-normal text-[#ffff]">Title: {task.title}</h2>
              <p className="pt-3 text-lg font-normal text-[#ffff]">
                Description: {task.description.slice(0, 15)}...
              </p>
              <div className="flex gap-2 justify-end mt-5 cursor-pointer">
                <button
                  className="px-5 py-1.5 bg-[hsl(160,80%,48%)] rounded-sm"
                  onClick={() => handleEdit(task)}
                >
                  Edit
                </button>
                <button
                  className="px-5 py-1.5 bg-[#e74c3c] rounded-sm"
                  onClick={() => handleDelete(task)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
        {dataArray.length > 4 && totalPages > 1 && (
          <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} />
        )}
      </div>
    </>
  );
};

export default ReadTask;
