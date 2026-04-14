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

import LoginForm from "../../components/auth/LoginForm";
import { Heading } from "../../components/ui/typography/Headings";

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

export default function LoginPage() {
  const pageTitle = "SignIn page";

  return (
    <section className="w-full flex h-screen bg-gray-100">
      <div className=" w-1/3 bg-emerald-950 text-white flex items-center justify-center">
        <div className="flex w-full flex-col gap-5 justify-center items-center mx-8">
          <Heading></Heading>
          <p className="text-center text-xl font-semibold italic">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Iste
            eveniet architecto beatae ut sit nemo, dolore magni exercitationem,
            blanditiis rem quisquam, voluptates ipsum voluptas doloribus ullam
            iusto soluta consequuntur doloremque.
          </p>
        </div>
      </div>

      <div className="w-2/3 flex items-center justify-center">
        <div className="flex w-3/4 p-5 rounded-md shadow flex-col gap-5 items-center bg-emerald-800/5">
          <Heading></Heading>
          <LoginForm />
          <span className="text-center text-2xl font-semibold text-emerald-950 text-shadow-lg">
            - OR -
          </span>
          <a
            href="/register"
            className="w-full flex p-2 border border-emerald-700 rounded-full text-center items-center justify-center text-emerald-700  transition hover:scale-98 hover:bg-gray-200 hover:underline"
          >
            Don't have an account?
          </a>
          <div></div>
        </div>
      </div>
    </section>
  );
}

//export default LoginPage

//           LoginPage (HOC)
// Heading                   LoginForm
