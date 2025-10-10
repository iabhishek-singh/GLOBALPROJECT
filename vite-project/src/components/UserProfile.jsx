import React, { useEffect, useState } from "react";
import axios from "axios";

export default function UserProfile({ userId, currentUserId }) {
  const [user, setUser] = useState(null);
  const [posts, setPosts] = useState([]);
  const [isFollowing, setIsFollowing] = useState(false);

  useEffect(() => {
    fetchUserData();
    fetchUserPosts();
  }, [userId]);

  async function fetchUserData() {
    try {
      const res = await axios.get(`http://localhost:5000/api/users/${userId}`);
      setUser(res.data);
      // Check if current user already follows
      setIsFollowing(res.data.followers.includes(currentUserId));
    } catch (error) {
      console.error("Error fetching user data:", error);
    }
  }

  async function fetchUserPosts() {
    try {
      const res = await axios.get(`http://localhost:5000/api/posts/user/${userId}`);
      setPosts(res.data);
    } catch (error) {
      console.error("Error fetching user posts:", error);
    }
  }

  async function handleFollow() {
    try {
      if (isFollowing) {
        await axios.put(`http://localhost:5000/api/users/${userId}/unfollow`, {
          userId: currentUserId,
        });
      } else {
        await axios.put(`http://localhost:5000/api/users/${userId}/follow`, {
          userId: currentUserId,
        });
      }
      setIsFollowing(!isFollowing);
      fetchUserData();
    } catch (error) {
      console.error("Error updating follow status:", error);
    }
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-600 text-xl">
        Loading user profile...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-purple-100 p-6 flex flex-col items-center">
      {/* Profile Header */}
      <div className="bg-white rounded-2xl shadow-lg w-full max-w-3xl p-6 mb-8 text-center">
        <div className="flex flex-col items-center">
          <img
            src={user.profilePic || "/default-avatar.png"}
            alt="Profile"
            className="w-32 h-32 rounded-full object-cover border-4 border-blue-500 mb-4"
          />
          <h2 className="text-3xl font-semibold text-gray-800">{user.username}</h2>
          <p className="text-gray-500 mb-4">{user.email}</p>

          <div className="flex gap-6 text-gray-700 text-lg mb-4">
            <p>
              <span className="font-semibold">{user.followers.length}</span> Followers
            </p>
            <p>
              <span className="font-semibold">{user.following.length}</span> Following
            </p>
          </div>

          {currentUserId !== userId && (
            <button
              onClick={handleFollow}
              className={`px-6 py-2 rounded-full font-semibold text-white transition duration-300 ${
                isFollowing ? "bg-red-500 hover:bg-red-600" : "bg-blue-600 hover:bg-blue-700"
              }`}
            >
              {isFollowing ? "Unfollow" : "Follow"}
            </button>
          )}
        </div>
      </div>

      {/* User Posts */}
      <div className="w-full max-w-5xl">
        <h3 className="text-2xl font-semibold mb-4 text-gray-800">
          {user.username}'s Posts
        </h3>
        {posts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {posts.map((post) => (
              <div
                key={post._id}
                className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition"
              >
                {post.image && (
                  <img
                    src={post.image}
                    alt="Post"
                    className="w-full h-48 object-cover"
                  />
                )}
                <div className="p-4">
                  <h4 className="font-semibold text-gray-800 mb-2">{post.title}</h4>
                  <p className="text-gray-600 text-sm">{post.caption}</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-600 text-center mt-8">No posts yet.</p>
        )}
      </div>
    </div>
  );
}
