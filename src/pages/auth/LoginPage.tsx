//  function LoginPage(){
//     return(
//         <section>
//             <h1>Login page</h1>
//             <form action="">
//                 Login form here
//             </form>
//         </section>
//     )
// }

import LoginForm from "../../components/auth/LoginForm"
import { Heading } from "../../components/ui/typography/Headings"


// export default LoginPage



// function LoginPage() {
//   return (
//     <section>
//       <h1>this is my login page</h1>
//       <p>
//         e=Lorem ipsum dolor sit amet, consectetur adipisicing elit. Et incidunt
//         facilis, accusamus explicabo eius voluptatum sapiente eaque enim
//         temporibus sed? Voluptatem suscipit aut, maiores exercitationem illo
//         magnam! Repellat, a in!
//       </p>
//     </section>
//   );
// }
// export default LoginPage;


export default function LoginPage(){

  const pageTitle ="SignIn page"

 
  return(
    <section>
      
<Heading></Heading>
<LoginForm></LoginForm>

    </section>
  )
}

//export default LoginPage


//           LoginPage (HOC)
// Heading                   LoginForm