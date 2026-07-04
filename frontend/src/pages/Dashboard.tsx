import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import StatCard from "../components/StatCard";

export default function Dashboard() {
  return (
    <div
      style={{
        display: "flex",
      }}
    >
      <Sidebar />

      <div
        style={{
          flex: 1,
        }}
      >
        <Navbar />

        <div
          style={{
            backgroundColor: "#f3f4f6",
            minHeight: "100vh",
            padding: "30px",
          }}
        >
          <h1>Welcome Sai 👋</h1>

          <br />

          <div
            style={{
              display: "flex",
              gap: "20px",
            }}
          >
            <StatCard
              title="Threats Today"
              value={27}
            />

            <StatCard
              title="Critical Alerts"
              value={4}
            />

            <StatCard
              title="Protected Devices"
              value={152}
            />
          </div>
        </div>
      </div>
    </div>
  );
}