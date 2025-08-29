import React, { useEffect, useState } from 'react'
import ButtonCmp from './ButtonCmp';
import InputCmp from './InputCmp';
import styles from "./todosApp.module.css"

function TodoApp() {

let [todoValue, setTodoValue] = useState("")
let [todosArr,settodosArr]  = useState([])
let [editInputEditIndexNumber,setEditInputEditIndexNumber] = useState("")
let [edit ,setEdit] = useState("")


useEffect(() => {
  let savedTodos = JSON.parse(localStorage.getItem("todos")) || [];
  settodosArr(savedTodos);
}, []);


let addTodo = ()=>{
  if (todoValue.length < 3) {
    alert("invalid value");
    return;
  }
todosArr.push(todoValue);
settodosArr([...todosArr]);
setTodoValue("")


localStorage.setItem("todos", JSON.stringify(todosArr));



}

let deleteTodo = (deleteIndexNumber)=>{
  todosArr.splice(deleteIndexNumber , 1)
  settodosArr([...todosArr])

localStorage.setItem("todos", JSON.stringify(todosArr));

}



let deleetAllTodo =()=>{
  settodosArr([]) 
  localStorage.removeItem("todos");
  
}



let editTodo = (editIndexNumber) => {
  setEditInputEditIndexNumber(editIndexNumber);
  setEdit(todosArr[editIndexNumber]); 


};

let saveEditTodo = (saveEditIndexNumber) => {

if(edit.length < 3){
  alert("invalid value");
  return;

}

  todosArr.splice(saveEditIndexNumber, 1, edit); 
  settodosArr([...todosArr]);
  
  localStorage.setItem("todos", JSON.stringify(todosArr));


  setEdit("");
  setEditInputEditIndexNumber(null); 
};





  return (
    <>
  <h1  className={styles.heading}>Todo App</h1>    
<div className={styles.header}>



<InputCmp  onChange={(e)=>{
  
setTodoValue(e.target.value)

}} value={todoValue}  placeholder="Enter todos..." />


<div style={{ marginTop: "20px", display: "flex", justifyContent: "center", gap: "20px" }}>
  <ButtonCmp  
    title="Add Todo"  
    onClick={addTodo}  
    style={{ backgroundColor: "#0D6EFD" }}  
  />
  <ButtonCmp  
    title="Delete All"  
    onClick={deleetAllTodo}  
    style={{ backgroundColor: "#DC3545" }}  
  />
</div>


</div>


 
{
  JSON.parse(localStorage.getItem("todos") || "[]").map((value, index) => { 
    return editInputEditIndexNumber === index ? (
      
      <div key={index} >
     
 <InputCmp      onChange={(e)=>{
  setEdit(e.target.value)
  
}}   value={edit} />
<div className={styles.btnWrapper}>
  <ButtonCmp 
    title="Save" 
    onClick={() => saveEditTodo(index)}
    className={styles.btn}
    style={{ backgroundColor: "#0D6EFD" }}  
  />
</div>

</div>


    ) : (

    <div key={index} className={styles.linting}>


      <h1 key={index}> 
        {index + 1}: {value}
        <ButtonCmp  
          onClick={() => editTodo(index)} 
          title="Edit todo"
          style={{ backgroundColor  : "#0D6EFD"}}
          />
        <ButtonCmp  
          onClick={() => deleteTodo(index)} 
          title="Delete todo"
          style={{ backgroundColor  : "#DC3545"}}
          />
      </h1>
          </div>
    );
  })
}


    </>
  )
}

export default TodoApp
