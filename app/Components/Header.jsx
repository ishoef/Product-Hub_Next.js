import Image from "next/image";
import { auth } from "../../../auth"; // server-only

const Header = async () => {
  const session = await auth(); // ✅ allowed, runs on server

  return (
    <div className="mt-20">
      {session ? (
        <>
          <p>Welcome, {session.user?.name}</p>
          {session.user?.image && (
            <Image
              src={session.user.image}
              alt="Profile picture"
              className="rounded-full"
              width={30}
              height={30}
            />
          )}
        </>
      ) : (
        <p>You are not signed in</p>
      )}
    </div>
  );
};

export default Header;
