const uploadImage = async (imageFile: string | Blob) => {
    const formData = new FormData();
    formData.append('file', imageFile);

    try {
        const response = await fetch('/api/upload', {
            method: 'POST',
            body: formData,
        });
        if (!response.ok) {
            throw new Error(`Server error: ${response.status}`);
        }
        return await response.json(); // Change this line to handle JSON response
    } catch (error) {
        throw new Error('Failed to upload image');
    }
};

export default uploadImage;
