import "./headings.css";
import style from "./headings.module.css";

export const Heading = () => {
  const pageTitle = "SignIn Page";

  // return <h1 style={{
  //   color: "#ff0000",
  //   textAlign: "center"
  // }}>{pageTitle}</h1>

  return <h1 className={`${style.heading}`}>{pageTitle}</h1>;
};
