import React from 'react';

interface ImageZoomModalProps {
    image: string;
    onClose: () => void;
}

const ImageZoomModal: React.FC<ImageZoomModalProps> = ({ image, onClose }) => {
    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50" onClick={onClose}>
    <div className="modal-content bg-white p-4 rounded-lg shadow-lg">
    <div className="modal-header flex justify-between items-center mb-4">
    <h2 className="text-xl font-semibold">Image Zoom</h2>
    <button className="text-black" onClick={onClose}>X</button>
        </div>
        <div className="modal-body">
    <img src={image} alt="Zoomed" className="max-w-full h-auto"/>
        </div>
        </div>
        </div>
);
};

export default ImageZoomModal;
