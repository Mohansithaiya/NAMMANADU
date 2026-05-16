import "./Profile.css";

function Profile() {

  const user = JSON.parse(
    localStorage.getItem("user")
  );

  return (

    <div className="profile-page">

      <h1 className="profile-title">
        Citizen Profile
      </h1>

      <div className="profile-card">

        <div className="profile-avatar">
          {user?.name?.charAt(0)}
        </div>

        <div className="profile-info">

          <h3>Full Name</h3>
          <p>{user?.name}</p>

          <h3>Email Address</h3>
          <p>{user?.email}</p>

          <h3>Role</h3>
          <p>{user?.role}</p>

          <h3>Platform</h3>
          <p>NAMMANADU Smart Governance</p>

        </div>

      </div>

    </div>

  );
}

export default Profile;