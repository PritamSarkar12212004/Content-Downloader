import { View, StatusBar, TouchableOpacity, Text } from 'react-native';
import React, { useEffect, useState } from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import Icon from '../../ui/Icon';

const MainHeaders = ({ navigation, route }: any) => {
  console.log(route.name);
  const insets = useSafeAreaInsets();
  const headerData = {
    MainScreen: {
      title: 'Video Downloader',
      subtitle: 'Download videos from anywhere',
      leftIcon: 'user-circle',
      rightIcon: 'angle-down',
      onLeftPress: () => ({}),
      onRightPress: () => navigation.navigate('DownloaderScreen'),
    },
  };
  const [headerDataProvider, setHeaderDataProvider] = useState<{
    title: string;
    subtitle: string;
    leftIcon: string;
    rightIcon: string;
    onLeftPress: () => void;
    onRightPress: () => void;
  }>(headerData.MainScreen);

  useEffect(() => {
    if (route.name === 'DashboardScreen') {
      setHeaderDataProvider(headerData.MainScreen);
    } else if (route.name === 'DownloaderScreen') {
      setHeaderDataProvider({
        title: 'Downloads',
        subtitle: '',
        leftIcon: 'angle-left',
        rightIcon: 'bell',
        onLeftPress: () => navigation.goBack(),
        onRightPress: () => navigation.navigate('NotificationScreen'),
      });
    } else if (route.name === 'NotificationScreen') {
      setHeaderDataProvider({
        title: 'Notifications',
        subtitle: '',
        leftIcon: 'angle-left',
        rightIcon: '',
        onLeftPress: () => navigation.goBack(),
        onRightPress: () => navigation.goBack(),
      });
    }
  }, [route.name]);
  return (
    <>
      <StatusBar
        backgroundColor="transparent"
        barStyle="light-content"
        translucent
      />
      <LinearGradient
        colors={['#4c2b8c', '#0f0f13']}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
        style={{
          paddingTop: insets.top,
          width: '100%',
          shadowColor: '#000000',
          shadowOffset: { width: 0, height: 4 },
          shadowOpacity: 0.3,
          shadowRadius: 8,
          elevation: 8,
        }}
      >
        <View className="w-full flex-row items-center justify-between px-5 py-3">
          <View className="flex-row items-center gap-3">
            <TouchableOpacity
              activeOpacity={0.7}
              className="h-11 w-11 rounded-full items-center justify-center bg-white/10 border border-white/20"
              onPress={headerDataProvider.onLeftPress}
              accessibilityLabel="Open profile menu"
            >
              <Icon name={headerDataProvider.leftIcon} size={22} color="#fff" />
            </TouchableOpacity>
            {route.name === 'DashboardScreen' && (
              <View>
                <Text className="text-white font-semibold text-base tracking-wide">
                  {headerDataProvider.title}
                </Text>
                <Text className="text-white/50 text-xs">
                  {headerData.MainScreen.subtitle}
                </Text>
              </View>
            )}
          </View>
          {route.name !== 'DashboardScreen' && (
            <Text className="text-white font-semibold text-base tracking-wide">
              {headerDataProvider.title}
            </Text>
          )}
          {route.name === 'NotificationScreen' ? (
            <View className="h-10 w-10 rounded-full items-center   justify-center "></View>
          ) : (
            <TouchableOpacity
              activeOpacity={0.7}
              className="h-10 w-10 rounded-full items-center   justify-center bg-white/10 border border-white/20"
              onPress={headerDataProvider.onRightPress}
              accessibilityLabel="More options"
            >
              <Icon
                name={headerDataProvider.rightIcon}
                size={headerDataProvider.rightIcon === 'bell' ? 18 : 24}
                color="#fff"
              />
            </TouchableOpacity>
          )}
        </View>
      </LinearGradient>
    </>
  );
};

export default MainHeaders;
