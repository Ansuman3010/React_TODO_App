import React from 'react'
import { useState, useEffect } from 'react'
import Navbar from './components/Navbar.jsx'
import { FaEdit } from "react-icons/fa";
import { AiFillDelete } from "react-icons/ai";
import { v4 as uuidv4 } from 'uuid';
import { SiGoogletasks } from "react-icons/si";

function App() {

  const [todo, setTodo] = useState("")
  const [todos, setTodos] = useState([])
  const [showFinished, setshowFinished] = useState(true)

  useEffect(() => {
    let todoString = localStorage.getItem("todos")
    if (todoString) {
      let todos = JSON.parse(localStorage.getItem("todos"))
      setTodos(todos)
    }
  }, [])


  const handleChange = (e) => {
    setTodo(e.target.value)

  }

  const handleAdd = () => {
    setTodos([...todos, { id: uuidv4(), todo, isCompleted: false }])
    setTodo("")
    saveToLS()
  }

  const handleCheckbox = (e) => {
    let id = e.target.name;
    let index = todos.findIndex(item => {
      return item.id === id;
    })
    let newTodos = [...todos];
    newTodos[index].isCompleted = !newTodos[index].isCompleted;
    setTodos(newTodos)
    saveToLS()
  }

  const handleDelete = (e, id) => {
    let newTodos = todos.filter(item => {
      return item.id !== id
    });
    setTodos(newTodos)
    saveToLS()
  }

  const handleEdit = (e, id) => {
    let t = todos.filter(i => i.id === id)
    setTodo(t[0].todo)
    let newTodos = todos.filter(item => {
      return item.id !== id
    });
    setTodos(newTodos)
    saveToLS()
  }

  const toggleFinished = (e) => {
    setshowFinished(!showFinished)
  }
  const saveToLS = (params) => {
    localStorage.setItem("todos", JSON.stringify(todos))
  }
  const handleReset = () => {

    let ok = confirm("Are you sure you want to reset the list?");
    if (ok) {
      setTodos([])
      saveToLS()
    }
    else saveToLS()
  }

  return (
    <>
      <Navbar />
      <div className='flex justify-center'>
        <div className="todomenu  h-full w-4/5 md:w-1/2 lg:w-1/3 bg-gray-50  mt-6 shadow-2xl rounded-3xl ">

          <div className='flex-col my-5'><div className="  font-extrabold write text-2xl text-center md:text-3xl">
            i-Task
          </div>
            <div className=" write font-extrabold  text-2xl text-center md:text-3xl">Todo-App📝</div>
          </div>
          <div className='flex justify-center'><div className='font-medium bg-linear-to-r from-blue-500 to-blue-400 bg-clip-text text-transparent write  mb-3'>All of your task in one place...</div></div>
          <div className='md:flex md:justify-center gap-4 '>
            <div className='flex justify-center'><input onChange={handleChange} value={todo} type='text' placeholder=' Enter task' className=' task write shadow-2xl rounded-3xl mx-3 ' /></div>
            <div className='flex justify-center'><button onClick={handleAdd} disabled={todo.length <= 3} type="submit" className=' button shadow-2xl bg-blue-400 w-15 hover:bg-blue-500 transition-all border-b-black cursor-pointer hover:text-white rounded-3xl mt-3 md:mt-0 '>Save</button></div>

          </div>


          <div className='h-[px] bg-black opacity-15 w-[90%] mx-auto my-2'></div>
          <div className='flex justify-center'>
            <h2 className='text-1xl font-bold md:text-2xl'>Your To-dos</h2>
          </div>

          <div><input className='size-2.5 md:size-3  md:ml-6 ml-3' id='show' onChange={toggleFinished} type="checkbox" checked={showFinished} />
            <label className='text-xs md:text-[0.9rem]' htmlFor="show">Show Finished</label>
          </div>
          <div className="todos ">
            {todos.length === 0 && <div className='m-5'>No Todos to display</div>}
            {todos.map(item => {

              return (showFinished || !item.isCompleted) && <div key={item.id} className={"todo flex my-3 bg-gray-200 justify-between rounded-md items-center md:mx-6 h-10 mx-3 "}>
                <div className='flex item-center gap-2 mr-2'>
                  <div><input name={item.id} onChange={handleCheckbox} type="checkbox" checked={item.isCompleted} id="" className='ml-3 size-2.5 md:size-3 ' /></div>
                  <div className={item.isCompleted ? "line-through" : ""} >{item.todo}</div>
                </div>
                <div className="buttons flex h-full ">
                  <button onClick={(e) => handleEdit(e, item.id)} className=' button w-auto bg-blue-500 hover:bg-blue-950 transition-all  p-2 py-1 text-sm font-bold text-white rounded-md mx-1'><FaEdit /></button>
                  <button onClick={(e) => { handleDelete(e, item.id) }} className='button w-auto bg-blue-500 hover:bg-blue-950 transition-all p-2 py-1 text-sm font-bold text-white rounded-md mx-1'><AiFillDelete /></button>
                </div>
              </div>
            })}
          </div>
          <div className='flex justify-center'><button onClick={handleReset} className='button hover:text-white shadow-2xl bg-blue-400  w-15 hover:bg-blue-500 transition-all cursor-pointer rounded-2xl mb-3'>Reset</button></div>
        </div>
      </div>



    </>
  )
}
export default App

