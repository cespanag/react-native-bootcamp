# React Native Bootcamp

Proyecto base con **React Native CLI 0.89.1**, TypeScript y proyectos nativos en `android/` e `ios/`. No usa Expo.

En una copia nueva del repositorio, instala dependencias con `npm ci`. Node.js 26 LTS está indicado en `.nvmrc`.

## Android

En una terminal, inicia Metro:

```bash
npm start
```

Con el emulador abierto, ejecuta en otra terminal:

```bash
npm run android
```

El script `scripts/run-android.js` encuentra automáticamente el JDK de Android Studio y el SDK en esta Mac; respeta `JAVA_HOME` y `ANDROID_HOME` si ya están configurados. Gradle encuentra JDK 17 mediante `~/.gradle/gradle.properties`. `android/local.properties` apunta al SDK local y está excluido de Git.

## iOS

La plantilla iOS usa CocoaPods. Instala sus dependencias una vez antes de compilar:

```bash
bundle install
cd ios
bundle exec pod install
cd ..
```

En esta Mac, Xcode 27.3 está en `/Applications/Xcode_27.0.app`. El script `scripts/run-ios.js` lo selecciona automáticamente. Con Metro activo, ejecuta:

```bash
npm run ios
```

## Desarrollo

Edita `App.tsx`. Para comprobar el código, ejecuta `npx tsc --noEmit`, `npm run lint` y `npm test`.

Guía oficial: [React Native sin framework](https://reactnative.dev/docs/getting-started-without-a-framework).
