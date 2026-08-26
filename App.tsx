import { useCameraPermissions } from "expo-camera";
import { useState, useEffect } from "react";
import * as MediaLibrary from "expo-media-library";

import GalleryOverlay from "./src/components/GalleryOverlay";
import CameraScreen from "./src/screens/CameraScreen";
import PermissionGate from "./src/screens/PermissionGate";

export default function App() {
  useEffect(() => {
    requestPermission();
    requestMediaPermission();
  }, []);

  const [permission, requestPermission] = useCameraPermissions();
  const [mediaPermission, requestMediaPermission] =
    MediaLibrary.usePermissions();
  const [photos, setPhotos] = useState<string[]>([]);
  const [isOpen, setOpen] = useState(false);

  const addPhoto = (newPhoto: string) => {
    setPhotos((prev) => [newPhoto, ...prev]);
  };

  if (!permission) return null;
  if (!permission.granted)
    return <PermissionGate onRequest={requestPermission} />;

  return (
    <>
      <CameraScreen
        photos={photos}
        onPhoto={addPhoto}
        onOpenGallery={() => setOpen(true)}
      />
      {isOpen && (
        <GalleryOverlay photos={photos} onClose={() => setOpen(false)} />
      )}
    </>
  );
}
