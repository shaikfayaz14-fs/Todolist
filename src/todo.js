import { useState } from "react"

function Todo()
{
    let [todo,update]=useState([
        {
            "tid":1,
           "todovalue":"i want to be a good person" 
        }
       
    ])
    let [inc,uinc]=useState(2)
    function enterme()
    {
        let tvalue=document.getElementById("tdata").value
        console.log(tvalue)
        update([
            ...todo,
            {
                "todovalue":tvalue,
                "tid":inc
            }
        ])
        uinc(++inc)
    }
    function Del(val)
    {
        console.log(val)
        let newtodo=todo.filter((item)=>
        {
            return item.tid!==val
        })
        console.log(newtodo)
        update(newtodo)
    }
    return(
        <div id="container">
               <div id="search">
                   <input type="email" class="form-control"  aria-describedby="emailHelp"id="tdata"></input>
                    <button type="submit" class="btn btn-primary"onClick={()=>{enterme()}}>enter me</button>
                  </div>
                  <ul class="list-group">
                     {
                        todo.map((item)=>
                        {
                           return(
                             <li class="list-group-item">
                                <p>{item.todovalue}</p>
                                <button className="btn btn-success" id="rem" onClick={()=>{Del(item.tid)}}>remove</button>
                             </li>
                           )
                          
                        })
                     }
                   </ul>
        </div>
    )
}
export default Todo