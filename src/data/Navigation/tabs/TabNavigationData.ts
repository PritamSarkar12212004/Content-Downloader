import { Home, Settings, Download, FileArchive } from 'lucide-react-native';
const TabNavigationData = [
  {
    id: 1,
    name: 'Home',
    route: 'Dashboard',
    icon: Home,
  },
  {
    id: 3,
    name: 'Downloader',
    route: 'Downloader',
    icon: Download,
  },
  {
    id: 4,
    name: 'Store',
    route: 'StoreScreen',
    icon: FileArchive,
  },
  {
    id: 2,
    name: 'Settings',
    route: 'Setting',
    icon: Settings,
  },
];
export default TabNavigationData;
