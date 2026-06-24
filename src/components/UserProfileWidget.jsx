import { UserRound } from "lucide-react";
import { useStore } from "../store/useStore.js";

export default function UserProfileWidget() {
  const user = useStore((state) => state.user);
  const categories = useStore((state) => state.categories);

  return (
    <section className="widget profile-widget">
      <div className="avatar"><UserRound size={40} /></div>
      <div>
        <p className="eyebrow">Profile</p>
        <h2>{user.name}</h2>
        <p>@{user.username}</p>
        <p>{user.email}</p>
        <p>{user.mobile}</p>
        <div className="chip-row">
          {categories.map((category) => <span className="chip" key={category}>{category}</span>)}
        </div>
      </div>
    </section>
  );
}
