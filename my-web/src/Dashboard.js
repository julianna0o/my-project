import axios from "axios";

function Dashboard() {
  const user = JSON.parse(localStorage.getItem("user"));

  const checkIn = async () => {
    console.log("👉 USER:", user);
    console.log("👉 SEND BODY:", { user_id: user.user_id });

    try {
      await axios.post("http://localhost:5000/checkin", {
        user_id: user.user_id, // ❗ PHẢI CÓ
      });

      alert("Check-in OK");
    } catch (err) {
      console.log("❌ ERROR:", err.response?.data);
      alert(err.response?.data?.message);
    }
  };

  return (
    <div style={{ padding: 50 }}>
      <button onClick={checkIn}>Check In</button>
    </div>
  );
}

export default Dashboard;