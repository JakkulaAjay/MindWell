import React, { useState, useEffect } from "react";
import axios from "axios";
import "../styles/forums.css";

const mockRecommendedForums = [
  { _id: "1", name: "Technology", description: "All things tech" },
  { _id: "2", name: "Health & Wellness", description: "Discuss health topics" },
  { _id: "3", name: "Programming", description: "Talk about coding" },
];

const mockJoinedForums = [
  { _id: "1", name: "Technology", description: "All things tech" },
];

const mockPosts = [
  {
    _id: "101",
    user: { name: "John Doe" },
    content: "This is a great forum for tech enthusiasts!",
  },
  {
    _id: "102",
    user: { name: "Jane Smith" },
    content: "Let's talk about the latest gadgets!",
  },
];

const mockSearchResults = [
  { _id: "2", name: "Health & Wellness", description: "Discuss health topics" },
  { _id: "3", name: "Programming", description: "Talk about coding" },
];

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
    setRecommendedForums(mockRecommendedForums);
  };

  const fetchJoinedForums = async () => {
    setJoinedForums(mockJoinedForums);
  };

  const handleCreateForum = async () => {
    const newForumData = { ...newForum, _id: Date.now().toString() };
    setRecommendedForums([...recommendedForums, newForumData]);
    setNewForum({ name: "", description: "" });
  };

  const handleJoinForum = async (forumId) => {
    const forum = mockRecommendedForums.find((forum) => forum._id === forumId);
    setJoinedForums([...joinedForums, forum]);
  };

  const fetchPosts = async (forumId) => {
    setForumPosts(mockPosts);
  };

  const handlePost = async () => {
    const newPostData = {
      _id: Date.now().toString(),
      user: { name: "User" },
      content: newPost,
    };
    setForumPosts([...forumPosts, newPostData]);
    setNewPost("");
  };

  const handleSearch = async () => {
    const results = mockSearchResults.filter((forum) =>
      forum.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setSearchResults(results);
  };

  return (
    <div className="forums-container">
      <div className="left-panel">
        <h3>My Forums</h3>
        {joinedForums.map((forum) => (
          <div
            key={forum._id}
            className="forum-item"
            onClick={() => {
              setSelectedForum(forum);
              fetchPosts(forum._id);
            }}
          >
            {forum.name}
          </div>
        ))}
      </div>

      <div className="main-content">
        {selectedForum ? (
          <>
            <h3>{selectedForum.name}</h3>
            <div className="posts">
              {forumPosts.map((post) => (
                <div key={post._id} className="post-item">
                  <strong>{post.user.name}</strong>: {post.content}
                </div>
              ))}
            </div>
            <textarea
              className="post-input"
              value={newPost}
              onChange={(e) => setNewPost(e.target.value)}
              placeholder="Write a post..."
            />
            <button className="post-button" onClick={handlePost}>
              Post
            </button>
          </>
        ) : (
          <>
            <h3>Recommended Forums</h3>
            {recommendedForums.map((forum) => (
              <div key={forum._id} className="forum-item">
                {forum.name} - {forum.description}
                <button
                  className="join-button"
                  onClick={() => handleJoinForum(forum._id)}
                >
                  Join
                </button>
              </div>
            ))}

            <h3>Create a Forum</h3>
            <input
              className="input-field"
              type="text"
              placeholder="Forum Name"
              value={newForum.name}
              onChange={(e) =>
                setNewForum({ ...newForum, name: e.target.value })
              }
            />
            <textarea
              className="input-field"
              placeholder="Forum Description"
              value={newForum.description}
              onChange={(e) =>
                setNewForum({ ...newForum, description: e.target.value })
              }
            />
            <button className="create-button" onClick={handleCreateForum}>
              Create
            </button>
          </>
        )}
      </div>

      <div className="right-panel">
        <h3>Search Forums</h3>
        <input
          className="input-field"
          type="text"
          placeholder="Search..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <button className="search-button" onClick={handleSearch}>
          Search
        </button>
        <div className="search-results">
          {searchResults.map((forum) => (
            <div key={forum._id} className="forum-item">
              {forum.name}
              <button
                className="join-button"
                onClick={() => handleJoinForum(forum._id)}
              >
                Join
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Forums;