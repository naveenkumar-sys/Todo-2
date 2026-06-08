import React from 'react';
import { useNavigate } from 'react-router-dom';

const Home = ({ todos, setTodos }) => {
    const navigate = useNavigate();
    const handleDelete = (id) => {
        const filteredProducts = todos.filter((ele, index) => index !== id)
        setTodos(filteredProducts)
    }
    return (
        <div>
            <div action="" className='w-[500px] bg-blue-300 rounded-2xl mx-auto mt-20 p-5'>
                <div>
                    <input type="text" placeholder='open the model' className='bg-gray-300 p-5  w-full   rounded-lg focus:outline-none cursor-pointer shadow-xl' onClick={() => navigate("/model")} />
                </div>
                <div>
                    <h1 className='text-lg font-bold bg-gray-500  m-10 text-center rounded-md px-1 py-3'>Task List</h1>
                    {
                        todos && todos.map((ele, index) => {
                            return (
                                <div key={index} className='bg-white flex flex-col gap-5 m-3 rounded-lg p-3 shadow-xl'>
                                    <h1 className=' font-bold '>Task:{ele.task}</h1>
                                    <p className=' font-bold '>Date:{ele.date}</p>
                                    <p className=' font-bold  whitespace-normal break-words '>comments:{ele.description}</p>
                                    <div className='flex text-2xl gap-5'>
                                        <button className='cursor-pointer bg-blue-500 px-3 py-1 rounded-md'>📝Edit</button>
                                        <button className='cursor-pointer bg-red-500 px-3 py-1 rounded-md' onClick={() => handleDelete(index)}>🗑️Delete</button>
                                    </div>
                                </div>
                            )
                        })
                    }
                </div>
            </div>
        </div>
    );
};

export default Home;