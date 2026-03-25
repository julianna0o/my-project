export default function Admin() {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Admin Page</h1>
      <h3>Welcome Admin: {user.username}</h3>

      <p>Quản lý nhân viên, KPI, chấm công...</p>
    </div>
  );
}