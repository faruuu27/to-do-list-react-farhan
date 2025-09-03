import React, { useState } from "react";

function ToDoList() {
    const [tasks, setTasks] = useState(["Eat Breakfast", "Hit the Gym"]);
    const [newTask, setNewTask] = useState();

    function handleInputChange(event) {
        setNewTask(event.target.value);

    }

    function addTask() {

        if (newTask.trim() !== "") {
            setTasks(f => [...f, newTask]);
            setNewTask("");

        }



    }
    function deleteTask(index) {
        const updatedTask = tasks.filter((_, i) => i != index);
        setTasks(updatedTask);

    }
    function moveTaskUp(index) {

        if (index > 0) {
            const updatedTask = [...tasks];
            [updatedTask[index], updatedTask[index - 1]] = [updatedTask[index - 1], updatedTask[index]];
            setTasks(updatedTask);
        }


    }
    function moveTaskDown(index) {
        if (index < tasks.length - 1) {
            const updatedTask = [...tasks];
            [updatedTask[index], updatedTask[index + 1]] = [updatedTask[index + 1], updatedTask[index]];
            setTasks(updatedTask);

        }

    }



    return (

        <div className=" min-h-screen p-20 w-full max-h-full bg-gradient-to-br from-background to-moveupdown justify-center">
            <h2 className=" mb-4 py-3 px-6 text-6xl font-bold tracking-widest text-delete  font-limelight text-center uppercase " >To-Do-List</h2>

            <div>
                <input className="m-3 px-6 py-3 bg-boxbg rounded-2xl border border-moveupdown  text-2xl" type="text" placeholder="enter new task" value={newTask} onChange={handleInputChange} />


                <button onClick={addTask} className="px-6 py-3 bg-green-400 text-moveupdown border border-moveupdown rounded-2xl text-2xl ">Add</button>
            </div>
            <ol >
                {tasks.map((task, index) =>
                    <li className="mb-2 px-2 py-1 w-2xl bg-boxbg border rounded-2xl text-3xl font-semibold hover:translate-x-2  flex justify-between" key={index}>
                        <div>
                            <span className="m-2 py-3 px-10  mr-7 b text-delete truncate align-middle">{task}</span>
                        </div>

                        <div>
                            <button className=" justify-items-end m-1 py-2 px-4 bg-delete text-background rounded-2xl hover:bg-red-600 transition-colors duration-500 ease-in-out " onClick={() => deleteTask(index)} >Delete</button>
                            <button className="m-1 p-2 bg-moveupdown rounded-full border border-background hover:translate-y-1 animate-bounce " onClick={() => moveTaskUp(index)} >👆🏽</button>
                            <button className=" justify-items-end p-2 bg-moveupdown rounded-2xl border border-background hover:translate-y-1 animate-bounce " onClick={() => moveTaskDown(index)} >👇🏽</button>

                        </div>

                    </li>)}
            </ol>
            <div className="p-20 bg-green-200 text-green-800 grid grid-cols-3 gap-2">
                <div className="bg-green-100 rounded p-5">card 1</div>
                <div className="bg-green-100 rounded p-5">card 2</div>
                <div className="bg-green-100 rounded p-5">card 3</div>
                <div className="bg-green-100 rounded p-5">card 4</div>
                <div className="bg-green-100 rounded p-5">card 5</div>
                <div className="bg-green-100 rounded p-5">card 6</div>
            </div>
            <div className="p-20 bg-teal-200 text-green-800"></div>
            <div className="p-20 bg-orange-200 text-green-800"></div>        </div>
    );

}
export default ToDoList;