import PlatformSuppurtData from './link/PlatformSuppurtData';
import TabNavigationData from './Navigation/tabs/TabNavigationData';
import DownloadsData from './Downloads/DownloadsData';
import NotificationData from './Notification/NotificationData';
const Provider = {
  Navigation: {
    Tab: TabNavigationData,
  },
  PlatformData: PlatformSuppurtData,
  DownloadsData: DownloadsData,
  NotificationData: NotificationData,
};
export default Provider;
