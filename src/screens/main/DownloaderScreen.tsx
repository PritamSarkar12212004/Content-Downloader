import { FlatList, Image, Text, View, TouchableOpacity } from 'react-native';
import React from 'react';
import ScreenWraper from '../../layouts/wraper/ScreenWraper';
import DataProvider from '../../data/Provider';

const Downloader = () => {
  const formatFileSize = (bytes: number) => {
    if (!bytes) return 'Unknown size';
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(1024));
    return `${(bytes / Math.pow(1024, i)).toFixed(1)} ${sizes[i]}`;
  };

  const renderDownloadCard = ({ item }: { item: any }) => {
    const progress = item.downloadProgress ?? 1;
    const isDownloading = progress > 0 && progress < 1;

    return (
      <TouchableOpacity
        activeOpacity={0.7}
        onPress={() => console.log('Open download details', item.id)}
        className="bg-[#1b1b1c] rounded-2xl overflow-hidden shadow-lg"
        style={{
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 4 },
          shadowOpacity: 0.3,
          shadowRadius: 6,
          elevation: 6,
        }}
      >
        <View className="flex-row p-3">
          <View className="relative">
            <Image
              source={{ uri: item.thumbline }}
              className="w-24 h-24 rounded-xl bg-gray-700"
              resizeMode="cover"
            />
            {isDownloading && (
              <View className="absolute inset-0 bg-black/50 rounded-xl items-center justify-center">
                <Text className="text-white text-xs font-bold">
                  {Math.round(progress * 100)}%
                </Text>
              </View>
            )}
          </View>
          <View className="flex-1 ml-3 justify-between">
            <View className="flex-row justify-between items-start">
              <View className="flex-1 pr-2">
                <Text
                  className="text-white font-bold text-base"
                  numberOfLines={1}
                >
                  {item.title}
                </Text>
                <Text
                  className="text-gray-400 text-xs mt-0.5"
                  numberOfLines={2}
                >
                  {item.description}
                </Text>
              </View>
            </View>

            <View className="mt-2">
              <View className="flex-row justify-between items-center mb-1">
                <Text className="text-gray-500 text-xs">
                  {item.fileSize ? formatFileSize(item.fileSize) : '45 MB'}
                </Text>
                <Text className="text-gray-500 text-xs">
                  {isDownloading ? 'Downloading...' : 'Completed'}
                </Text>
              </View>
              {isDownloading && (
                <View className="w-full h-1.5 bg-gray-700 rounded-full overflow-hidden">
                  <View
                    className="h-full bg-blue-500 rounded-full"
                    style={{ width: `${progress * 100}%` }}
                  />
                </View>
              )}
            </View>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <ScreenWraper>
      <FlatList
        data={DataProvider.DownloadsData}
        keyExtractor={item => item.id.toString()}
        renderItem={renderDownloadCard}
        contentContainerStyle={{
          width: '100%',
          display: 'flex',
          gap: 5,
        }}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View className="flex-1 items-center justify-center py-20">
            <Text className="text-gray-400 text-base mt-4">
              No downloads yet
            </Text>
          </View>
        }
      />
    </ScreenWraper>
  );
};

export default Downloader;
