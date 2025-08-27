import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

const BackButton: React.FC = () => {
  const navigate = useNavigate();

  return (
    <button onClick={() => navigate(-1)} className="btn-back mb-6">
      <ArrowLeft size={20} />
      Back
    </button>
  );
};

export default BackButton;