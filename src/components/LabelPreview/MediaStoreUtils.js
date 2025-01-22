import {PermissionsAndroid} from 'react-native';
import RNFS from 'react-native-fs';

export const addAndroidGalleryImage = async (filePath, fileName) => {
  const mimeType = 'image/png';

  try {
    const contentValues = {
      [MediaStore.MediaColumns.DISPLAY_NAME]: fileName,
      [MediaStore.MediaColumns.MIME_TYPE]: mimeType,
      [MediaStore.MediaColumns.RELATIVE_PATH]: 'Pictures/MyApp', // Atur nama folder di dalam galeri
    };

    // Simpan ke MediaStore (Android 10 dan lebih tinggi)
    const resolver = await MediaStore.insert(
      MediaStore.Images.Media.EXTERNAL_CONTENT_URI,
      contentValues,
    );

    if (resolver) {
      const fileContents = await RNFS.readFile(filePath, 'base64');
      const byteArray = Buffer.from(fileContents, 'base64');
      await RNFS.writeFile(resolver.uri, byteArray, 'utf8');
    }
  } catch (error) {
    console.error('Error adding image to gallery:', error);
  }
};
