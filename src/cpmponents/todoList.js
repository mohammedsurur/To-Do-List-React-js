import React, { useState } from 'react'
import './todoList.css';


import { BiRefresh, BiReset, BiCheckDouble, BiEdit, BiTrash, BiCheckCircle } from "react-icons/bi";

function TodoList() {

    const [todos, setTodos] = useState([])
    const [inputValue, setInputValue] = useState('')
    const [editIndex, setEditIndex] = useState(-1)
    const [selectedTodos, setSelectedTodos] = useState([]);


    const addTodo =() =>{
        if (inputValue.trim() !== '') {
            if (editIndex !== -1) {
                const updatedTodos =[...todos]
                updatedTodos[editIndex] = {task : inputValue, completed : updatedTodos[editIndex].completed}
                setTodos(updatedTodos)
                setInputValue('')
                setEditIndex(-1)
                
            }
            else{
                setTodos([...todos, {task : inputValue, completed: false}])
                setInputValue('')
            }            
        }
        
    }
    const startEdit = (index) =>{
        setInputValue(todos[index].task)
        setEditIndex(index)
    }
    const cancelEdit = () =>{
        setEditIndex(-1)
        setInputValue('')
    }
    const removeTodo = (index) =>{
        const updatedTodos = todos.filter((_ , i) => i  !== index)
        setTodos(updatedTodos)
    }
//     const clearAll = () => {
//     setTodos([]);   
//     setInputValue(''); 
//     setEditIndex(-1); 
// };
const toggleSelect = (index) => {
    if (selectedTodos.includes(index)) {
        setSelectedTodos(selectedTodos.filter(i => i !== index));
    } else {
        setSelectedTodos([...selectedTodos, index]);
    }
};

const deleteSelected = () => {
    const updatedTodos = todos.filter((_, i) => !selectedTodos.includes(i));
    setTodos(updatedTodos);
    setSelectedTodos([]); // Clear selection after delete
};


    const toggleCompleted = (index) =>{
        const updatedTodos = [...todos]
        updatedTodos[index].completed = !updatedTodos[index].completed
        setTodos(updatedTodos)

    }
  return (
    <div className='todo-container'>
        <h1>To Do List</h1>
        <div className='input-section'>
            <input type='text' className='input-field' value={inputValue}
            onChange={(e) => {setInputValue(e.target.value)}} 
            placeholder='Enter the new task' required />
            {editIndex !== -1?( 
            <>
            <button type='submit' onClick={addTodo} className='btn-update'><BiCheckDouble /></button>
            <button type='submit' onClick={cancelEdit} className='btn-cancel'><BiRefresh /></button>
            
            </>):(
            <button type='submit' onClick={addTodo} className='btn-add'>Add</button>

            )
            }
            {/* <button className="btn-clear-all" onClick={clearAll}>
                <BiTrash/> All
            </button>  */}
            <button className="btn-clear-all" onClick={deleteSelected}>
                <BiTrash/> selected
            </button>
        </div>
    <ul className='todo-list'>
        {todos.map((todo, index) => (
            <li key={index} className = {todo.completed ? 'completed' : ''}> 
            <input 
                type="checkbox" 
                checked={selectedTodos.includes(index)}
                onChange={() => toggleSelect(index)}
                />
                {todo.task}
            <div className='btn-group'>
                <button onClick={ () => startEdit(index)} className='btn-edit' > <BiEdit/> </button>
                <button className='btn-remove' onClick={() => removeTodo(index)}> <BiTrash/> </button>
                <button className='btn-done' onClick={() =>  toggleCompleted(index)}> 
                    {todo.completed ? <BiReset/> : <BiCheckCircle/>}
                    </button>
            </div>

            </li>
        ))
        }
    </ul>
      
    </div>
  )
}

export default TodoList
