Unfortunately, building apps with React Native is rather arduous. This guide does it's best to walk you through the process.

# Hardware and Software Requirements/Preparation

## IOS

You will need
- An iPhone with a FaceID camera array (X+), running IOS version 16 or later.
  - Tested on iPhone 12 running IOS 16 and iPhone 13 running IOS 18
- A Mac computer running the latest version of MacOS (15, Sequoia). M-series macs are not required, but will likely yield better performance
- XCode 16 installed along with it's developer tools.
  - Ensure XCode is in the Applications folder of your device. Then run this command: `sudo xcode-select --switch /Applications/Xcode.app` to ensure the latest version of XCode is being used.
  - Once installed, open XCode, go to Settings > Components, and download the IOS 18 component
  - Then, navigate to XCode > Accounts and sign in with your free Apple Developer account

- Download [homebrew](https://brew.sh/)
  - Then, run `brew install watchman`

## Android
> Due to lack of hardware/software support an Android, depth detection is not supported. Our team used Android exclusively for testing snippets of code due to the faster build times and less stringent requirements.

You will need
- Any computer capable of running Android Studio
- A device running Android 11 or later (or an emulator running API level 34)
  - Successfully tested on the default emulator settings provided by Android Studio

Follow the instructions outlined here on adding Android Studio to your system path: [https://docs.expo.dev/get-started/set-up-your-environment/?platform=android&device=physical&mode=development-build&buildEnv=local](https://docs.expo.dev/get-started/set-up-your-environment/?platform=android&device=physical&mode=development-build&buildEnv=local).
  - Ensure to select the correct operating system

## Universal Software
- [Node.js 18 or later](https://nodejs.org/en/download/prebuilt-installer)
  - > On MacOS, install Node.js using homebrew with `brew install node`

All other software will be installed automatically during the next section.

# Let's make an app!

## 1. Clone the Repository
Clone or otherwise download the repository and navigate to the project directory.
> If building for IOS, keep the zip around, you might need to grab some files from it later
```bash
git clone "https://github.com/sfu-cmpt340/2024_3_project_13.git"
cd 2024_3_project_13
```

## 2. Install dependencies
```sh
npm install
```
Expect this to take a while

## 3. Configure the app
- Create a `.env` file at the root level with the following content:
```sh
BUNDLE_IDENTIFIER="com.xyz.eyespy"
```

On IOS, this identifier must be globally unique to you or your build will crash in later sections. You will be able to verify uniqueness once XCode is set up in the next section.
> Uniqueness is not required on Android

### IOS Specific Instructions
Run `npx expo run:ios --device`, click enter without modification if any prompts appear. Expect this build to fail, this is normal; we need to generate some XCode files.
> If it asked you to delete the ios/ directory, you will need to perform an additional step to recreate a couple of files once the build fails.
> 1. Run `npx vision-camera-plugin-builder@latest ios`
> 2. Enter `GetDepthMap` on the first prompt, then `getDepthMap` on the second prompt (both are case-sensitive)
> 3. Copy the `ios/GetDepthMap/GetDepthMap.swift` file from the repo/download archive into the `ios/GetDepthMap/` directory.

Next, open XCode using the `xed ios` command run in the root directory of the project. Double click on the `EyeSpy` entry on the left-hand sidebar, navigate to the "Signing & Capabilities" tab, sign in if indicated, then change the "Team" field to your personal team. Then, update the bundle identifier so that it matches the one in your `.env` file, if it doesn't match already.
> You can check for bundle name uniqueness here, if you see a red error message and a "Try again" button, you need to pick a different name.

## 4. Preparing your device/emulator

### IOS
> Note, do not attempt to use an IOS emulator as Apple does not support TrueDepth camera emulation. You must use a physical device. If this is not possible, use the limited version of the app via Android.

Ensure your device is connected to your computer. Trust your computer if prompted on your phone, then go to Settings -> Privacy & Security, and under the Security header, enable "Developer Mode". Restart your phone and confirm this action when prompted.

Then, open XCode, select Window -> Devices and Simulators, and wait for all operations to complete. Once complete, there should be no warning messages at the top of the screen. If there are, you may have to update your device or XCode.

### Android Specific Instructions
Open Android Studio, click "More Actions" -> "Virtual Device Manager", click the +, and create a new device with the following settings:
- Medium Phone, API Version 34.
> If you're using a personal device, you do not strictly need to install an emulator. Follow these steps instead:
>
> - Connect your phone to your computer using a USB cable that transmits data
> - Enable developer mode on your phone (Settings -> About Phone -> Software Information -> Tap "Build Number" 7 times)
> - Enable USB debugging (Settings -> Developer Options -> Enable USB Debugging)
> - Run `adb devices` in the terminal to ensure your device is recognized

## 5. Compiling & Deploying the app

### IOS
Run the following:
```sh
npx expo run:ios --device
```

When prompted, select your device from the list using the arrow keys and enter. The build will likely take an extremely long time, and then it will fail. This is normal. A prompt should appear on your phone at this time indicating that your device management settings don't permit installation of the app. 

Go to Settings -> General -> VPN & Device Management, and trust the developer certificate. Then, run the build again. This time it should work.

### Android

Run the following:
```sh
npx expo run:android
```

If you have a physical device connected, the build will go to that. Otherwise, an emulator will be used.

# Running the app
Due to the nature of development builds, you must leave your device plugged into your computer at all times. But, at this time, you should have a functional application!

Reminder: If on Android, depth detection will not work. This is a limitation of the Android platform and what APIs are available.