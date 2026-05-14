import {
  CardStyleInterpolators,
  createStackNavigator,
} from '@react-navigation/stack';
import DashboardScreen from '../../screens/main/DashboardScreen';
import Downloader from '../../screens/main/DownloaderScreen';
import NotificationScreen from '../../screens/main/NotificationScreen';

const Stack = createStackNavigator();

const DashboardStack = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,

        gestureEnabled: true,
        gestureDirection: 'horizontal',

        transitionSpec: {
          open: {
            animation: 'timing',
            config: {
              duration: 420,
            },
          },
          close: {
            animation: 'timing',
            config: {
              duration: 380,
            },
          },
        },

        cardStyleInterpolator: CardStyleInterpolators.forHorizontalIOS,

        cardStyle: {
          backgroundColor: '#0f0f13',
        },
      }}
    >
      <Stack.Screen name="DashboardScreen" component={DashboardScreen} />
      <Stack.Screen name="DownloaderScreen" component={Downloader} />
      <Stack.Screen name="NotificationScreen" component={NotificationScreen} />
    </Stack.Navigator>
  );
};

export default DashboardStack;
