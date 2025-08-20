import React from 'react';
import { useNavigate } from 'react-router-dom';

const Home: React.FC = () => {
    const navigate = useNavigate();

    const goToAnalyzePage = () => {
        navigate('/analyse');
    };

    return (
        <div className="flex justify-center items-center h-screen">
            <button
                className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
                onClick={goToAnalyzePage}
            >
                Go to Analyse
            </button>
        </div>
    );
};

export default Home;
