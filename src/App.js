import React,{useEffect,useState} from "react";
import axios from "axios";
import StudentList from "./components/StudentList";
import AddStudent from "./components/AddStudent";

function App(){

const [students,setStudents] = useState([]);

const loadStudents=()=>{
axios.get("http://localhost:8081/students")
.then(res=>setStudents(res.data));
};

useEffect(()=>{
loadStudents();
},[]);

return(

<div>

<AddStudent refreshStudents={loadStudents}/>

<StudentList
students={students}
refreshStudents={loadStudents}
/>

</div>

);
}

export default App;