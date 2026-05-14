import "./global.css"
import React from 'react'
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context'
import ThemeProvider from './src/theme/Provider'
import RootRoutes from './src/routes/RootRoutes';
import RootWraper from './src/layouts/wraper/RootWraper';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

const App = () => {
  return (
    <GestureHandlerRootView>
      <SafeAreaProvider style={{ flex: 1 }}>
        <NavigationContainer theme={ThemeProvider.RootNavigationTheme}>
          <RootWraper>
            <RootRoutes />
          </RootWraper>
        </NavigationContainer>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  )
}

export default App