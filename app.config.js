require("dotenv").config();

const bundleIdentifier = process.env.BUNDLE_IDENTIFIER;

if (!bundleIdentifier || bundleIdentifier === "") {
  throw new Error("Please provide a BUNDLE_IDENTIFIER variable in the .env file at the root of the project (create it if it does not exist).");
}

module.exports = {
  expo: {
    "name": "EyeSpy",
    "slug": "eyespy",
    "version": "1.0.0",
    "orientation": "landscape",
    "icon": "./assets/images/icon.png",
    "scheme": "myapp",
    "userInterfaceStyle": "automatic",
    "splash": {
      "image": "./assets/images/splash.png",
      "resizeMode": "contain",
      "backgroundColor": "#ffffff"
    },
    "ios": {
      "supportsTablet": true,
      "infoPlist": {
        "NSCameraUsageDescription": "$(PRODUCT_NAME) needs access to your Camera.",
        "NSMicrophoneUsageDescription": "$(PRODUCT_NAME) needs access to your Microphone.",
        "NSSpeechRecognitionUsageDescription": "$(PRODUCT_NAME) needs access to Speech Detection Services."
      },
      "bundleIdentifier": bundleIdentifier
    },
    "android": {
      "adaptiveIcon": {
        "foregroundImage": "./assets/images/adaptive-icon.png",
        "backgroundColor": "#ffffff"
      },
      "package": bundleIdentifier,
      "permissions": [
        "android.permission.CAMERA"
      ]
    },
    "web": {
      "bundler": "metro",
      "output": "static",
      "favicon": "./assets/images/favicon.png"
    },
    "plugins": [
      "expo-router",
      [
        "react-native-vision-camera",
        {
          "cameraPermissionText": "$(PRODUCT_NAME) needs access to your Camera."
        }
      ],
      [
        "expo-speech-recognition",
        {
          "microphonePermission": "Allow $(PRODUCT_NAME) to use the microphone.",
          "speechRecognitionPermission": "Allow $(PRODUCT_NAME) to use speech recognition.",
          "androidSpeechServicePackages": ["com.google.android.googlequicksearchbox"]
        }
      ]
    ],
    "experiments": {
      "typedRoutes": true
    },
    "extra": {
      "router": {
        "origin": false
      },
      "eas": {
        "projectId": "8f7200b6-4c63-4116-b201-b7d3fdd14392"
      }
    },
    "owner": "sfu-cmpt340-fall2024-group13"
  }
}
