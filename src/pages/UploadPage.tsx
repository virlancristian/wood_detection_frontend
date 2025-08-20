import React, { useState, ChangeEvent } from 'react';
import ImageZoomModal from '../components/ImageZoomModal';

const UploadPage: React.FC = () => {
    const [image, setImage] = useState<string | null>(null);
    const [image2, setImage2] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [detectionInfo, setDetectionInfo] = useState<{
        total_covered_percentage: any,
        total_detections: number,
        types: Record<string, number>
    }[]>([]);
    const [matchesFound, setMatchesFound] = useState<boolean>(false);
    const [isZoomed, setIsZoomed] = useState<boolean>(false);

    const handleUpload = async (file1: File, file2: File) => {
        const formData = new FormData();
        formData.append('file1', file1);
        formData.append('file2', file2);
        setIsLoading(true);
        try {
            const response = await fetch('http://localhost:5000/api/upload', {
                method: 'POST',
                body: formData,
            });
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const responseData = await response.json();
            console.log(responseData);
            setImage(responseData.image1.annotated_image);
            setImage2(responseData.image2.annotated_image);
            setDetectionInfo([responseData.image1.detection_summary, responseData.image2.detection_summary]);
            setMatchesFound(responseData.matching_detections.length > 0);
        } catch (error: any) {
            console.error(error);
            alert(error?.message);
        } finally {
            setIsLoading(false);
        }
    };

    const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
        if (event.target.files && event.target.files.length > 0) {
            if(event.target.files.length < 2) {
                alert("Please provide 2 images!");
            }
            handleUpload(event.target.files[0], event.target.files[1]);
        }
    };

    const toggleZoom = () => setIsZoomed(!isZoomed);

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
            <h1 className="text-3xl font-semibold mb-8 text-gray-800">Wood Imperfection Detector</h1>
            <div className="flex w-4/5 bg-white shadow-xl rounded-lg overflow-hidden">
                <div className="w-1/2 p-8 flex flex-col">
                    <label htmlFor="dropzone-file"
                           className="flex-1 flex flex-col items-center justify-center border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-200">
                        <img src="/images/upload.gif" alt="Upload" className="w-10 h-10 mb-5"/>
                        <p className="mb-2 text-lg text-gray-600">Click to upload or drag and drop</p>
                        <p className="text-sm text-gray-500">SVG, PNG, JPG, GIF</p>
                        <input id="dropzone-file" type="file" accept="image/*" className="hidden" multiple
                               onChange={handleFileChange}/>
                    </label>
                </div>
                <div className="w-1/2 p-8 bg-gray-50">
                    {isLoading ? (
                        <p className="text-center text-gray-600">Loading...</p>
                    ) : image ? (
                        <>
                            <img src={`data:image/jpeg;base64,${image}`} alt="Annotated"
                                 className="max-w-full h-auto rounded-lg shadow-md cursor-pointer"
                                 onClick={toggleZoom}/>
                                 {detectionInfo && (
                                <div className="mt-6">
                                    <p className="text-lg text-gray-700">Total
                                        Detections: {detectionInfo[0].total_detections}</p>
                                    <p className="text-lg text-gray-700">Total Covered
                                        Percentage: {detectionInfo[0].total_covered_percentage.toFixed(2)}%</p>
                                    <p className="text-lg text-gray-700">Types:</p>
                                    <ul className="list-disc pl-5">
                                        {Object.entries(detectionInfo[0].types).map(([type, count]) => (
                                            <li key={type}
                                                className="text-gray-600">{type}: {count} ({((count / detectionInfo[0].total_detections) * 100).toFixed(2)}%)</li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                                 <img src={`data:image/jpeg;base64,${image2}`} alt="Annotated"
                                 className="max-w-full h-auto rounded-lg shadow-md cursor-pointer"
                                 onClick={toggleZoom}/>
                            {detectionInfo && (
                                <div className="mt-6">
                                    <p className="text-lg text-gray-700">Total
                                        Detections: {detectionInfo[1].total_detections}</p>
                                    <p className="text-lg text-gray-700">Total Covered
                                        Percentage: {detectionInfo[1].total_covered_percentage.toFixed(2)}%</p>
                                    <p className="text-lg text-gray-700">Types:</p>
                                    <ul className="list-disc pl-5">
                                        {Object.entries(detectionInfo[1].types).map(([type, count]) => (
                                            <li key={type}
                                                className="text-gray-600">{type}: {count} ({((count / detectionInfo[0].total_detections) * 100).toFixed(2)}%)</li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                            {
                                matchesFound && <p className='text-red-500 font-semibold'>Matching knots between images found!</p>
                            }
                        </>
                    ) : (
                        <p className="text-center text-gray-600">No image uploaded.</p>
                    )}
                </div>
            </div>
            {isZoomed && image && <ImageZoomModal image={`data:image/jpeg;base64,${image}`} onClose={toggleZoom}/>}
        </div>
    );
}
export default UploadPage;
