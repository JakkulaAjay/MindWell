import React, { useState, useEffect } from "react";
import axios from "axios";

const Forums = () => {
  const [recommendedForums, setRecommendedForums] = useState([]);
  const [joinedForums, setJoinedForums] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [selectedForum, setSelectedForum] = useState(null);
  const [forumPosts, setForumPosts] = useState([]);
  const [newForum, setNewForum] = useState({ name: "", description: "" });
  const [newPost, setNewPost] = useState("");

  const userId = "USER_ID_FROM_AUTH"; // Replace with actual user ID

  useEffect(() => {
    fetchRecommendedForums();
    fetchJoinedForums();
  }, []);

  const fetchRecommendedForums = async () => {
    const { data } = await axios.get("/api/forums/recommended");
    setRecommendedForums(data);
  };

  const fetchJoinedForums = async () => {
    // Fetch user-specific forums from backend
    // This can be fetched from /api/users/:id/joinedForums
  };

  const handleSearch = async () => {
    const { data } = await axios.get(`/api/forums/search?name=${searchTerm}`);
    setSearchResults(data);
  };

  const handleCreateForum = async () => {
    const { data } = await axios.post("/api/forums/create", {
      ...newForum,
      userId,
    });
    setRecommendedForums([...recommendedForums, data]);
    setNewForum({ name: "", description: "" });
  };

  const handleJoinForum = async (forumId) => {
    await axios.post("/api/forums/join", { forumId, userId });
    fetchJoinedForums();
  };

  const fetchPosts = async (forumId) => {
    const { data } = await axios.get(`/api/forums/${forumId}/posts`);
    setForumPosts(data);
  };

  const handlePost = async () => {
    const { data } = await axios.post("/api/forums/post", {
      forumId: selectedForum._id,
      userId,
      content: newPost,
    });
    setForumPosts([...forumPosts, data]);
    setNewPost("");
  };

  return (
    <div style={{ display: "flex" }}>
      {/* Left Panel */}
      <div style={{ width: "20%", borderRight: "1px solid #ccc", padding: "10px" }}>
        <h3>My Forums</h3>
        {joinedForums.map((forum) => (
          <div key={forum._id} onClick={() => { setSelectedForum(forum); fetchPosts(forum._id); }}>
            {forum.name}
          </div>
        ))}
      </div>

      {/* Main Content */}
      <div style={{ width: "60%", padding: "10px" }}>
        {selectedForum ? (
          <>
            <h3>{selectedForum.name}</h3>
            <div>
              {forumPosts.map((post) => (
                <div key={post._id}>
                  <strong>{post.user.name}</strong>: {post.content}
                </div>
              ))}
            </div>
            <textarea value={newPost} onChange={(e) => setNewPost(e.target.value)} />
            <button onClick={handlePost}>Post</button>
          </>
        ) : (
          <>
            <h3>Recommended Forums</h3>
            {recommendedForums.map((forum) => (
              <div key={forum._id}>
                {forum.name} - {forum.description}
                <button onClick={() => handleJoinForum(forum._id)}>Join</button>
              </div>
            ))}

            <h3>Create a Forum</h3>
            <input
              type="text"
              placeholder="Forum Name"
              value={newForum.name}
              onChange={(e) => setNewForum({ ...newForum, name: e.target.value })}
            />
            <textarea
              placeholder="Forum Description"
              value={newForum.description}
              onChange={(e) => setNewForum({ ...newForum, description: e.target.value })}
            />
            <button onClick={handleCreateForum}>Create</button>
          </>
        )}
      </div>

      {/* Right Panel */}
      <div style={{ width: "20%", borderLeft: "1px solid #ccc", padding: "10px" }}>
        <h3>Search Forums</h3>
        <input
          type="text"
          placeholder="Search..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <button onClick={handleSearch}>Search</button>
        <div>
          {searchResults.map((forum) => (
            <div key={forum._id}>
              {forum.name}
              <button onClick={() => handleJoinForum(forum._id)}>Join</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Forums;
