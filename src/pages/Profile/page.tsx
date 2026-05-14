import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../../components/Navbar/page";
import Footer from "../../components/Footer/page";

function Profile() {
  const user = {
    name: "Jane Doe",
    email: "jane.doe@example.com",
    profilePic: "https://i.pravatar.cc/150?img=47",
    joinDate: "January 2026",
    orders: 1
  };

  return (
    <div className="flex flex-col min-h-screen bg-white dark:bg-gray-900 text-[#222] dark:text-white font-[Outfit,sans-serif] transition-colors duration-300">
      <Navbar />
      <main className="flex-1 px-[5%] py-10 flex justify-center">
        <div className="w-full max-w-2xl bg-[#f9f9f9] dark:bg-[#1a1a1a] p-8 rounded-lg shadow-md border border-[#f0f0f0] dark:border-[#333] transition-colors duration-300">
          <h1 className="font-['Playfair_Display',serif] text-3xl text-[#2c2c2c] dark:text-white mb-8 border-b border-gray-200 dark:border-gray-700 pb-4">
            My Profile
          </h1>

          <div className="flex flex-col md:flex-row items-center md:items-start gap-8">
            {/* Profile Picture */}
            <div className="flex-shrink-0">
              <img
                src={user.profilePic}
                alt="Profile"
                className="w-32 h-32 rounded-full object-cover shadow-sm border-2 border-[#d4af37]"
              />
            </div>

            {/* User Details */}
            <div className="flex-1 w-full">
              <div className="mb-4">
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">Full Name</p>
                <p className="text-lg font-semibold">{user.name}</p>
              </div>
              <div className="mb-4">
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">Email Address</p>
                <p className="text-lg font-semibold">{user.email}</p>
              </div>
              <div className="mb-6">
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">Member Since</p>
                <p className="text-lg font-semibold">{user.joinDate || "N/A"}</p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-4 mt-8">
                <button className="bg-[#2c2c2c] hover:bg-[#d4af37] dark:bg-[#d4af37] dark:hover:bg-[#c79624] text-white px-6 py-2 rounded transition-colors duration-300 font-semibold">
                  Edit Profile
                </button>
                <button
                  onClick={() => {
                    localStorage.removeItem("authUser");
                    window.location.reload();
                  }}
                  className="border border-red-500 text-red-500 hover:bg-red-500 hover:text-white px-6 py-2 rounded transition-colors duration-300 font-semibold"
                >
                  Logout
                </button>
              </div>
            </div>
          </div>

          {/* Additional Sections */}
          <div className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-700">
            <h2 className="font-['Playfair_Display',serif] text-2xl text-[#2c2c2c] dark:text-white mb-6">
              Recent Orders
            </h2>
            {user.orders > 0 ? (
              <div className="bg-white dark:bg-gray-800 p-6 rounded-lg border border-gray-200 dark:border-gray-700 shadow-sm">
                <div className="flex justify-between items-center border-b border-gray-100 dark:border-gray-700 pb-4 mb-4">
                  <div>
                    <span className="font-semibold block text-lg">Order #1029</span>
                    <span className="text-sm text-gray-500 dark:text-gray-400">Placed on Nov 14, 2026</span>
                  </div>
                  <span className="bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 px-3 py-1 rounded-full text-sm font-semibold">
                    Delivered
                  </span>
                </div>
                <div className="flex items-center gap-4">
                  <img src="/images/product1.png" alt="Product" className="w-16 h-16 object-cover rounded-md" />
                  <div>
                    <p className="font-semibold">Midnight Noir</p>
                    <p className="text-gray-500 dark:text-gray-400 text-sm">Qty: 1 • $250.00</p>
                  </div>
                </div>
              </div>
            ) : (
              <p className="text-gray-500 dark:text-gray-400">You haven't placed any orders yet.</p>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default Profile;
