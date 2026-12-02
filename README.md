# expo-widgets + react-native-bootsplash: "No package name found" on Android

Reported in https://github.com/expo/expo/issues/54748.

Minimal reproduction: the `expo-widgets` Android Gradle tasks run from `node_modules/expo-widgets/android`, so config plugins that read the Android project from the current directory fail.

## Versions

| package | version |
| -- | -- |
| expo | 58.1.0 |
| expo-widgets | 58.0.30 |
| @expo/ui | 58.0.30 |
| react-native | 0.88.1 |
| react-native-bootsplash | 6.3.12 |

## Steps

```sh
npm install
npx react-native-bootsplash generate assets/icon.png --platforms=android,ios --background=FFFFFF --logo-width=100 --assets-output=assets/bootsplash
npx expo prebuild -p android
cd android && ./gradlew :expo-widgets:generateExpoWidgetsBundle
```

## Result

```
> Task :expo-widgets:generateExpoWidgetsBundle FAILED
PluginError: Failed to build the app: No package name found. We couldn't parse the namespace from neither your build.gradle[.kts] file at null nor your package in the AndroidManifest at .../node_modules/expo-widgets/android/src/main/AndroidManifest.xml
```

`generateExpoWidgetsBundle` runs `expo export:embed` without a `workingDir`, from `node_modules/expo-widgets/android`. Loading the `react-native-bootsplash` config plugin then reads the Android project of that folder (through `@react-native-community/cli-config-android`), and the library manifest has no package name.

## Fix

In `node_modules/expo-widgets/android/build.gradle`, run both tasks from the project root:

```diff
 def generateExpoWidgetsBundle = tasks.register("generateExpoWidgetsBundle", Exec) {
   description = "expo-widgets: Generate the Android widget JS bundle resource."
+  workingDir(expoWidgetsProjectRoot)
```

```diff
 def generateExpoWidgetsLayoutRegistry = tasks.register("generateExpoWidgetsLayoutRegistry", Exec) {
   description = "expo-widgets: Generate the Android widget layout registry resource."
+  workingDir(expoWidgetsProjectRoot)
```

Both tasks then pass.
