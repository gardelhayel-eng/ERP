import { StatusBar } from 'expo-status-bar';
import { Alert, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { currencies } from './src/constants/currencies';
import { colors } from './src/styles/colors';
import { Button } from './src/components/Button/Index';



export default function App() {
  return (
    <View>
     
      <StatusBar style="auto" />
    <View>
<Text>Convertor de moedas</Text>
<Text>Converta valores de diferente moedas</Text>

    </View>

<View>
  <Text>De:</Text>
  <Button></Button>


</View>

    </View> 

  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#59228d',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
