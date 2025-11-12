import "../styles/dashboard.css";

function Profile() {
  const user = {
    name: "John Doe",
    email: "john@example.com",
    joined: "March 2025",
  };

  return (
    <div className="page-container">
      <h2>User Profile</h2>
      <div className="profile-card">
        <p><strong>Name:</strong> {user.name}</p>
        <p><strong>Email:</strong> {user.email}</p>
        <p><strong>Joined:</strong> {user.joined}</p>
      </div>
    </div>
  );
}

export default Profile;
