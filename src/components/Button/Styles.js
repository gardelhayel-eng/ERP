import { StyleSheet } from "react-native";
import { Button } from "react-native";
import { colors } from "../../styles/colors";

export const style = StyleSheet.create({

button:{

    backgroundColor: colors.inputBackground,
    paddingHorizontal: 16,
    paddingVertical:8,
    margin:4,
    borderRadius: 8


},

buttontext:{

    colors: colors.text,
    fontWeight: '500'
},
buttonprimary:{

    backgroundColor: colors.primary


},
buttonsecundary:{

    backgroundColor: colors.secondary

},



})

