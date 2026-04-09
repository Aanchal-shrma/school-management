const Profile = () => {
  return (
    <div>
      {/* Header with padding */}
      <div className="p-4">
        <h2 className="font-semibold">Account Settings</h2>
      </div>

      {/* FULL WIDTH GRAY SECTION */}
      <div className="bg-gray-100 w-full p-6">
        <div className="flex gap-4 mb-4">
          <img
            src="media/images/team.jpg"
            alt="profile"
            className="rounded-full w-10"
          />
          <div>
            <h3 className="font-medium">Marry Doe</h3>
            <p className="text-sm text-gray-500">
              marrydoe@gmail.com
            </p>
          </div>
        </div>

        <p className="text-sm text-gray-500">
          Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam
          Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam
          Erat, Sed Diam
        </p>
      </div>
    </div>
  );
};

export default Profile;