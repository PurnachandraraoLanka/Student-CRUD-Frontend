import { useEffect, useState } from "react";
import Navbar  from "./Navbar";
import axios from "axios";
import {
ToastContainer,
toast
}
from
"react-toastify";

import
"react-toastify/dist/ReactToastify.css";

function StudentCRUD() {

const API="http://localhost:8080/app";

const [students,setStudents]=useState([]);

const [id,setId]=useState(null);

const [name,setName]=useState("");

const [course,setCourse]=useState("");

const [age,setAge]=useState("");
const [search,setSearch]=useState("");

useEffect(()=>{
loadStudents();
},[]);

async function loadStudents(){

const res=
await axios.get(API);

setStudents(res.data);

}

async function saveStudent(){
    if(
name.trim()==="" ||
course.trim()==="" ||
age===""
){

alert(
"Please fill all fields"
);

return;

}

if(age<=0){

alert(
"Age must be greater than 0"
);

return;

}

if(id===null){

await axios.post(API,{
name,
course,
age
});
toast.success(
"Student Added"
);

}
else{

await axios.put(
`${API}/${id}`,
{
name,
course,
age
}
);
toast.info(
"Student Updated"
);

}

clear();

loadStudents();

}

async function deleteStudent(id){

const ok=

window.confirm(
"Delete Student?"
);

if(!ok){

return;

}

await axios.delete(
`${API}/${id}`
);

loadStudents();

toast.error(
"Student Deleted"
);
}

function editStudent(s){

setId(s.id);

setName(s.name);

setCourse(s.course);

setAge(s.age);

}

function clear(){

setId(null);

setName("");

setCourse("");

setAge("");

}

return(
    

<div
className=
"container p-5 bg-white rounded shadow"
style={{
maxWidth:"900px"
}}
>
<Navbar
count={
students.length
}
/>
<div className="row mb-4">

<div className="col">

<div className="card text-center shadow">

<div className="card-body">

<h3>
{students.length}
</h3>

<p>
Total Students
</p>

</div>

</div>

</div>

</div>

<h1
className=
"text-center mb-5"
>
Stroring Data
</h1>

<input
className="form-control mb-3"
placeholder="Name"
value={name}
onChange={(e)=>
setName(
e.target.value
)}
/>

<br/><br/>

<input
className="form-control mb-3"
placeholder="Course"
value={course}
onChange={(e)=>
setCourse(
e.target.value
)}
/>

<br/><br/>

<input
className="form-control mb-3"
type="number"
placeholder="Age"
value={age}
onChange={(e)=>
setAge(
e.target.value
)}
/>
<h4
className=
"text-primary"
>
Search Student
</h4>
<input
className="form-control mb-3"
placeholder="Search Student" type="text" value={search} onChange={(e)=>setSearch(e.target.value)}/>

<br/><br/>

<button
className="btn btn-primary mb-4"
onClick={saveStudent}
>

{
id===null
?
"Add"
:
"Update"
}

</button>

<hr/>

<table className="table table-bordered table-hover">

<thead>

<tr>

<th>ID</th>

<th>Name</th>

<th>Course</th>

<th>Age</th>

<th>Action</th>

</tr>

</thead>

<tbody>

{
    

students

.filter(
(s)=>

s.name
.toLowerCase()

.includes(

search
.toLowerCase()

)

)

.map((s)=>(

<tr key={s.id}>

<td>{s.id}</td>

<td>{s.name}</td>

<td>{s.course}</td>

<td>{s.age}</td>

<td>

<button
className="btn btn-warning me-2"
onClick={()=>
    
editStudent(s)
}
>
Edit
</button>

<button
className="btn btn-danger"
onClick={()=>
deleteStudent(s.id)
}
>
Delete
</button>

</td>

</tr>

))

}

</tbody>

</table>
<ToastContainer position="top-right"
autoClose={2000}
hideProgressBar={false}
closeOnClick
pauseOnHover
theme="colored" />
<footer
className=
"text-center mt-4"
>

Built by Purna

</footer>
</div>


);


}

export default StudentCRUD;