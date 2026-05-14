import { View } from 'react-native'
import React from 'react'
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation, useRoute } from '@react-navigation/native';
import MainHeaders from '../../components/headers/MainHeaders';

const ScreenWraper = ({ children }: any) => {
    const insets = useSafeAreaInsets();
    const navigation = useNavigation();
    const route = useRoute()
    return (
        <View className='flex-1'>
            <MainHeaders navigation={navigation} route={route} />
            <View
                className='flex-1 px-4 py-4'
                style={{
                    paddingBottom: insets.bottom,
                }}
            >
                {children}
            </View>
        </View>
    )
}

export default ScreenWraper