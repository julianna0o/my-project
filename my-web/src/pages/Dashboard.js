import axios from "axios";

export default function Dashboard() {
  const user = JSON.parse(localStorage.getItem("user"));

  const checkIn = async () => {
    await axios.post("http://localhost:5000/checkin", {
      user_id: user.id,
    });
    alert("Đã check-in");
  };

  const checkOut = async () => {
    await axios.post("http://localhost:5000/checkout", {
      user_id: user.id,
    });
    alert("Đã check-out");
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Dashboard</h1>
      <h3>Welcome {user.username}</h3>

      <button onClick={checkIn}>Check In</button>
      <br /><br />
      <button onClick={checkOut}>Check Out</button>
    </div>
  );
}