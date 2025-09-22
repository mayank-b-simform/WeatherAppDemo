import React, { useEffect, useState, useCallback } from 'react';
import { Text, TextInput, View, Keyboard, FlatList, Image } from 'react-native';
import { useTheme } from '../../hooks';
import { LocationActions, useAppDispatch, useAppSelector, WeatherActions } from '../../redux';
import debounce from 'lodash/debounce';
import { WeatherLocationResponseItem } from '../../types';
import WeatherStyle from './WeatherStyle';
import { Strings } from '../../constants';

/**
 * The Weather screen component.
 * @returns {JSX.Element} The rendered Weather screen component.
 */
const WeatherScreen = () => {
  const { styles, theme } = useTheme(WeatherStyle);
  const [city, setCity] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const weather = useAppSelector((state) => state.weather);
  const location = useAppSelector((state) => state.location);
  const dispatch = useAppDispatch();

  const debouncedSearch = useCallback(
    debounce((text: string) => {
      dispatch(
        LocationActions.locationRequest({
          q: text
        })
      );
    }, 500),
    [dispatch]
  );

  /**
   * Fetches current weather data for London.
   */
  const fetch = () => {
    dispatch(
      WeatherActions.currentRequest({
        q: city || 'Ahmedabad'
      })
    );
  };

  useEffect(() => {
    fetch();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [city]);

  if (weather.error) {
    return (
      <View style={styles.container}>
        <Text style={{ color: theme === 'light' ? 'black' : 'white' }}>Error: {weather.error.message} </Text>
      </View>
    );
  }

  /**
   * Renders a location item in the FlatList.
   * @param {{ item: WeatherLocationResponseItem }} param0 - The item to render.
   * @returns {JSX.Element} The rendered item.
   */
  const renderItem = ({ item }: { item: WeatherLocationResponseItem }) => (
    <Text
      key={item.id}
      style={styles.locationItem}
      onPress={() => {
        setCity(item.name);
        setIsFocused(false);
        // Dismiss keyboard
        Keyboard.dismiss();
      }}
    >
      {item.name}, {item.country}
    </Text>
  );
  const ItemSeparator = () => <View style={styles.separator} />;


  return (
    <View style={styles.container}>
      <View>
        <TextInput
          placeholder="Enter City"
          placeholderTextColor={theme === 'light' ? 'grey' : 'lightgrey'}
          style={styles.cityInput}
          onChangeText={debouncedSearch}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
        />
        {isFocused && location.location && location.location.length > 0 && (
          <View style={styles.locationList}>
            <FlatList
              data={location.location}
              keyExtractor={(item) => item.name}
              renderItem={renderItem}
              ItemSeparatorComponent={ItemSeparator}
            />
          </View>
        )}
      </View>
      <View style={styles.weatherContainer}>
        <Text style={styles.cityText}>{weather.current?.location.name}</Text>
        <Image
          source={{ uri: `https:${weather.current?.current.condition.icon}` }}
          style={styles.weatherIcon}
          resizeMode="contain"
        />
        <Text style={styles.tempText}>{weather.current?.current.temp_c}*</Text>
        <Text style={styles.weatherText}>{weather.current?.current.condition.text}</Text>
        <View style={styles.weatherDetailsView}>
          <View>
            <Text style={styles.weatherDetailLabel}>{Strings.Weather.wind}</Text>
            <Text style={styles.windText}>
              {weather.current?.current.wind_kph}{' '}
              {Strings.Weather.windUnit}
            </Text>
          </View>
          <View>
            <Text style={styles.weatherDetailLabel}>{Strings.Weather.humidity}</Text>
            <Text style={styles.humidityText}>
              {weather.current?.current.humidity}{' '}
              {Strings.Weather.humidityUnit}
            </Text>
          </View>
          <View>
            <Text style={styles.weatherDetailLabel}>{Strings.Weather.feelsLike}</Text>
            <Text style={styles.timeText}>
              {weather.current?.current.feelslike_c}{' '}
              {Strings.Weather.feelsLikeUnit}
            </Text>
          </View>
        </View>
        <View style={styles.weatherDetailsView}>
          <View>
            <Text style={styles.weatherDetailLabel}>{Strings.Weather.pressure}</Text>
            <Text style={styles.windText}>
              {weather.current?.current.pressure_mb}{' '}
              {Strings.Weather.pressureUnit}
            </Text>
          </View>
          <View>
            <Text style={styles.weatherDetailLabel}>{Strings.Weather.visibility}</Text>
            <Text style={styles.humidityText}>
              {weather.current?.current.vis_km}{' '}
              {Strings.Weather.visibilityUnit}
            </Text>
          </View>
          <View>
            <Text style={styles.weatherDetailLabel}>{Strings.Weather.uvIndex}</Text>
            <Text style={styles.timeText}>{weather.current?.current.uv}</Text>
          </View>
        </View>
      </View>
    </View>
  );
};

export default WeatherScreen;
