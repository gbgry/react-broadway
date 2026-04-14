
const LoginForm = () => {
  const LoginFunc = () => {};
  return (
    <form action={LoginFunc} className="w-full flex flex-col gap-5">
      <div>
        <label htmlFor="username" className="text-lg font-semibold">
          Username:
        </label>
        <input
          type="text"
          name="username"
          id="username"
          className="w-full border border-gray-300 p-2 rounded-md bg-white"
          placeholder="enter your username..."
        />
      </div>

      <div>
        <label htmlFor="password" className="text-lg font-semibold">
          Password:
        </label>
        <input
          type="text"
          name="password"
          id="password"
          className="w-full border border-gray-300 p-2 rounded-md bg-white"
          placeholder="enter your password..."
        />
      </div>
      <div className="flex gap-3">
        <button className="bg-red-800 text-white flex-1 p-2 rounded-md cursor-pointer transition hover:scale-90 hover:bg-red-900">Cancel</button>
        <button className="bg-teal-800 text-white flex-1 p-2 rounded-md cursor-pointer transition hover:scale-90 hover:bg-teal-900">Login</button>
      </div>
    </form>
  );
};

export default LoginForm;
