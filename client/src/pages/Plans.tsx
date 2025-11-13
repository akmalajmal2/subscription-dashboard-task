const Plans = () => {
  const listPlan = [
    {
      id: 1,
      name: "Free",
      price: 0,
      features: [
        "Expanded Access to GPT-5",
        "Expanded messaging and uploads",
        "Expanded and faster image creation",
        "Limited deep research",
        "Projects, tasks, custom GPTs",
      ],
    },
    {
      id: 2,
      name: "Plus",
      price: 399,
      features: [
        "GPT-5 with advanced reasoning",
        "Expanded messaging and uploads",
        "Expanded and faster image creation",
        "Expanded memory and context",
        "Expanded deep research and agent mode",
        "Projects, tasks, custom GPTs",
        "Sora video generation",
      ],
    },
    {
      id: 3,
      name: "Pro",
      price: 999,
      features: [
        "GPT-5 with pro reasoning",
        "Unlimited messages and uploads",
        "Unlimited and faster image creation",
        "Maximum memory and context",
        "Maximum deep research and agent mode",
        "Expanded projects, tasks, and custom GPTs",
        "Expanded Sora video generation",
        "Research preview of new features",
      ],
    },
  ];
  return (
    <section className="w-full h-screen bg-gray-200">
      <h2 className="text-center py-2  text-4xl font-semibold">
        Choose your plan
      </h2>
      <ul className="flex gap-5 p-4 h-fit">
        {listPlan.map((item) => (
          <li
            key={item.id}
            className="bg-blue-300 border border-blue-500 rounded-2xl p-5 flex-1 flex flex-col gap-3"
          >
            <h3 className="font-semibold text-3xl">{item.name}</h3>
            <div>
              <p className="inline-block text-5xl">₹{item.price}</p>
              <span className="text-xs">INR/month</span>
            </div>
            <button className="rounded-3xl px-5 py-2 block w-full bg-gray-200 border font-medium border-gray-400 cursor-pointer active:scale-95 hover:bg-gray-300 hover:scale-105">
              Get {item.name}
            </button>
            <div className="mt-2 flex flex-col gap-2">
              {item.features.map((feature, index) => (
                <div key={index} className="flex gap-1.5 text-lg">
                  <strong>*</strong> {feature}
                </div>
              ))}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
};
export default Plans;
