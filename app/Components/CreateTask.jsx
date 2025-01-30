"use client";
import React, { useState } from "react";
import { createData, updateData } from "../ApisData"; 
import ReadTask from "./ReadTask";
import toast, { Toaster } from "react-hot-toast";

const CreateTask = () => {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
  });
  const [editingTask, setEditingTask] = useState(null); 

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editingTask) {
      await updateData(editingTask._id, formData);
      toast.success("Task updated successfully!");
      setEditingTask(null);
    } else {
      await createData({ ...formData, isComplete: false });
      toast.success("Successfully added task!");
    }
    setFormData({ title: "", description: "" });
  };

  return (
    <>
      <Toaster />
      <div className="container mx-auto flex justify-center my-5">
        <div className="w-[30%]">
          <h1 className="text-center py-3 text-2xl font-semibold">CRUD Application</h1>
          <form onSubmit={handleSubmit}>
            <label className="text-[16px] font-medium">Title</label>
            <div>
              <input
                type="text"
                placeholder="Enter title"
                name="title"
                value={formData.title}
                onChange={handleChange}
                className="w-full border-[1px] border-[#000] outline-none rounded-xl py-1.5 my-1.5 pl-4"
              />
            </div>
            <label className="text-[16px] font-medium">Description</label>
            <div>
              <input
                type="text"
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Enter description"
                className="w-full border-[1px] border-[#000] outline-none rounded-xl py-1.5 mt-1.5 pl-4"
              />
            </div>
            <button
              className="mt-3 px-5 py-1.5 bg-purple-950 text-[#ffff] rounded-lg"
              type="submit"
            >
              {editingTask ? "Update Task" : "Add Task"}
            </button>
          </form>
        </div>
      </div>
      <ReadTask setFormData={setFormData} setEditingTask={setEditingTask} formData={formData} />
    </>
  );
};

export default CreateTask;
