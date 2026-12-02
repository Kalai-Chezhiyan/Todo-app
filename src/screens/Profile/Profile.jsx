import { useNavigate } from "react-router-dom";
import { Cancel, LogOutIcon, ProfileImage } from "../../assets/Assets";
import { ProfileCard } from "../../components/Card/Card";

export default function Profile(props) {
  const navigate = useNavigate();
  const onGoing = props.tasks.filter(
    (data) => data.status === "onGoing",
  ).length;
  const completed = props.tasks.filter(
    (data) => data.status === "completed",
  ).length;
  const handleLogOut = () => {
    localStorage.setItem("isLoggedIn", "false");
    props.setIsLoggedIn(false); // <-- Update React state!

    navigate("/Register");
  };
  return (
    <div className="w-full h-full p-5 py-8 font-serif">
      <div className="flex justify-end">
        <div
          className="flex justify-center items-center w-10 h-10 bg-gray-200 rounded-lg"
          onClick={() => navigate("/")}
        >
          <Cancel />
        </div>
      </div>
      <div className="flex justify-between items-center">
        <div>
          <div className="flex justify-center">{onGoing}</div>
          <div>On Going Tasks</div>
        </div>
        <div>
          <ProfileImage width="140" height="140" stroke="0.5" color="grey" />
        </div>
        <div>
          <div className="flex justify-center">{completed}</div>
          <div>Completed Tasks</div>
        </div>
      </div>
      <div className="flex flex-col justify-center items-center py-3 gap-y-4">
        <div>NAME</div>
        <div>WORKING</div>
        <div>
          <button>EDITPROFILE</button>
        </div>
      </div>
      <ProfileCard
        event={handleLogOut}
        icon={<LogOutIcon />}
        name={"LOG OUT"}
      />
    </div>
  );
}
