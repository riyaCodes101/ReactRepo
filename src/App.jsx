import React from 'react'
// import Counter1 from './Components/Counter1'
// import Axios from './Components/Fetch'

// import Welcome from './Welcome'
// export const App = () => {
//   return (
//     <div>
//       <App/>
//     </div>
//   )
// }
// export default App
// import Welcome from "./Welcome";

// function App() {
//   return (
//     <div>
//       <Welcome name="Riya" age="20"/>
    
//     </div>
//   );
// }

// export default App;
// import Counter from './Counter'

// function App() {
//   return (
//     <div>
//       {/* <h1>My Counter App</h1> */}
//       <Counter />
//     </div>
//   );
// }


// export default App



// function App() {
//   return (
//     <>
//       <Counter1></Counter1>
//     </>
//   );
// }

// export default App;

// function App() {
//   return (
//     <div>
//       {/* <Axios/> */}
//       <Fetch/>
//     </div>
//   );
// }

// export default App;


// import { BrowserRouter, Routes, Route, NavLink, Link } from "react-router-dom";

// import Home from "./Components/Home";
// import About from "./Components/About";
// import Contact from "./Components/Contact";

// function App() {
//   return (
//     <BrowserRouter>

//       {/* Navbar */}
//       <nav>
//         <NavLink 
//           to="/" 
//           style={({ isActive }) => ({ color: isActive ? "red" : "black" })}
//         >
//           Home
//         </NavLink>

//         {" | "}

//         <NavLink 
//           to="/about" 
//           style={({ isActive }) => ({ color: isActive ? "red" : "black" })}
//         >
//           About
//         </NavLink>

//         {" | "}

//         <Link to="/contact">Contact</Link>
//       </nav>

//       {/* Routes */}
//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/about" element={<About />} />
//         <Route path="/contact" element={<Contact />} />
//       </Routes>

//     </BrowserRouter>
//   );
// }

// export default App;

// function App() {
//   return (
//     <h1 className="text-2xl text-red-500">
//       Hello World
//     </h1>
//   );
// }

// export default App;

import { UserContext } from "./Context/UserContext";
import Child from "./Components/Child";

function App() {
  return (
    <UserContext.Provider value="Riya">
      <Child />
    </UserContext.Provider>
  );
}

export default App;
