import { Stack } from 'expo-router';
export default function Layout() {
  // headerTransparent: false = la barre du titre ne passe plus sur le contenu
  return <Stack screenOptions={{ headerTitle: 'CampusAPI', headerTransparent: false }} />;
}