import { createWidget } from 'expo-widgets'
import { Text } from '@expo/ui/jetpack-compose'

export const HelloWidget = createWidget<{ message: string }>('Hello', (props) => {
  'widget'
  return <Text>{props.message}</Text>
})
