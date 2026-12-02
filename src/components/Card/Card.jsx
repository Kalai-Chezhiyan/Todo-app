import { Cancel, RightArrow } from "../../assets/Assets";
import { formatTimestampForInput } from "../../utils/constants";

export default function EventCard(props) {
  return (
    <div
      className={`w-full h-18 rounded-2xl ${props.color} text-black font-bold text-[16px] flex items-center p-3 font-serif`}
    >
      <div
        className={`rounded-4xl bg-blend-darken ${props.colorI} w-10 h-10 top-4 left-3 flex items-center justify-center`}
      >
        {props.icon}
      </div>
      <div className="ml-3">
        <div>{props.title}</div>
        <div className="text-sm text-gray-600  ">{props.count}</div>
      </div>
    </div>
  );
}

export const TaskCard = (props) => {
  return (
    <div className="border border-black border-b-8 border-b-black rounded-2xl w-full  p-3 flex justify-between items-center">
      <div onClick={props.onEditTask}>
        <div className="font-serif font-bold text-2xl capitalize">
          {props.data.title}
        </div>
        <div className="text-sm text-gray-500">{props.data.detail}</div>
        <div className="font-bold">
          {formatTimestampForInput(props.data.timestamp)}
        </div>
      </div>
      <div className="flex gap-4 items-center ">
        <div
          className="flex justify-center items-center "
          onClick={props.onDeleteTask}
        >
          <Cancel />
        </div>
        <div onClick={props.onCompleteTask}>{props.select}</div>
      </div>
    </div>
  );
};

export const ProfileCard = (props) => {
  return (
    <div
      className="border w-full h-18 flex justify-between items-center rounded-2xl p-4"
      onClick={props.event}
    >
      <div className="flex gap-3 ">
        <div className="w-10 h-10 bg-gray-200 flex items-center justify-center rounded-lg">
          {props.icon}
        </div>
        <div className="flex items-center"> {props.name}</div>
      </div>
      <div>
        <RightArrow />
      </div>
    </div>
  );
};
