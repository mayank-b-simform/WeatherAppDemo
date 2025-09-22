import { StyleSheet } from 'react-native';
import { Colors, scale, ThemeMode } from '../../theme';

/**
 * @returns A custom style sheet that can be injected into the component.
 */
const styles = (theme: ThemeMode) =>
  StyleSheet.create({
    cityInput: {
      alignSelf: 'center',
      borderColor: Colors[theme]?.black,
      borderRadius: scale(30),
      borderWidth: 1,
      color: Colors[theme]?.black,
      fontSize: scale(20),
      fontWeight: '400',
      marginTop: scale(20),
      padding: scale(10),
      width: '90%'
    },
    cityText: {
      color: Colors[theme]?.black,
      fontSize: scale(30),
      fontWeight: '600',
      marginTop: scale(50)
    },
    container: {
      flex: 1
    },
    humidityText: {
      color: Colors[theme]?.black,
      fontSize: scale(16),
      fontWeight: '400'
    },
    locationItem: {
      backgroundColor: Colors[theme]?.white,
      color: Colors[theme]?.black,
      fontSize: scale(16),
      padding: scale(15)
    },
    locationList: {
      backgroundColor: Colors[theme]?.white,
      borderColor: Colors[theme]?.black,
      borderRadius: scale(30),
      borderWidth: 1,
      height: scale(275),
      margin: scale(20),
      marginTop: scale(70),
      paddingHorizontal: scale(15),
      paddingTop: scale(5),
      position: 'absolute',
      width: '90%',
      zIndex: 100
    },
    separator: {
      backgroundColor: Colors[theme]?.gray,
      height: 1
    },
    tempText: {
      color: Colors[theme]?.black,
      fontSize: scale(80),
      fontWeight: '200',
      marginTop: scale(10)
    },
    timeText: {
      color: Colors[theme]?.black,
      fontSize: scale(16),
      fontWeight: '400'
    },
    weatherContainer: {
      alignItems: 'center'
    },
    weatherDetailLabel: {
      color: Colors[theme]?.gray,
      fontSize: scale(12),
      fontWeight: '600',
      marginBottom: scale(2)
    },
    weatherDetailsView: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginTop: scale(40),
      width: '90%'
    },
    weatherIcon: {
      height: scale(100),
      marginTop: scale(20),
      width: scale(100)
    },
    weatherText: {
      color: Colors[theme]?.black,
      fontSize: scale(25),
      fontWeight: '300',
      marginTop: scale(10)
    },
    windText: {
      color: Colors[theme]?.black,
      fontSize: scale(16),
      fontWeight: '400'
    }
  });

export default styles;
