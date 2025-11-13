import { useState } from "react";

const Register = () => {
  const [userFormData, setUserFormData] = useState({
    name: "",
    username: "",
    password: "",
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setUserFormData((prevFormData) => ({
      ...prevFormData,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
  };

  return (
    <section className="w-full h-screen flex justify-center items-center">
      <div className="bg-amber-100 rounded-xl shadow-2xl p-4!">
        <h2 className="text-center mb-3 font-semibold text-3xl">
          Registeration form
        </h2>
        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <label className="flex gap-4">
            Username
            <input
              className="outline-none"
              placeholder="name"
              value={userFormData.name}
              required
              name="name"
              onChange={handleInputChange}
            />
          </label>
          <label className="flex gap-4">
            Password
            <input
              className="outline-none"
              placeholder="username"
              value={userFormData.username}
              required
              name="username"
              onChange={handleInputChange}
            />
          </label>
          <label className="flex gap-4">
            Password
            <input
              className="outline-none"
              type="password"
              placeholder="password"
              value={userFormData.password}
              required
              name="password"
              onChange={handleInputChange}
            />
          </label>
          <div className="flex gap-4 justify-between py-2">
            <button className="bg-green-300 rounded-lg px-4 py-2 font-semibold flex-1 text-white cursor-pointer active:scale-95 hover:bg-green-400">
              Login
            </button>
            <button className="bg-gray-100 rounded-lg px-4 py-2 font-semibold flex-1 cursor-pointer hover:bg-red-100 hover:text-white active:scale-95">
              Clear
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};
export default Register;
