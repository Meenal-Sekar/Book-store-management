import Navbar from "../components/Navbar";

const Dashboard = () => {
  const user = JSON.parse(
    localStorage.getItem("user")
  );

  return (
    <>
      <Navbar />

      <div className="p-5">
        <h1 className="text-3xl">
          Welcome {user?.name}
        </h1>

        <h2 className="mt-3">
          Role :
          {user?.role}
        </h2>
      </div>
    </>
  );
};

export default Dashboard;