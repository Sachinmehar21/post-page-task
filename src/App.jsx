import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchPosts, setCurrentPage, removePost } from "./Store/features/posts/postSlice";
import './App.css';

const App = () => {
  const dispatch = useDispatch();
  const { posts, loading, currentPage, removedPostIds } = useSelector(state => state.posts);

  // Load posts when component mounts
  useEffect(() => {
    dispatch(fetchPosts());
  }, [dispatch]);

  // Posts per page
  const postsPerPage = 6;
  
  // Filter out removed posts
  const availablePosts = posts.filter(post => !removedPostIds.includes(post.id));

  // Calculate pagination values
  const totalPages = Math.ceil(availablePosts.length / postsPerPage);
  const startIndex = (currentPage - 1) * postsPerPage;
  const currentPosts = availablePosts.slice(startIndex, startIndex + postsPerPage);

  // Handle removing a post
  const handleRemovePost = (id) => {
    dispatch(removePost(id));
  };

  // Show loading state
  if (loading) {
    return <div className="loading-container">Loading...</div>;
  }

  return (
    <div>
      <h1>Posts</h1>
      
      {/* Posts Grid */}
      <div className="posts-container">
        {currentPosts.map((post) => (
          <div key={post.id} className="card">
            <button 
              className="remove-btn" 
              onClick={() => handleRemovePost(post.id)}
            >
              ×
            </button>
            <h3>{post.title}</h3>
            <p>{post.body}</p>
          </div>
        ))}
      </div>

      {/* Simple Pagination */}
      <div className="pagination">
        <button 
          disabled={currentPage === 1} 
          onClick={() => dispatch(setCurrentPage(currentPage - 1))}
        >
          Previous
        </button>
        
        <span>Page {currentPage} of {totalPages || 1}</span>
        
        <button 
          disabled={currentPage === totalPages || totalPages === 0} 
          onClick={() => dispatch(setCurrentPage(currentPage + 1))}
        >
          Next
        </button>
      </div>
    </div>
  )
};
 
export default App;