// import { useState } from "react";
// import Card from "./Card";

// import { useState } from "react"
//import "./App.css"
//    const timetable = [
//     {
//       id: 1,
//       time: "9:00 AM - 10:00 AM",
//       subject: "Mathematics",
//       faculty: "Dr. Sharma",
//     },
//     {
//       id: 2,
//       time: "10:00 AM - 11:00 AM",
//       subject: "Physics",
//       faculty: "Prof. Verma",
//     },
//     {
//       id: 3,
//       time: "11:15 AM - 12:15 PM",
//       subject: "Chemistry",
//       faculty: "Dr. Singh",
//     },
//     {
//       id: 4,
//       time: "1:00 PM - 2:00 PM",
//       subject: "Computer Science",
//       faculty: "Ms. Gupta",
//     },
//   ];
// function App() {

//   const [newTimetable, setNewTimetable] = useState(timetable);

//   const addLecture = () => {


//     const newLecture = {
//       id: newTimetable.length + 1,
//       time: "9:00 AM - 10:00 AM",
//       subject: "New Subject",
//       faculty: "New Faculty",
//     };
//     setNewTimetable([...newTimetable, newLecture]);

//     console.log(newTimetable)
    
//   }
//   return (
//     <div className = 'flex flex-wrap gap-4 p-4 items-center justify-center bg-gray-100 min-h-screen'>
//      {newTimetable.map((item) => (
//         <Card
//           key={item.id}
//           time={item.time}
//           subject={item.subject}
//           faculty={item.faculty}
//         />
//       ))}
//       <button onClick={addLecture} className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"> + Add Lecture</button>
//     </div>
//   )
// }




// import { useState } from "react";
// function App(){
//   const [Count, setCount] = useState(0)

//   const increaseCount=()=>{
//         setCount(Count+1);
//         console.log("render");
//         fetch('https://jsonplaceholder.typicode.com/todos/1')
//       .then(response => response.json())
//       .then(json => console.log(json))
//         };

//   const decreaseCount=()=>{
//     setCount(Count-1);
//   };

//   const reset=()=>{
//     setCount(0);
//   }

//   return(
//       <div className="clas">
//         <h1>Count: {Count}</h1>
//         <button onClick={increaseCount} className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
//           Increase Count
//           </button>

//         <button onClick={decreaseCount} className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded">
//           Decrease Count
//         </button>

//         <button onClick={reset} className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded">
//           Reset Count
//         </button>
//       </div>
//   );
// }
// export default App;






// import { useState, useEffect } from "react";

// function App() {
//   const [count, setCount] = useState(0);

//   useEffect(() => {
//     console.log("App started");
//   }, []);

//   return (
//     <div>
//       <h1>{count}</h1>

//       <button onClick={() => setCount(count + 1)}>
//         Increase
//       </button>
//     </div>
//   );
// }

// export default App;








// import { useState } from "react";

// const App = () => {
//   // Add Student
//   const [student, setStudent] = useState("");

//   // Search Student
//   const [search, setSearch] = useState("");

//   // Student List
//   const [students, setStudents] = useState<string[]>([]);

//   // Edit Student
//   const [editStudent, setEditStudent] = useState("");
//   const [editIndex, setEditIndex] = useState<number | null>(null);

//   // Add Student
//   const addStudent = () => {
//     if (student.trim() === "") return;

//     setStudents([...students, student]);
//     setStudent("");
//   };

//   // Delete Student
//   const deleteStudent = (index: number) => {
//     const newStudents = students.filter((_, i) => i !== index);
//     setStudents(newStudents);
//   };

//   // Open Edit Box
//   const openEdit = (index: number) => {
//     setEditIndex(index);
//     setEditStudent(students[index]);
//   };

//   // Update Student
//   const updateStudent = () => {
//     if (editStudent.trim() === "") return;

//     const updatedStudents = [...students];
//     updatedStudents[editIndex!] = editStudent;

//     setStudents(updatedStudents);

//     setEditStudent("");
//     setEditIndex(null);
//   };

//   // Continue 
//   const continueEdit = () => {
//     setEditStudent("");
//     setEditIndex(null);
//   };

//   return (
//     <div style={{ padding: "20px" }}>
//       <h1>Student Management System</h1>

//       <h2>Add Student</h2>

//       <input
//         type="text"
//         placeholder="Enter Student Name"
//         value={student}
//         onChange={(e) => setStudent(e.target.value)}
//         onKeyDown={(e) => {
//           if (e.key === "Enter") {
//             addStudent();
//           }
//         }}
//       />

//       <button onClick={addStudent}>Add Student</button>

//       <br />
//       <br />

//       <h2>Search Student</h2>

//       <input
//         type="text"
//         placeholder="Search Student"
//         value={search}
//         onChange={(e) => setSearch(e.target.value)}
//       />

//       <br />
//       <br />

//       {editIndex !== null && (
//         <div>
//           <h2>Edit Student</h2>

//           <input
//             type="text"
//             value={editStudent}
//             onChange={(e) => setEditStudent(e.target.value)}
//             onKeyDown={(e) => {
//               if (e.key === "Enter") {
//                 updateStudent();
//               }
//             }}
//           />

//           <button onClick={updateStudent}>
//             Update
//           </button>

//           <button onClick={continueEdit}>
//             Continue
//           </button>
//         </div>
//       )}

//       <hr />


//       <h2>Student List</h2>

//       <ul>
//         {students
//           .filter((name) =>
//             name.toLowerCase().includes(search.toLowerCase())
//           )
//           .map((name, index) => (
//             <li key={index}>
//               {name}

//               <button
//                 onClick={() => openEdit(index)}
//               >
//                 Edit
//               </button>

//               <button
//                 onClick={() => deleteStudent(index)}
//                  >
//                 Delete
//               </button>
//             </li>
//           ))}
//       </ul>
//     </div>
//   );
// };

// export default App;









// import { useState } from "react";

// const App = () => {
//   const [newStudent, setNewStudent] = useState("");

//   const [students, setStudents] = useState([
//     { id: 1, name: "Aakash", status: "Present" },
//     { id: 2, name: "Abhishek", status: "Absent" },
//     { id: 3, name: "Ajay", status: "Present" },
//     { id: 4, name: "Akash", status: "Absent" },
//     { id: 5, name: "Arjun", status: "Present" },
//     { id: 6, name: "Charan", status: "Present" },
//     { id: 7, name: "Deepak", status: "Absent" },
//     { id: 8, name: "Harish", status: "Present" },
//     { id: 9, name: "Karthik", status: "Absent" },
//     { id: 10, name: "Krishna", status: "Present" },
//     { id: 11, name: "Mahesh", status: "Absent" },
//     { id: 12, name: "Naveen", status: "Present" },
//     { id: 13, name: "Prasad", status: "Absent" },
//     { id: 14, name: "Rahul", status: "Present" },
//     { id: 15, name: "Ram", status: "Absent" },
//     { id: 16, name: "Ramesh", status: "Present" },
//     { id: 17, name: "Sai", status: "Present" },
//     { id: 18, name: "Srinu", status: "Absent" },
//     { id: 19, name: "Vamsi", status: "Present" },
//     { id: 20, name: "Vijay", status: "Absent" },
//   ]);

//   const changeStatus = (index: number, value: string) => {
//     const updated = [...students];
//     updated[index].status = value;
//     setStudents(updated);
//   };

//   const addStudent = () => {
//     if (newStudent.trim() === "") return;

//     const updated = [
//       ...students,
//       {
//         id: students.length + 1,
//         name: newStudent,
//         status: "Absent",
//       },
//     ];

//     updated.sort((a, b) => a.name.localeCompare(b.name));

//     setStudents(updated);
//     setNewStudent("");
//   };

//   const presentCount = students.filter(
//     (student) => student.status === "Present"
//   ).length;

//   const absentCount = students.filter(
//     (student) => student.status === "Absent"
//   ).length;

//   return (
//     <div style={{ padding: "20px" }}>
//       <h1>Student Attendance System</h1>

//       <h2>Total Students : {students.length}</h2>
//       <h2>Present : {presentCount}</h2>
//       <h2>Absent : {absentCount}</h2>

//       <hr />

//       <input
//         type="text"
//         placeholder="Enter Student Name"
//         value={newStudent}
//         onChange={(e) => setNewStudent(e.target.value)}
//         onKeyDown={(e) => {
//           if (e.key === "Enter") {
//             addStudent();
//           }
//         }}
//       />

//       <button onClick={addStudent}>
//         Add Student
//       </button>

//       <hr />

//       {students.map((student, index) => (
//         <div
//           key={student.id}
//           style={{
//             backgroundColor:
//               student.status === "Present"
//                 ? "lightgreen"
//                 : "#ff8080",

//             padding: "15px",

//             marginBottom: "10px",

//             borderRadius: "10px",

//             display: "flex",

//             justifyContent: "space-between",

//             alignItems: "center",
//           }}
//         >
//           <h3>{student.name}</h3>

//           <select
//             value={student.status}
//             onChange={(e) =>
//               changeStatus(index, e.target.value)
//             }
//           >
//             <option>Present</option>
//             <option>Absent</option>
//           </select>
//         </div>
//       ))}
//     </div>
//   );
// };

// export default App;











// import { useState } from "react";

// function App() {
//   const [city, setCity] = useState("");
//   const [weather, setWeather] = useState<any>(null);

//   const getWeather = () => {
//     const apiKey = "a643b86db8e3115afa821b8590acbc04";

//     fetch(
//       `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
//     )
//       .then((response) => response.json())
//       .then((data) => {
//         console.log(data);
//         setWeather(data);
//       });
//   };

//   return (
//     <div className="app">
//       <div className="weather-box">

//         <h1>Weather App</h1>

//         <div className="search">
//           <input
//             type="text"
//             placeholder="Enter location"
//             value={city}
//             onChange={(e) => setCity(e.target.value)}
//             onKeyDown={(e) => {
//               if (e.key === "Enter") {
//                 getWeather();
//               }
//             }}
//           />

//           <button onClick={getWeather}>
//             Search
//           </button>
//         </div>

//         {weather && weather.main && (
//           <div>
//             <h2>{weather.name}</h2>

//             <h1>{weather.main.temp} °C</h1>

//             <div className="details">

//               <div>
//                 <h3>Humidity</h3>
//                 <p>{weather.main.humidity} %</p>
//               </div>

//               <div>
//                 <h3>Wind Speed</h3>
//                 <p>{weather.wind.speed} m/s</p>
//               </div>

//               <div>
//                 <h3>Pressure</h3>
//                 <p>{weather.main.pressure} hPa</p>
//               </div>

//               <div>
//                 <h3>Feels Like</h3>
//                 <p>{weather.main.feels_like} °C</p>
//               </div>

//             </div>
//           </div>
//         )}

//       </div>
//     </div>
//   );
// }

// export default App;









// import { useState } from "react";
// import "./App.css";


// function App() {
//   const [city, setCity] = useState("");
//   const [weather, setWeather] = useState<any>(null);

//   const getWeather = () => {
//     const apiKey = "a643b86db8e3115afa821b8590acbc04";

//     fetch(
//       `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
//     )
//       .then((response) => response.json())
//       .then((data) => {
//         console.log(data);
//         setWeather(data);
//       });
//   };

//   return (
//     <div className="app">
//       <div className="weather-box">

//         <h1>Weather App</h1>

//         <div className="search">
//           <input
//             type="text"
//             placeholder="Enter location"
//             value={city}
//             onChange={(e) => setCity(e.target.value)}
//             onKeyDown={(e) => {
//               if (e.key === "Enter") {
//                 getWeather();
//               }
//             }}
//           />

//           <button onClick={getWeather}>
//             Search
//           </button>
//         </div>

//         {weather && weather.main && (
//           <div>
//             <h2>{weather.name}</h2>

//             <div className="details">

//               <div className="card">
//                 <h3>Temperature</h3>
//                 <p>{weather.main.temp} °C</p>
//               </div>

//               <div className="card">
//                 <h3>Humidity</h3>
//                 <p>{weather.main.humidity} %</p>
//               </div>

//               <div className="card">
//                 <h3>Wind Speed</h3>
//                 <p>{weather.wind.speed} m/s</p>
//               </div>

//               <div className="card">
//                 <h3>Pressure</h3>
//                 <p>{weather.main.pressure} hPa</p>
//               </div>

//               <div className="card">
//                 <h3>Feels Like</h3>
//                 <p>{weather.main.feels_like} °C</p>
//               </div>

//               <div className="card">
//                 <h3>Maximum Temp</h3>
//                 <p>{weather.main.temp_max} °C</p>
//               </div>

//             </div>
//           </div>
//         )}

//       </div>
//     </div>
//   );
// }

// export default App;




// import { useState } from "react";
// import "./App.css";

// function App() {
//   const [city, setCity] = useState("");
//   const [weather, setWeather] = useState<any>(null);
//   const [forecast, setForecast] = useState<any[]>([]);

//   const getWeather = () => {
//     const apiKey = "a643b86db8e3115afa821b8590acbc04";

//     // Current Weather
//     fetch(
//       `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
//     )
//       .then((response) => response.json())
//       .then((data) => {
//         console.log(data);
//         setWeather(data);
//       });

//     // 5 Day Forecast
//     fetch(
//       `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`
//     )
//       .then((response) => response.json())
//       .then((data) => {
//         console.log(data);

//         const dailyForecast = data.list.filter(
//           (item: any) => item.dt_txt.includes("12:00:00")
//         );

//         setForecast(dailyForecast);
//       });
//   };

//   return (
//     <div className="app">
//       <div className="weather-box">

//         <b><h1 style={{color: "green", fontSize: "24px"}}>Weather App</h1></b>

//         <div className="search">
//           <input
//             style={{ border: "1px solid black", borderRadius: "5px", padding: "5px" }}
//             type="text"
//             placeholder="Enter location"
//             value={city}
//             onChange={(e) => setCity(e.target.value)}
//             onKeyDown={(e) => {
//               if (e.key === "Enter") {
//                 getWeather();
//               }
//             }}
//           />

//           <button onClick={getWeather} style={{ background: "red", border: "1px solid gray", borderRadius: "5px" }}>
//             Search
//           </button>
//         </div>

//         {weather && weather.main && (
//           <div>
//             <h2>{weather.name}</h2>

//             <div className="details">

//               <div className="card">
//                 <h3>Temperature</h3>
//                 <p>{weather.main.temp} °C</p>
//               </div>

//               <div className="card">
//                 <h3>Humidity</h3>
//                 <p>{weather.main.humidity} %</p>
//               </div>

//               <div className="card">
//                 <h3>Wind Speed</h3>
//                 <p>{weather.wind.speed} m/s</p>
//               </div>

//               <div className="card">
//                 <h3>Pressure</h3>
//                 <p>{weather.main.pressure} hPa</p>
//               </div>

//               <div className="card">
//                 <h3>Feels Like</h3>
//                 <p>{weather.main.feels_like} °C</p>
//               </div>

//               <div className="card">
//                 <h3>Maximum Temp</h3>
//                 <p>{weather.main.temp_max} °C</p>
//               </div>

//             </div>
//           </div>
//         )}

//         {forecast.length > 0 && (
//           <div>
//             <h2 className="forecast-title">5 Day Forecast</h2>

//             <div className="forecast">

//               {forecast.map((day, index) => (
//                 <div className="forecast-card" key={index}>

//                   <h3>
//                     {new Date(day.dt_txt).toLocaleDateString()}
//                   </h3>

//                   <p>{day.main.temp} °C</p>

//                   <p>{day.weather[0].main}</p>

//                 </div>
//               ))}

//             </div>
//           </div>
//         )}

//       </div>
//     </div>
//   );
// }

// export default App;









// function App() {

//   const submitForm = (e: React.FormEvent<HTMLFormElement>) => {
//     e.preventDefault();

//     const form = e.currentTarget;
//     const data = new FormData(form);

//     console.log("Name:", data.get("name"));
//     console.log("Email:", data.get("email"));
//     console.log("Password:", data.get("password"));
//     console.log("Confirm Password:", data.get("confirmPassword"));
//   };

//   return (
//     <div>
//       <h1>Signup Form</h1>

//       <form onSubmit={submitForm}>

//         <input
//           type="text"
//           name="name"
//           placeholder="Enter your name"
//         />

//         <br /><br />

//         <input
//           type="email"
//           name="email"
//           placeholder="Enter your email"
//         />

//         <br /><br />

//         <input
//           type="password"
//           name="password"
//           placeholder="Enter your password"
//         />

//         <br /><br />

//         <input
//           type="password"
//           name="confirmPassword"
//           placeholder="Confirm your password"
//         />

//         <br /><br />

//         <button type="submit">
//           Submit
//         </button>

//         <button type="reset">
//           Clear
//         </button>

//       </form>
//     </div>
//   );
// }

// export default App;








// import { useState } from "react";

// function App() {
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [confirmPassword, setConfirmPassword] = useState("");
//   const [submitted, setSubmitted] = useState(false);

//   const submitForm = () => {
//     setSubmitted(true);
//   };

//   const clearForm = () => {
//     setName("");
//     setEmail("");
//     setPassword("");
//     setConfirmPassword("");
//     setSubmitted(false);
//   };

//   return (
//     <div>
//       <h1>Signup Form</h1>

//       <input
//         type="text"
//         placeholder="Enter your name"
//         value={name}
//         onChange={(e) => setName(e.target.value)}
//       />

//       <br /><br />

//       <input
//         type="email"
//         placeholder="Enter your email"
//         value={email}
//         onChange={(e) => setEmail(e.target.value)}
//       />

//       <br /><br />

//       <input
//         type="password"
//         placeholder="Enter your password"
//         value={password}
//         onChange={(e) => setPassword(e.target.value)}
//       />

//       <br /><br />

//       <input
//         type="password"
//         placeholder="Confirm your password"
//         value={confirmPassword}
//         onChange={(e) => setConfirmPassword(e.target.value)}
//       />

//       <br /><br />

//       <button onClick={submitForm}>Submit</button>

//       <button onClick={clearForm}>Clear</button>

//       {submitted && (
//         <div>
//           <h2>Submitted Details</h2>

//           <p>Name: {name}</p>
//           <p>Email: {email}</p>
//           <p>Password: {password}</p>
//         </div>
//       )}
//     </div>
//   );
// }

// export default App;









// import { useState } from "react";

// function App() {
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [confirmPassword, setConfirmPassword] = useState("");

//   const submitForm = () => {
//     const userData = {
//       name: name,
//       email: email,
//       password: password,
//       confirmPassword: confirmPassword
//     };

//     fetch("https://662203b327fcd16fa6c87950.mockapi.io/api/v1/users", {
//       method: "POST",

//       headers: {
//         "Content-Type": "application/json"
//       },

//       body: JSON.stringify(userData)
//     })
//       .then((response) => response.json())
//       .then((data) => {
//         console.log("Success:", data);
//       })
//       .catch((error) => {
//         console.log("Error:", error);
//       });
//   };

//   const clearForm = () => {
//     setName("");
//     setEmail("");
//     setPassword("");
//     setConfirmPassword("");
//   };

//   return (
//     <div>
//       <h1>Signup Form</h1>

//       <input
//         type="text"
//         placeholder="Enter your name"
//         value={name}
//         onChange={(e) => setName(e.target.value)}
//       />

//       <br /><br />

//       <input
//         type="email"
//         placeholder="Enter your email"
//         value={email}
//         onChange={(e) => setEmail(e.target.value)}
//       />

//       <br /><br />

//       <input
//         type="password"
//         placeholder="Enter your password"
//         value={password}
//         onChange={(e) => setPassword(e.target.value)}
//       />

//       <br /><br />

//       <input
//         type="password"
//         placeholder="Confirm your password"
//         value={confirmPassword}
//         onChange={(e) => setConfirmPassword(e.target.value)}
//       />

//       <br /><br />

//       <button onClick={submitForm}>
//         Submit
//       </button>

//       <button onClick={clearForm}>
//         Clear
//       </button>
//     </div>
//   );
// }

// export default App;








// import { useEffect, useState } from "react";

// function App() {
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [confirmPassword, setConfirmPassword] = useState("");

//   const [records, setRecords] = useState<any[]>([]);

//   const apiUrl = "https://662203b327fcd16fa6c87950.mockapi.io/api/v1/users";

//   // GET - Get all records
//   const getRecords = () => {
//     fetch(apiUrl)
//       .then((response) => response.json())
//       .then((data) => {
//         console.log(data);
//         setRecords(data);
//       });
//   };

//   // POST - Send new data
//   const submitForm = () => {
//     const userData = {
//       name: name,
//       email: email,
//       password: password,
//       confirmPassword: confirmPassword,
//     };

//     fetch(apiUrl, {
//       method: "POST",

//       headers: {
//         "Content-Type": "application/json",
//       },

//       body: JSON.stringify(userData),
//     })
//       .then((response) => response.json())
//       .then((data) => {
//         console.log("Added:", data);

//         getRecords();

//         setName("");
//         setEmail("");
//         setPassword("");
//         setConfirmPassword("");
//       });
//   };

//   // Load records when page opens
//   useEffect(() => {
//     getRecords();
//   }, []);

//   return (
//     <div>
//       <h1>Signup Form</h1>

//       <input
//         type="text"
//         placeholder="Enter your name"
//         value={name}
//         onChange={(e) => setName(e.target.value)}
//       />

//       <br /><br />

//       <input
//         type="email"
//         placeholder="Enter your email"
//         value={email}
//         onChange={(e) => setEmail(e.target.value)}
//       />

//       <br /><br />

//       <input
//         type="password"
//         placeholder="Enter your password"
//         value={password}
//         onChange={(e) => setPassword(e.target.value)}
//       />

//       <br /><br />

//       <input
//         type="password"
//         placeholder="Confirm your password"
//         value={confirmPassword}
//         onChange={(e) => setConfirmPassword(e.target.value)}
//       />

//       <br /><br />

//       <button onClick={submitForm}>
//         Submit
//       </button>

//       <hr />

//       <h1>API Records</h1>

//       {records.map((user, index) => (
//         <div key={index}>
//           <h3>{user.name}</h3>
//           <p>Email: {user.email}</p>
//           <p>Password: {user.password}</p>

//           <hr />
//         </div>
//       ))}
//     </div>
//   );
// }

// export default App;








import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import Sports from "./Sports";
import Feedback from "./Feedback";
import Attendance from "./Attendance";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <h1>Student Management System</h1>

        <nav>
          <Link to="/sports">Sports</Link>
          <Link to="/feedback">Feedback</Link>
          <Link to="/attendance">Attendance</Link>
        </nav>

        <Routes>
          <Route path="/sports" element={<Sports />} />
          <Route path="/feedback" element={<Feedback />} />
          <Route path="/attendance" element={<Attendance />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;