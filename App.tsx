import { Text, View } from 'react-native'

import { HelloWidget } from './widgets/HelloWidget'

HelloWidget.updateSnapshot({ message: 'Hello' })

export default function App() {
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <Text>expo-widgets + react-native-bootsplash</Text>
    </View>
  )
}
