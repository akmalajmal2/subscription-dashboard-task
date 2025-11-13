import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const navigate = useNavigate();
  const handleNavigate = () => {
    navigate("/plans");
  };
  return (
    <section className="w-full h-screen bg-gray-200">
      <h3 className="text-center text-4xl font-bold py-4">Hello user</h3>
      <p className="text-xl mb-3">Your current plan is Free</p>
      <button
        className="bg-green-400 hover:scale-105 active:scale-95 px-5 pb-3 pt-1.5 font-semibold rounded-3xl text-2xl border border-gray-600 leading-none cursor-pointer"
        onClick={handleNavigate}
      >
        Upgrade your plan
      </button>
    </section>
  );
};
export default Dashboard;
