import { createStackNavigator } from '@react-navigation/stack';
import SplashScreen from '../screens/splashScreen/SplashScreen';
import MainNavigation from '../navigations/main/MainNavigation'
const Stack = createStackNavigator();
const RootRoutes = () => {
  return (
    <Stack.Navigator screenOptions={{
      headerShown: false
    }} initialRouteName='Mainavigation'>
      <Stack.Screen name="splash_screen" component={SplashScreen} />
      <Stack.Screen name="Mainavigation" component={MainNavigation} />
    </Stack.Navigator>
  )
}

export default RootRoutes