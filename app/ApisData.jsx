export const createData = async (taskData) => {
    try {
      const response = await fetch("http://localhost:4040/api/v1/createTask", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(taskData),
      });
  
      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }
  
      const data = await response.json(); 
      return data
    } catch (error) {
      console.log("Error creating task:", error.message);
    }
  };


  export const updateData = async (id, updatedTask) => {
    try {
      const response = await fetch(`http://localhost:4040/api/v1/updateTask/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedTask),
      });
  
      return response.json();
    } catch (error) {
      console.error("Error updating task:", error);
    }
  };
  

  

  