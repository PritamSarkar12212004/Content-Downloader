import { View, Text } from 'react-native';
import React from 'react';
import ScreenWraper from '../../layouts/wraper/ScreenWraper';
import { FlatList } from 'react-native-gesture-handler';
import DataProvider from '../../data/Provider';
const renderNotificationCard = ({ item }: { item: any }) => {
  return (
    <View
      key={item.id}
      className="w-full flex border-b-[2px] border-[#252525]  pb-2"
    >
      <Text className="text-lg font-semibold text-white">{item.title}</Text>
      <Text className="text-gray-400 text-sm mt-1">{item.description}</Text>
      <Text className="text-gray-500 text-xs mt-1">{item.time}</Text>
    </View>
  );
};
const NotificationScreen = () => {
  return (
    <ScreenWraper>
      <FlatList
        data={DataProvider.NotificationData}
        keyExtractor={item => item.id.toString()}
        renderItem={renderNotificationCard}
        contentContainerStyle={{
          width: '100%',
          display: 'flex',
          gap: 10,
        }}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View className="flex-1 items-center justify-center py-20">
            <Text className="text-gray-400 text-base mt-4">
              No notifications yet
            </Text>
          </View>
        }
      />
    </ScreenWraper>
  );
};

export default NotificationScreen;
