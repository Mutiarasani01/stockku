import { auth } from "../firebase";
import { FaUserCircle } from "react-icons/fa";
import "../styles/Profile.css";

function Profile() {

  const user = auth.currentUser;

  return (

    <div className="profile-page">

      <div className="profile-card">

        {
          user?.photoURL ?

          <img
            src={user.photoURL}
            alt="profile"
            className="profile-avatar"
          />

          :

          <FaUserCircle className="default-avatar"/>

        }

        <h2>

          {user?.displayName || "Pemilik UMKM"}

        </h2>

        <p>

          {user?.email}

        </p>

        <span className="profile-role">

          Pemilik UMKM

        </span>

      </div>

    </div>

  );

}

export default Profile;