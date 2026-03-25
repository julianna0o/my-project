import axios from "axios";
import { useEffect, useState } from "react";

function Dashboard() {
  const user = JSON.parse(localStorage.getItem("user"));

  const [time, setTime] = useState(new Date());
  const [checkedIn, setCheckedIn] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const checkIn = async () => {
    await axios.post("http://localhost:5000/checkin", {
      user_id: user.user_id,
    });
    setCheckedIn(true);
  };

  const checkOut = async () => {
    await axios.post("http://localhost:5000/checkout", {
      user_id: user.user_id,
    });
    setCheckedIn(false);
  };

  return (
    <div style={{ background: "#f5f7fb", minHeight: "100vh", padding: "40px" }}>
      <div style={{ maxWidth: "900px", margin: "auto" }}>

        {/* TITLE */}
        <h1 style={{ textAlign: "center" }}>
          Employee Attendance System
        </h1>
        <p style={{ textAlign: "center", color: "#666" }}>
          Track your work hours and attendance
        </p>

        {/* CARD */}
        <div style={{
          background: "#fff",
          borderRadius: "12px",
          padding: "20px",
          marginTop: "20px",
          boxShadow: "0 5px 20px rgba(0,0,0,0.1)"
        }}>

          {/* EMPLOYEE INFO */}
          <h3>👤 Employee Information</h3>
          <div style={{
            display: "flex",
            justifyContent: "space-between",
            marginTop: "10px"
          }}>
            <div>
              <p><b>Name</b><br />{user.full_name}</p>
              <p><b>Department</b><br />Engineering</p>
            </div>
            <div>
              <p><b>Employee ID</b><br />EMP-{user.user_id}</p>
              <p><b>Position</b><br />Staff</p>
            </div>
          </div>

          {/* STATUS */}
          <div style={{ marginTop: "20px" }}>
            <h3>🕒 Current Status</h3>
            <span style={{
              background: checkedIn ? "#4caf50" : "#ccc",
              color: "white",
              padding: "5px 10px",
              borderRadius: "10px",
              fontSize: "12px"
            }}>
              {checkedIn ? "Checked In" : "Not Checked In"}
            </span>
          </div>

          {/* CLOCK */}
          <div style={{
            marginTop: "20px",
            padding: "30px",
            borderRadius: "12px",
            background: "linear-gradient(90deg, #4facfe, #6a5acd)",
            color: "white",
            textAlign: "center",
            fontSize: "36px",
            fontWeight: "bold"
          }}>
            {time.toLocaleTimeString()}
          </div>

          {/* TIME INFO */}
          <div style={{
            display: "flex",
            justifyContent: "space-between",
            marginTop: "15px",
            background: "#f0f2f5",
            padding: "10px",
            borderRadius: "10px"
          }}>
            <div>
              <p style={{ margin: 0 }}>Check-in Time</p>
              <b>09:00 AM</b>
            </div>
            <div>
              <p style={{ margin: 0 }}>Duration</p>
              <b>5h 45m</b>
            </div>
          </div>

          {/* BUTTON */}
          <button
            onClick={checkedIn ? checkOut : checkIn}
            style={{
              marginTop: "20px",
              width: "100%",
              padding: "15px",
              border: "none",
              borderRadius: "10px",
              color: "white",
              fontSize: "16px",
              cursor: "pointer",
              background: checkedIn
                ? "#f44336"
                : "#4caf50"
            }}
          >
            {checkedIn ? "Check Out" : "Check In"}
          </button>
        </div>

        {/* HISTORY TABLE */}
        <div style={{
          marginTop: "30px",
          background: "#fff",
          padding: "20px",
          borderRadius: "12px",
          boxShadow: "0 5px 20px rgba(0,0,0,0.1)"
        }}>
          <h3>📅 Attendance History</h3>

          <table style={{ width: "100%", marginTop: "10px" }}>
            <thead>
              <tr style={{ textAlign: "left", color: "#777" }}>
                <th>Date</th>
                <th>Check In</th>
                <th>Check Out</th>
                <th>Duration</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td>8/3/2026</td>
                <td>09:00 AM</td>
                <td>-</td>
                <td>-</td>
                <td style={{ color: "blue" }}>In Progress</td>
              </tr>
              <tr>
                <td>7/3/2026</td>
                <td>09:15 AM</td>
                <td>06:30 PM</td>
                <td>9h 15m</td>
                <td>Completed</td>
              </tr>
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
}

export default Dashboard;