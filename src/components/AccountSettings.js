import React from "react";

function AccountSettings() {
  return (
    <div>
      <h2>Account Settings</h2>
      <div className="profile-card">
        <img
          src="https://i.pravatar.cc/150?img=3"
          alt="profile"
          className="profile-img"
        />
        <div>
          <h3>Marry Doe</h3>
          <p>Marry@gmail.com</p>
          <p>
            Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr,
            Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore
            Magna Aliquyam Erat, Sed Diam
          </p>
        </div>
      </div>
    </div>
  );
}

export default AccountSettings;


