"use client";
import React, { useEffect, useState } from "react";
import { MdDelete } from "react-icons/md";
import toast, { Toaster } from "react-hot-toast";

const ReadTask = ({ setFormData, setEditingTask,formData }) => {
  const [dataArray, setDataArray] = useState([]);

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
        <div className="w-full flex flex-wrap gap-5">
          {dataArray.map((task, i) => (
            <div key={i} className="w-[22%] bg-[#ffff] shadow-lg rounded-lg p-5 relative">
              <h2 className="text-xl font-normal">Title: {task.title}</h2>
              <p className="pt-3 text-xl font-normal">Description: {task.description.slice(0,15)}...</p>
              <div className="flex justify-end mt-5 cursor-pointer">
                <span className="w-[40px] h-[40px] rounded-full bg-[#ffff] shadow-2xl flex justify-center items-center"
                  onClick={() => handleDelete(task)}>
                  <MdDelete className="text-2xl text-red-400 hover:animate-bounce " />
                </span>
                <span className="w-[40px] h-[40px] rounded-full bg-[#ffff] shadow-2xl flex justify-center items-center"
                  onClick={() => handleEdit(task)}>
                  ✏️
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default ReadTask;
