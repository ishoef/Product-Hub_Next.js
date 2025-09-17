import { auth } from "../../../auth";

const Header = async () => {
  const session = await auth(); // runs on the server
  console.log(session);
  return (
    <div>
      {session ? (
        <p>Welcome, {session.user?.name}</p>
      ) : (
        <p>You are not signed in</p>
      )}
    </div>
  );
};

export default Header;
