import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import { FaEdit } from "react-icons/fa";
import { AiFillDelete } from "react-icons/ai";
import { v4 as uuidv4 } from 'uuid';

function App() { 

  const [todo, setTodo] = useState("")
  const [todos, setTodos] = useState([])
  const [showFinished, setshowFinished] = useState(true)

  useEffect(() => {
    let todoString = localStorage.getItem("todos")
    if(todoString){
      let todos = JSON.parse(localStorage.getItem("todos")) 
      setTodos(todos)
    }
  }, [])
  

  const saveToLS = (params) => {
    localStorage.setItem("todos", JSON.stringify(todos))
  }

  const toggleFinished = (e) => {
    setshowFinished(!showFinished)
  }
  
  


  const handleEdit = (e, id)=>{ 
    let t = todos.filter(i=>i.id === id) 
    setTodo(t[0].todo)
    let newTodos = todos.filter(item=>{
      return item.id!==id
    }); 
    setTodos(newTodos) 
    saveToLS()
  }

  const handleDelete= (e, id)=>{  
    let newTodos = todos.filter(item=>{
      return item.id!==id
    }); 
    setTodos(newTodos) 
    saveToLS()
  }

  const handleAdd= ()=>{
    setTodos([...todos, {id: uuidv4(), todo, isCompleted: false}])
    setTodo("") 
    saveToLS()
  }
  
  const handleChange= (e)=>{ 
    setTodo(e.target.value)
  }

  const handleCheckbox = (e) => { 
    let id = e.target.name;  
    let index = todos.findIndex(item=>{
      return item.id === id;
    }) 
    let newTodos = [...todos];
    newTodos[index].isCompleted = !newTodos[index].isCompleted;
    setTodos(newTodos)
    saveToLS()
  }
  

  return (
    < >
    <Navbar/> 
       <div className="mx-3 md:container md:mx-auto my-5 rounded-xl p-6 bg-gradient-to-br from-violet-50 via-purple-50 to-blue-50 min-h-[80vh] md:w-[35%] shadow-lg backdrop-blur-sm">
        <h1 className='font-bold text-center text-3xl mb-8 bg-gradient-to-r from-violet-600 to-blue-600 bg-clip-text text-transparent'>
          iTask - Manage your todos at one place
        </h1>
         <div className="addTodo my-5 flex flex-col gap-4">
          <h2 className='text-2xl font-bold text-violet-800'>Add a Todo</h2>
          <div className="flex gap-2">
            <input  
              onChange={handleChange} 
              value={todo} 
              type="text" 
              placeholder="What's on your mind today?"
              className='bg-white/80 w-full rounded-lg px-5 py-2 shadow-sm border border-violet-100 focus:outline-none focus:ring-2 focus:ring-violet-400 transition-all backdrop-blur-sm' 
            />
            <button 
              onClick={handleAdd} 
              disabled={todo.length<=3} 
              className='bg-gradient-to-r from-violet-600 to-blue-600 disabled:from-violet-400 disabled:to-blue-400 hover:from-violet-700 hover:to-blue-700 px-6 py-2 text-white font-bold rounded-lg transition-all duration-200 shadow-sm hover:shadow-md'
            >
              Save
            </button>
          </div>
         </div>
         <div className="flex items-center my-6">
           <input 
             className='w-4 h-4 text-violet-600 border-violet-300 rounded focus:ring-violet-500' 
             id='show' 
             onChange={toggleFinished} 
             type="checkbox" 
             checked={showFinished} 
           /> 
           <label className='mx-2 text-gray-700 font-medium' htmlFor="show">Show Finished</label> 
         </div>
         <div className='h-[1px] bg-gradient-to-r from-transparent via-violet-200 to-transparent w-full mx-auto my-4'></div>
         <h2 className='text-2xl font-bold text-violet-800 mb-4'>Your Todos</h2>
         <div className="todos space-y-3">
          {todos.length === 0 && 
            <div className='text-center p-8 text-gray-500 bg-white/50 rounded-lg backdrop-blur-sm'>
              No Todos to display
            </div>
          }
          {todos.map(item => {
            return (showFinished || !item.isCompleted) && (
              <div key={item.id} className="todo flex w-full p-3 justify-between items-center bg-white/80 backdrop-blur-sm rounded-lg shadow-sm hover:shadow-md transition-all duration-200 hover:bg-white">
                <div className='flex items-center gap-4'> 
                  <input 
                    name={item.id} 
                    onChange={handleCheckbox} 
                    type="checkbox" 
                    checked={item.isCompleted} 
                    className="w-4 h-4 text-violet-600 border-violet-300 rounded focus:ring-violet-500"
                  />
                  <div className={`${item.isCompleted ? "line-through text-gray-500" : "text-gray-800"} transition-all duration-200`}>
                    {item.todo}
                  </div>
                </div>
                <div className="flex gap-2">
                  <button 
                    onClick={(e)=>handleEdit(e, item.id)} 
                    className='text-violet-600 hover:text-violet-800 p-2 rounded-full hover:bg-violet-50 transition-all duration-200'
                  >
                    <FaEdit size={18} />
                  </button>
                  <button 
                    onClick={(e)=>{handleDelete(e, item.id)}} 
                    className='text-red-600 hover:text-red-800 p-2 rounded-full hover:bg-red-50 transition-all duration-200'
                  >
                    <AiFillDelete size={20} />
                  </button>
                </div> 
              </div>
            )
          })}
         </div>
       </div>
    </>
  )
}

export default App
