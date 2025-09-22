/* eslint-disable require-jsdoc */
const getEnvironmentConfig = (environment) => {
  switch (environment) {
    case 'development':
      return {
        appName: 'weatherapp-dev',
        bundleIdentifier: 'com.simform.weatherapp.dev'
      };
    case 'preview':
      return {
        appName: 'weatherapp-preview',
        bundleIdentifier: 'com.simform.weatherapp.preview'
      };
    case 'production':
    default:
      return {
        appName: 'weatherapp',
        bundleIdentifier: 'com.simform.weatherapp'
      };
  }
};

const defineConfig = ({ config }) => {
  let APP_ENV = process.env.NODE_ENV;

  const { appName, bundleIdentifier } = getEnvironmentConfig(APP_ENV);

  return {
    ...config,
    name: appName,
    slug: 'WeatherApp',
    version: '1.0.0',
    orientation: 'portrait',
    icon: './app/assets/icons/appIcon.png',
    scheme: 'WeatherApp',
    userInterfaceStyle: 'automatic',
    splash: {
      image: './app/assets/images/splashScreen.png',
      resizeMode: 'contain'
    },
    ios: {
      bundleIdentifier: bundleIdentifier,
      infoPlist: {
        NSCameraUsageDescription: 'This app requires to access your photo library'
      }
    },
    android: {
      adaptiveIcon: {
        foregroundImage: './app/assets/icons/adaptiveIcon.png',
        backgroundColor: '#ffffff'
      },
      package: bundleIdentifier,
      permissions: ['CAMERA']
    },
    web: {
      bundler: 'metro',
      output: 'static'
    },
    plugins: [
      'expo-localization',
      [
        'expo-build-properties',
        {
          android: {
            minSdkVersion: 30
          },
          ios: {
            deploymentTarget: '16.0'
          }
        }
      ],
      [
        'react-native-permissions',
        {
          iosPermissions: ['Camera']
        }
      ]
      ,
      ["./withCustomSigning"]
    ],
    experiments: {
      typedRoutes: true
    },
    extra: {
      
    }
  };
};

export default defineConfig;
