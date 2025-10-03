import React, { useState } from 'react';
import { useDropzone } from 'react-dropzone';
import api from '../api';

export default function FileDropZone({ modelId, onUploadComplete }) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');

  const onDrop = async (acceptedFiles) => {
    setUploading(true);
    setError('');
    const formData = new FormData();
    acceptedFiles.forEach(file => formData.append('files', file));
    try {
      const res = await api.post(`/models/${modelId}/upload`, formData);
      onUploadComplete(res.data);
    } catch {
      setError('Upload failed.');
    } finally {
      setUploading(false);
    }
  };

  const { getRootProps, getInputProps } = useDropzone({
    onDrop,
    accept: { 'image/*': [], 'application/sla': ['.stl'] },
    multiple: true,
  });

  return (
    <div {...getRootProps()} className="border-dashed border-2 p-4 rounded cursor-pointer text-center mt-4">
      <input {...getInputProps()} />
      {uploading ? 'Uploading...' : 'Drag & drop STL or image files here'}
      {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
    </div>
  );
}