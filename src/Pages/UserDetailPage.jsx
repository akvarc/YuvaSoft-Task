import Loading from "../UI/Loading";
import Post from "../component/Post";
import UserDetails from "../component/UserDetails";

const UserDetailPage = () => {
  return (
    <div className="p-4 sm:p-6 lg:p-10 bg-gray-50 min-h-screen">
      <UserDetails />
      <Post />
    </div>
  );
};

export default UserDetailPage;
