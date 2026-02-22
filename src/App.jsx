// import { Route, Routes } from 'react-router-dom'
// import PageNotFound from './Components/Error/PageNotFound'
// // import MobileNavigation from "./Components/MobileNavigation/MobileNavigation";
// import ScrollButton from './Components/ScrollButton/ScrollButton'
// import About from './Pages/About/About'
// import Gallery from './Pages/Gallery/Gallery'
// import GetInvolved from './Pages/GetInvolved/GetInvolved'
// import Home from './Pages/Home/Home'
// import Project from './Pages/Projects/Project'
// import Publications from './Pages/Publications/Publications'

// function App() {
//   return (
//     <div>
//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/about" element={<About />} />
//         <Route path="/projects" element={<Project />} />
//         <Route path="/get-involved" element={<GetInvolved />} />
//         <Route path="/publications" element={<Publications />} />
//         <Route path="/gallery" element={<Gallery />} />
//         <Route element={<PageNotFound />} />
//       </Routes>
//       <ScrollButton />
//     </div>
//   )
// }

// export default App

import { Route, Routes } from "react-router-dom";
import PageNotFound from "./Components/Error/PageNotFound";
// import MobileNavigation from "./Components/MobileNavigation/MobileNavigation";
import ScrollButton from "./Components/ScrollButton/ScrollButton";
import About from "./Pages/About/About";
import Gallery from "./Pages/Gallery/Gallery";
import GetInvolved from "./Pages/GetInvolved/GetInvolved";
import Home from "./Pages/Home/Home";
import Project from "./Pages/Projects/Project";
import Publications from "./Pages/Publications/Publications";

function App() {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/projects" element={<Project />} />
        <Route path="/get-involved" element={<GetInvolved />} />
        <Route path="/publications" element={<Publications />} />
        <Route path="/gallery" element={<Gallery />} />
        {/* Catch-all route for 404 */}
        <Route path="*" element={<PageNotFound />} />
      </Routes>
      <ScrollButton />
    </div>
  );
}

export default App;
