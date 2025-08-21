import { useState } from 'react';
import { Alert, Linking, PermissionsAndroid, Platform } from 'react-native';
import { launchCamera, launchImageLibrary } from 'react-native-image-picker';

interface UploadOptions {
  onSuccess?: (file: any) => void;
  onError?: (err: any) => void;
  autoUpload?: boolean;
  uploadFn?: (file: any) => Promise<any>; // optional upload handler
}

export const useImageUploader = ({
  onSuccess,
  onError,
  autoUpload = false,
  uploadFn,
}: UploadOptions) => {
  const [image, setImage] = useState<string | null>(null);
  const [imageData, setImageData] = useState<any>(null);
  const [uplodedImage, setUplodedImage] = useState<any>(null);
  const [uploading, setUploading] = useState(false);

  const requestCameraPermission = async () => {
    if (Platform.OS === 'android') {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.CAMERA,
      );
      return granted === PermissionsAndroid.RESULTS.GRANTED;
    }
    return true;
  };

  const requestGalleryPermission = async () => {
    if (Platform.OS === 'android') {
      const granted = await PermissionsAndroid.request(
        Platform.Version >= 33
          ? PermissionsAndroid.PERMISSIONS.READ_MEDIA_IMAGES
          : PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
      );
      return granted === PermissionsAndroid.RESULTS.GRANTED;
    }
    return true;
  };

  const pickFromCamera = async () => {
    const hasPermission = await requestCameraPermission();
    if (!hasPermission) {
      return Alert.alert(
        'Permission Denied',
        'Please allow camera access in your device settings.',
        [
          { text: 'Open Settings', onPress: () => Linking.openSettings() },
          { text: 'Cancel', style: 'cancel' },
        ],
      );
    }

    launchCamera(
      {
        mediaType: 'photo',
        includeBase64: false,
        saveToPhotos: true,
      },
      response => handlePickerResponse(response),
    );
  };

  const pickFromGallery = async () => {
    const hasPermission = await requestGalleryPermission();
    if (!hasPermission) {
      return Alert.alert(
        'Permission Denied',
        'Please allow photo access in your device settings.',
        [
          { text: 'Open Settings', onPress: () => Linking.openSettings() },
          { text: 'Cancel', style: 'cancel' },
        ],
      );
    }

    launchImageLibrary(
      {
        mediaType: 'photo',
        selectionLimit: 1,
        includeBase64: false,
      },
      response => handlePickerResponse(response),
    );
  };

  const handlePickerResponse = async (response: any) => {
    if (response.didCancel) return;
    if (response.errorCode) {
      onError?.(response.errorMessage);
      return Alert.alert('Error', response.errorMessage || 'Unknown error');
    }

    const asset = response.assets?.[0];
    if (asset) {
      setImage(asset.uri);
      setImageData(asset);

      if (autoUpload && uploadFn) {
        await uploadImage(asset);
      }

      onSuccess?.(asset);
    }
  };

  const uploadImage = async (file?: any) => {
    if (!uploadFn) return;
    setUploading(true);
    try {
      const result = await uploadFn(file || imageData);
      setUplodedImage(result.data);
      // Combine local file and server response
      const fullResult = {
        localFile: file || imageData,
        serverResponse: result,
      };
  
      onSuccess?.(fullResult);
    } catch (err) {
      onError?.(err);
      Alert.alert('Upload Failed', 'Something went wrong while uploading.');
    } finally {
      setUploading(false);
    }
  };

  return {
    pickFromCamera,
    pickFromGallery,
    uploadImage,
    image,
    imageData,
    uploading,
    uplodedImage
  };
};
