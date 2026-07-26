import { useState } from "react";

import MainLayout from "../../components/layout/MainLayout";

import ProfileHeader from "../../components/profile/ProfileHeader";
import ProfileCard from "../../components/profile/ProfileCard";
import ProfileStats from "../../components/profile/ProfileStats";
import EditProfileModal from "../../components/profile/EditProfileModal";

function ProfilePage() {

  const [openModal, setOpenModal] = useState(false);

  const [refresh, setRefresh] = useState(false);

  return (
    <MainLayout>

      <div className="mt-8">
        <ProfileHeader
          onEdit={() => setOpenModal(true)}
        />
      </div>

      <div className="grid gap-8 mt-8 lg:grid-cols-3">

        <ProfileCard refresh={refresh} />

        <div className="lg:col-span-2">

          <ProfileStats refresh={refresh} />

        </div>

      </div>

      <EditProfileModal
        open={openModal}
        onClose={() => setOpenModal(false)}
        onUpdated={() => setRefresh(!refresh)}
      />

    </MainLayout>
  );
}

export default ProfilePage;