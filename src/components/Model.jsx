import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Model = ({ todos, setTodos }) => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        task: "",
        date: "",
        description: ""
    })
    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })

    }
    const handleSubmit = (e) => {
        e.preventDefault();
        // console.log(formData);
        setTodos((prev) => [...prev, formData])
        navigate("/")

    }
    useEffect(() => {
        localStorage.setItem("todos", JSON.stringify(todos))  // set every todo to local storage to save there with string with the help json.stringify() , because local storage accepts only string , the todos will update every new todo add
    }, [todos])
    return (
        <div>
            <form action="" className='w-[300px] md:w-[500px] h-[500px] bg-blue-300 rounded-2xl mx-auto mt-20 p-5' onSubmit={(e) => handleSubmit(e)}>
                <div className='m-3'>
                    <label htmlFor="task" className='text-xl font-bold m-2  '>Task:</label>
                    <input type="text" name='task' value={formData.task} placeholder='open the model' className='bg-gray-300 p-5  w-full mt-2  rounded-lg focus:outline-none cursor-pointer' onChange={handleChange} />
                </div>
                <div className='m-3'>
                    <label htmlFor="date" className='text-xl font-bold m-2 '>Date:</label> <br />
                    <input type="date" name='date' value={formData.date} className='mt-2 p-5 focus:outline-none bg-gray-300 w-full rounded-lg' onChange={handleChange} />

                </div>
                <div className='m-3'>
                    <label htmlFor="description" className='text-xl font-bold m-2'>Description:</label> <br />
                    <textarea name="description" value={formData.description} className='mt-2 p-5 focus:outline-none bg-gray-300 w-full rounded-lg ' onChange={handleChange}></textarea>
                </div>
                <div className='w-full mx-auto text-center'>
                    <button className='txt-lg font-bold bg-gray-300 hover:text-gray-500 px-3 py-1 rounded-lg'>Submit</button>
                </div>
            </form>
        </div>
    );
};

export default Model;