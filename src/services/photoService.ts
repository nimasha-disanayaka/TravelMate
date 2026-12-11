
import * as ImagePicker from 'expo-image-picker';
import { File, Directory, Paths } from 'expo-file-system';

const photosDirectory = new Directory(
  Paths.document,
  'travelmate-photos'
);

// Save photo permanently
function savePhotoPermanently(uri: string): string {
  if (!photosDirectory.exists) {
    photosDirectory.create({
      intermediates: true,
      idempotent: true,
    });
  }

  const sourceFile = new File(uri);

  const extension = sourceFile.extension || '.jpg';

  const fileName =
    `photo_${Date.now()}_${Math.random()
      .toString(36)
      .slice(2, 10)}${extension}`;

  const destinationFile = new File(
    photosDirectory,
    fileName
  );

  sourceFile.copy(destinationFile);

  return destinationFile.uri;
}

// Take photo using camera
export async function takePhoto():
  Promise<string | null> {

  const permission =
    await ImagePicker.requestCameraPermissionsAsync();

  if (!permission.granted) {
    throw new Error(
      'Camera permission denied. Please allow camera access in Settings.'
    );
  }

  const result =
    await ImagePicker.launchCameraAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      quality: 0.7,
    });

  if (result.canceled) {
    return null;
  }

  return savePhotoPermanently(
    result.assets[0].uri
  );
}

// Select photo from gallery
export async function pickPhoto():
  Promise<string | null> {

  const permission =
    await ImagePicker.requestMediaLibraryPermissionsAsync();

  if (!permission.granted) {
    throw new Error(
      'Gallery permission denied. Please allow photo access in Settings.'
    );
  }

  const result =
    await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      quality: 0.7,
    });

  if (result.canceled) {
    return null;
  }

  return savePhotoPermanently(
    result.assets[0].uri
  );
}

// Delete saved photo
export function deletePhoto(uri: string): void {
  const file = new File(uri);

  if (
    file.parentDirectory.uri === photosDirectory.uri &&
    file.exists
  ) {
    file.delete();
  }
}
