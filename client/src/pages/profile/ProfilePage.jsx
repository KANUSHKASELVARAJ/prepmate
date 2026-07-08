import MainLayout from "../../components/layout/MainLayout";

import ProfileHeader from "../../components/profile/ProfileHeader";
import ProfileCard from "../../components/profile/ProfileCard";
import ProfileStats from "../../components/profile/ProfileStats";
import ActivityCard from "../../components/profile/ActivityCard";

function ProfilePage() {
  return (
      <MainLayout>

        <div className="mt-8">
          <ProfileHeader />
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mt-8">

          <div>
            <ProfileCard />
          </div>

          <div className="lg:col-span-2">
            <ProfileStats />
          </div>

        </div>

        <div className="mt-8">
          <ActivityCard />
        </div>

        </MainLayout>
  );
}

export default ProfilePage;