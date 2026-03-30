import { apiFetchJson } from '@/api/client.ts';
import type { ApiResponse } from '@/api/types.ts';

export interface PresignedUrlRequest {
  contentType: string;
  extension: string;
  fileSize: number;
}

export interface PresignedUrlData {
  uploadUrl: string;
  s3Key: string;
  publicUrl: string;
}

export const createPresignedUrl = (payload: PresignedUrlRequest) =>
  apiFetchJson<ApiResponse<PresignedUrlData>>('/images/presigned-url', {
    method: 'POST',
    body: {
      contentType: payload.contentType,
      extension: payload.extension,
      fileSize: payload.fileSize,
    },
  });

const getFileExtension = (fileName: string) => {
  const extension = fileName.split('.').pop()?.trim().toLowerCase();
  return extension || 'png';
};

export const createPresignedUrlFromFile = (file: File) =>
  createPresignedUrl({
    contentType: file.type || 'application/octet-stream',
    extension: getFileExtension(file.name),
    fileSize: file.size,
  });

export const uploadFileToPresignedUrl = async (
  uploadUrl: string,
  file: Blob,
  contentType?: string
) => {
  const response = await fetch(uploadUrl, {
    method: 'PUT',
    headers: contentType ? { 'Content-Type': contentType } : undefined,
    body: file,
  });

  if (!response.ok) {
    throw new Error(`S3 upload failed with status ${response.status}`);
  }
};

export const uploadImageFile = async (file: File) => {
  const response = await createPresignedUrlFromFile(file);
  const { uploadUrl, s3Key, publicUrl } = response.data;

  await uploadFileToPresignedUrl(uploadUrl, file, file.type || 'application/octet-stream');

  return {
    uploadUrl,
    s3Key,
    publicUrl,
  };
};

export const uploadPngFile = async (file: Blob) => {
  const pngFile = new File([file], 'signature.png', { type: 'image/png' });
  const response = await createPresignedUrl({
    contentType: 'image/png',
    extension: 'png',
    fileSize: pngFile.size,
  });
  const { uploadUrl, s3Key, publicUrl } = response.data;

  await uploadFileToPresignedUrl(uploadUrl, pngFile, 'image/png');

  return {
    uploadUrl,
    s3Key,
    publicUrl,
  };
};
