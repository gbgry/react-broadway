// import { createRoot } from "react-dom/client";

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import LoginPage from "./pages/auth/LoginPage";
import "./assets/css/global.css"

// // import App from "./app";
// import { StrictMode } from "react";
// import LoginPage from "./pages/auth/LoginPage";

// // real dom
// // const divElem = document.getElementById("root")

// //virtual dom
// // const virtualDOM = createRoot(divElem!);
// // const virtualDOM = createRoot(document.getElementById("root")!)

// //render
// // virtualDOM.render("Hello World!")

// //JSX html
// createRoot(document.getElementById("root")!).render(
//   <StrictMode>
//     {/* <App></App> */}
//     <LoginPage></LoginPage>
//   </StrictMode>,
// );


createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <h1></h1>
    <LoginPage></LoginPage>
  </StrictMode>
)