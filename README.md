# ReactNativeApps

A home for small, focused React Native sample apps the team can use as references when building enterprise-grade applications.

This README is a Quick Start guide for setting up a reliable React Native development environment on macOS and Windows using Homebrew and Chocolatey.

## Who this is for

- Frontend engineers new to React Native or native mobile toolchains
- Backend/full-stack engineers who need to run the mobile app locally

---

## TL;DR: Standard tool versions

- Node.js: LTS (20.x recommended)
- Java: JDK 17 (Temurin/OpenJDK)
- Xcode: latest stable (15.x or newer)
- Android Studio: latest stable (with SDK Platform 34/35, Build-Tools 35.x)
- CocoaPods: latest
- Watchman: latest

Links you’ll use often:

- React Native docs (Environment Setup): https://reactnative.dev/docs/environment-setup
- Android Studio: https://developer.android.com/studio
- Xcode (App Store): https://apps.apple.com/us/app/xcode/id497799835
- Temurin (OpenJDK): https://adoptium.net/
- CocoaPods: https://cocoapods.org
- Watchman: https://facebook.github.io/watchman/

---

## macOS setup (Homebrew)

### 1) Install Homebrew (if missing)

See https://brew.sh for the one-line install. Then verify:

```zsh
brew --version
brew doctor
```

### 2) Install core dependencies

```zsh
# Node LTS (20.x)
brew install node@20
echo 'export PATH="/opt/homebrew/opt/node@20/bin:$PATH"' >> ~/.zshrc

# Watchman improves file watching for Metro bundler
brew install watchman

# Java JDK 17 for Android builds (Temurin)
brew install --cask temurin17

# CocoaPods for iOS dependencies
brew install cocoapods
```

Optional (for Node version switching):

```zsh
brew install nvm
mkdir -p ~/.nvm
echo 'export NVM_DIR="$HOME/.nvm"' >> ~/.zshrc
echo '[ -s "/opt/homebrew/opt/nvm/nvm.sh" ] && . "/opt/homebrew/opt/nvm/nvm.sh"' >> ~/.zshrc
```

Reload your shell:

```zsh
source ~/.zshrc
```

Verify versions:

```zsh
node -v
npm -v
watchman --version
java -version
pod --version
```

### 3) Xcode (for iOS)

1. Install Xcode from the App Store: https://apps.apple.com/us/app/xcode/id497799835
2. Open Xcode once to complete component installs.
3. Accept the license and install command line tools:

```zsh
sudo xcodebuild -license accept
xcode-select --install || true
```

### 4) Android Studio (for Android)

1. Download and install: https://developer.android.com/studio
2. Open Android Studio > Settings (Preferences on macOS) > Appearance & Behavior > System Settings > Android SDK.
3. Install:
	 - Android SDK Platform 34 and/or 35
	 - Android SDK Build-Tools 35.x
	 - Android SDK Platform-Tools
	 - Android SDK Command-line Tools (latest)
4. Create an emulator in Device Manager (Pixel x API 34/35).

Add environment variables to your shell (zsh):

```zsh
echo 'export ANDROID_HOME="$HOME/Library/Android/sdk"' >> ~/.zshrc
echo 'export PATH="$ANDROID_HOME/emulator:$ANDROID_HOME/platform-tools:$PATH"' >> ~/.zshrc
echo 'export JAVA_HOME=$(/usr/libexec/java_home -v 17)' >> ~/.zshrc
source ~/.zshrc
```

Verify Android tools:

```zsh
sdkmanager --list | head -n 20
adb version
emulator -version | head -n 1
```

### 5) Create and run a new React Native app

Use the community CLI. This scaffolds native iOS and Android projects.

```zsh
cd ReactNativeApps
npx @react-native-community/cli@latest init ExampleApp --version latest
cd ExampleApp

# iOS (make sure a simulator is available)
npx react-native run-ios

# Android (start an emulator in Android Studio or via `emulator -avd <name>`)
npx react-native run-android
```

Common utilities:

```zsh
# Start Metro with a clean cache
npx react-native start --reset-cache

# Open iOS workspace in Xcode (for signing, device settings, etc.)
open ios/*.xcworkspace
```

---

## Windows setup (Chocolatey)

Install tools in an elevated PowerShell (Run as Administrator) unless noted.

### 1) Install Chocolatey (if missing)

See https://chocolatey.org/install for the one-line install. Then verify:

```powershell
choco --version
```

### 2) Install core dependencies

```powershell
# Node LTS (or install nvm first to manage Node versions)
choco install -y nodejs-lts

# Watchman (optional on Windows; many teams rely on built-in watchers)
choco install -y watchman

# Java JDK 17 (Temurin)
choco install -y temurin17

# Android Studio
choco install -y androidstudio
```

Optional Node version manager on Windows:

```powershell
choco install -y nvm
nvm install 20
nvm use 20
```

Verify versions:

```powershell
node -v
npm -v
java -version
```

### 3) Android SDK and Emulator

1. Launch Android Studio.
2. File > Settings > Appearance & Behavior > System Settings > Android SDK.
3. Install:
	 - Android SDK Platform 34 and/or 35
	 - Android SDK Build-Tools 35.x
	 - Android SDK Platform-Tools
	 - Android SDK Command-line Tools (latest)
4. Tools > Device Manager to create a virtual device (Pixel x API 34/35).

Set environment variables (System Properties > Environment Variables):

- ANDROID_HOME = %LOCALAPPDATA%\Android\Sdk
- Add to PATH: %ANDROID_HOME%\platform-tools and %ANDROID_HOME%\emulator

PowerShell one-time set (new shells pick it up):

```powershell
setx ANDROID_HOME "%LOCALAPPDATA%\Android\Sdk"
setx PATH "%PATH%;%ANDROID_HOME%\platform-tools;%ANDROID_HOME%\emulator"
```

### 4) Create and run a new React Native app

```powershell
cd ReactNativeApps
npx @react-native-community/cli@latest init ExampleApp --version latest
cd ExampleApp

# Start an Android emulator (or press Play in Device Manager), then:
npx react-native run-android
```

Note: iOS builds require macOS. For cross-platform dev teams, test Android on Windows and use macOS CI or a shared Mac for iOS builds.

---

## Recommended tooling and tips

- Package manager: npm (default) or Yarn. If you prefer Yarn, enable Corepack: `corepack enable` then `yarn set version stable`.
- Flipper for debugging native modules and networks: https://fbflipper.com
- Reactotron for app state/network inspection: https://github.com/infinitered/reactotron
- VS Code extensions: React Native Tools, ESLint, Prettier.
- Continuous integration: cache `~/.gradle/caches`, `~/.android`, and CocoaPods.

---

---

## Repo usage and sample apps

- Keep each sample small and focused on one concept (navigation, forms, networking, native modules, performance, etc.).
- Suggested structure under this folder:

```
ReactNativeApps/
	LoginScreenApp/          # ✅ Complete - Authentication & form handling
	sample-navigation/       # Navigation patterns and best practices
	sample-networking/       # API integration and data fetching
	sample-performance/      # Performance optimization techniques
	sample-native-modules/   # Native module integration
	sample-state-management/ # Redux, Zustand, Context patterns
	sample-animations/       # Animations and gestures
	sample-offline/          # Offline support and data sync
```

### Current Sample Apps

#### 🔐 LoginScreenApp
**Status: Complete** | **Focus: Authentication & Forms**

A comprehensive login screen implementation demonstrating:
- Modern, accessible UI design
- Real-time form validation with TypeScript
- Custom reusable components (Button, Input, LoadingSpinner)
- Authentication flow with loading states and error handling
- React Native best practices and testing patterns
- Centralized theme system and responsive design

**Key Technologies:** React Hooks, TypeScript, Custom Components, Jest Testing

**Getting Started:**
```bash
cd LoginScreenApp
npm install
npm run ios  # or npm run android
```

**Demo Credentials:** `demo@example.com` / `password123`

**Learn More:** See `LoginScreenApp/README.md` for detailed documentation

---

### Planned Sample Apps

- **sample-navigation/**: React Navigation patterns, deep linking, tab and stack navigators
- **sample-networking/**: API integration, data fetching, caching strategies, offline support
- **sample-performance/**: FlatList optimization, image handling, memory management
- **sample-native-modules/**: iOS/Android native module integration, bridging
- **sample-state-management/**: Redux Toolkit, Zustand, Context API patterns
- **sample-animations/**: Reanimated, gesture handling, micro-interactions
- **sample-offline/**: Offline-first architecture, data synchronization

---

- Each sample should include its own README with:
	- What it demonstrates
	- Setup quirks (if any)
	- How to run (iOS/Android)
	- Key learning points and best practices

---

## Troubleshooting quick hits

- iOS pods issues: `cd ios && pod repo update && pod install --repo-update`
- Clear caches: `watchman watch-del-all && rm -rf $TMPDIR/metro-* && rm -rf node_modules && npm i`
- Android build fails after upgrade: In Android Studio, File > Sync Project with Gradle Files. Ensure JDK 17 is selected in Gradle settings.
- Metro can’t find files: Confirm `watchman` is installed and you’re not hitting OS file watcher limits.

If you get stuck, cross-check the official setup guide: https://reactnative.dev/docs/environment-setup
