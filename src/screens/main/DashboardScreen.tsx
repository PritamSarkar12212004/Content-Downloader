import { Text, TextInput, TouchableOpacity, View } from 'react-native';
import React, { useState } from 'react';
import ScreenWraper from '../../layouts/wraper/ScreenWraper';
import Icon from '../../ui/Icon';
import Provider from '../../data/Provider';

const DashboardScreen = () => {
  const [url, setUrl] = useState('');
  return (
    <ScreenWraper>
      <View className="w-full flex gap-4">
        <View className="w-full flex gap-2">
          <View className="flex flex-row gap-2">
            <View className="flex-auto flex flex-row">
              <View className="h-14 rounded-l-full pl-6 pr-1 border-b border-l border-t border-white/20 flex items-center justify-center">
                <Icon name={'link'} size={20} color="#fff" />
              </View>
              <TextInput
                value={url}
                onChangeText={setUrl}
                className="h-14 flex-auto rounded-r-full px-2 border-b border-r border-t border-white/20 color-white"
                placeholder="Paste your link here"
                placeholderTextColor="#ffffff60"
              />{' '}
            </View>
            <TouchableOpacity
              activeOpacity={0.9}
              className="h-14 w-14 flex items-center justify-center rounded-full bg-[#794bec]"
            >
              <Icon name={'download'} size={20} color="#fff" />
            </TouchableOpacity>
          </View>
          <View className="w-full flex">
            <Text className="text-white/40 text-xs ">
              Remainder: Respect creator`s work and intellectual property right
            </Text>
          </View>
          <View className="w-full flex mt-3 gap-3 ">
            <View className="w-full flex flex-row items-center justify-between gap-2">
              <View className="flex-auto h-[1px] bg-white/40 rounded-l-full"></View>
              <Text className="text-white/40 text-xs ">
                Open Social App to Copy Link
              </Text>
              <View className="flex-auto h-[1px] bg-white/40 rounded-r-full"></View>
            </View>
            <View className="w-full flex flex-row flex-wrap items-center justify-between ">
              {Provider.PlatformData.map(platform => (
                <TouchableOpacity
                  key={platform.id}
                  activeOpacity={0.7}
                  className="items-center py-2 px-2 rounded-2xl bg-white/5 active:scale-95 transition-all mb-2"
                >
                  <View
                    className="w-12 h-12 rounded-full items-center justify-center mb-1.5"
                    style={{ backgroundColor: `${platform.color}20` }}
                  >
                    <Icon
                      name={platform.icon}
                      size={24}
                      color={platform.color}
                    />
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </View>
      </View>
    </ScreenWraper>
  );
};

export default DashboardScreen;
