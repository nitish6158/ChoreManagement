// utils/fileUpload.ts

export const fileUpload = async (file: any) => {
    const formData = new FormData();
    formData.append('file', {
      uri: file.uri,
      name: file.fileName,
      type: file.type,
    });
  
    const response = await fetch('http://72.167.33.207:4000/api/v1/authController/uploadPost', {
      method: 'POST',
      body: formData,
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  
    if (!response.ok) {
      throw new Error('Upload failed');
    }
  
    return await response.json();
  };
  