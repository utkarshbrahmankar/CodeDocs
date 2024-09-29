/* eslint-disable no-unused-vars */
import { useNavigate } from 'react-router-dom';

function Home() {
  const navigate = useNavigate();

  const handleUploadClick = () => {
    navigate('/upload');
  };
  const handleCollaboration = () => {
    navigate('/collab');
  };

  return (
    <div>
      <h1>Welcome to Home</h1>
      <button onClick={handleCollaboration}>Go to Collaboration</button>
      <button onClick={handleUploadClick}>Go to Code Uploader</button>
    </div>
  );
}

export default Home;