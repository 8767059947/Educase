import React from 'react';
import Container from '../components/Container';
import ProfileAvatar from '../components/ProfileAvatar';

const ProfilePage = () => {
  return (
    <Container className="p-0">
      <header className="px-6 pt-6 pb-5">
        <h1 className="text-2xl font-bold text-black">Account Settings</h1>
      </header>
      <hr className="border-t-2 border-dotted border-gray-300"/>
      <br />

      <main className="px-6">
        <section className="flex items-center gap-x-4 mb-6">
          <ProfileAvatar />
          <div>
            <h2 className="text-lg font-bold">Marry Doe</h2>
            <p className="text-sm text-gray-500">Marry@Gmail.Com</p>
          </div>
        </section>

        <p className="text-gray-600 mb-6">
          Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat, Sed Diam
        </p>

        <hr className="border-t-2 border-dotted border-gray-300"/>
      </main>
    </Container>
  );
};

export default ProfilePage;