import React from 'react';
import { View, StyleSheet } from 'react-native';

const ScreenWrapper = ({ children }: any) => {
  return (
    <View
      style={[
        styles.container,

      ]}
    >
      {children}
    </View>
  );
};

export default ScreenWrapper;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f0f0f',
  },
});