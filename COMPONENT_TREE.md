# EventHub Frontend — Sơ đồ cây Component

> File mô tả **cây component** hiện tại của toàn bộ app `EventHub` (React Native + Expo).
> Cập nhật lần cuối dựa theo code trong thư mục `src/`.

---

## 1. Cấu trúc thư mục `src/`

```
frontend/
├── index.js                      # Entry point: registerRootComponent(App)
├── global.css                    # NativeWind / global style
├── assets/                       # PNG icon + file SVG gốc (Group, icongoogle, iconfacebook)
└── src/
    ├── App.jsx                   # Root component (điều phối màn hình theo state)
    ├── components/
    │   └── common/
    │       ├── AppIcon.jsx        # Bộ icon dùng chung (SVG inline, react-native-svg)
    │       ├── GoogleIcon.jsx     # Logo Google SVG (từ assets/icongoogle.svg)
    │       ├── FacebookIcon.jsx   # Logo Facebook SVG (từ assets/iconfacebook.svg)
    │       └── LogoMark.jsx       # Logo EventHub (từ assets/Group.svg)
    ├── screens/
    │   ├── auth/
    │   │   ├── AuthScreen.jsx
    │   │   └── components/
    │   │       ├── AuthBrand.jsx
    │   │       ├── AuthField.jsx
    │   │       ├── AuthForm.jsx
    │   │       ├── AuthIcon.jsx           # wrapper của AppIcon
    │   │       └── AuthSocialSection.jsx  # chứa SocialButton (Google/Facebook)
    │   ├── onboarding/
    │   │   ├── OnboardingScreen.jsx
    │   │   └── components/OnboardingIllustration.jsx
    │   ├── home/
    │   │   ├── HomeScreen.jsx
    │   │   └── components/
    │   │       ├── BottomTabBar.jsx
    │   │       ├── CategoryPill.jsx
    │   │       ├── EventCard.jsx
    │   │       └── InviteCard.jsx
    │   ├── eventDetails/
    │   │   └── EventDetailsScreen.jsx
    │   └── menu/
    │       └── MenuDrawer.jsx
    ├── data/
    │   ├── events.js              # categories, upcomingEvents, nearbyEvents, menuItems
    │   └── slides.js              # onboardingSlides
    ├── theme/
    │   └── colors.js              # Brand palette
    └── (api, application, assets, config, hooks,
         navigation, services, styles, types, utils)  # thư mục trống (chưa dùng)
```

---

## 2. Sơ đồ cây Component (phân cấp cha → con)

### 2.1. Root

```
index.js
└── <App>                          (src/App.jsx)
    ├── SafeAreaProvider
    └── [State machine màn hình - chỉ render 1 trong 4]
```

`App` giữ state `screen` (`onboarding | auth | home | eventDetails`) và `menuOpen`; render **có điều kiện**:

```
<App>
├── SafeAreaProvider
│   ├── screen === 'onboarding'  → <OnboardingScreen onFinish={→ auth} />
│   ├── screen === 'auth'        → <AuthScreen onLogin onRegister />
│   ├── screen === 'home'        → <HomeScreen user onLogout onOpenMenu onEventPress />
│   └── screen === 'eventDetails'→ <EventDetailsScreen event onBack />
└── <MenuDrawer visible={menuOpen} onClose />   // overlay phủ lên mọi màn hình
```

---

### 2.2. Nhánh Onboarding

```
<OnboardingScreen>                            (src/screens/onboarding/OnboardingScreen.jsx)
├── SafeAreaView
│   └── ScrollView (horizontal, pagingEnabled)
│       └── Với mỗi slide trong data/onboardingSlides:
│           └── <View>  (toàn màn hình)
│               ├── <View base>              // nền cong xanh dưới (inline)
│               ├── <View artwork>
│               │   └── <OnboardingIllustration type="events|calendar|map" />
│               │                          (src/screens/onboarding/components/OnboardingIllustration.jsx)
│               │                            └── <Image> (assets/onboarding1..3.png)
│               ├── <View copy>
│               │   ├── <Text> title
│               │   └── <Text> description
│               └── <View navigation>
│                   ├── <Pressable> Skip
│                   ├── <View dots>  (3 chấm, active theo activeIndex)
│                   └── <Pressable> Next
```

---

### 2.3. Nhánh Auth (Login / Register — dùng chung 1 màn hình)

```
<AuthScreen>                                  (src/screens/auth/AuthScreen.jsx)
├── SafeAreaView
│   ├── <View header>
│   │   ├── isLogin = false → <Pressable back> → <AuthIcon type="back" />
│   │   └── isLogin = true  → <AuthBrand />
│   │                           (components/AuthBrand.jsx)
│   │                           └── <LogoMark />   (src/components/common/LogoMark.jsx)
│   ├── <AuthForm>                             (components/AuthForm.jsx)
│   │   ├── isLogin? <Text> "Sign in"
│   │   ├── (!isLogin) → <AuthField type="person" />      // Full name
│   │   ├── <AuthField type="mail" />                     // Email
│   │   ├── <AuthField type="lock" secureTextEntry />     // Password
│   │   ├── (!isLogin) → <AuthField type="lock" />        // Confirm password
│   │   │       └── <AuthField>             (components/AuthField.jsx)
│   │   │           ├── <AuthIcon type="person|mail|lock|eye" />
│   │   │           ├── <TextInput>
│   │   │           └── <Pressable> eye toggle → <AuthIcon type="eye" />
│   │   ├── isLogin? <View options> (Switch Remember Me + "Forgot Password?")
│   │   ├── <Text message>          // thông báo lỗi / thành công
│   │   └── <Pressable submit> → LinearGradient
│   │       ├── <Text> SIGN IN / SIGN UP
│   │       └── <View iconCircle> → <AuthIcon type="arrow" />
│   └── <AuthSocialSection isLogin onChangeMode>   (components/AuthSocialSection.jsx)
│       ├── <View orRow> (line + "OR" + line)
│       ├── <SocialButton provider="google" />     // local function component
│       │   ├── <GoogleIcon />      (src/components/common/GoogleIcon.jsx)
│       │   └── <Text> Login with Google
│       ├── <SocialButton provider="facebook" />
│       │   ├── <FacebookIcon />    (src/components/common/FacebookIcon.jsx)
│       │   └── <Text> Login with Facebook
│       └── <View switchRow> (Don’t have account? / Sign up…)

Ghi chú:
- AuthIcon là wrapper mỏng → ủy quyền cho AppIcon (xem mục 3).
- Mọi icon khác (person, mail, lock, eye, arrow, back) đều là <AppIcon>.
```


---

### 2.4. Nhánh Home

```
<HomeScreen>                                  (src/screens/home/HomeScreen.jsx)
├── SafeAreaView
│   ├── <View topBackground>   (absolute)   // nền tím #4A43EC, h=179, bo 2 góc dưới 33px, zIndex 1
│   ├── <View topContent>                    // zIndex 2 → header/search/categories nằm TRÊN nền tím
│   │   ├── <View header>                    // icon + text chuyển màu trắng cho dễ đọc trên nền tím
│   │   │   ├── <Pressable menu> → <AppIcon type="menu" />
│   │   │   ├── <View locationRow>
│   │   │   │   ├── <AppIcon type="location" />
│   │   │   │   ├── <Text> New York, USA
│   │   │   │   └── <AppIcon type="chevronDown" />
│   │   │   └── <Pressable> → <AppIcon type="bell" />
│   │   ├── <View searchRow>
│   │   │   ├── <View searchInputWrap>
│   │   │   │   ├── <AppIcon type="search" />
│   │   │   │   └── <TextInput> Search
│   │   │   └── <Pressable filterBtn> → <AppIcon type="filter" /> + <Text> Filters
│   │   └── <ScrollView categories> (horizontal)
│   │       └── categories.map → <CategoryPill ... />   (components/CategoryPill.jsx)
│   │           ├── <AppIcon type={icon} />             // icon theo category
│   │           └── <Text> label
│   ├── <FlatList>
│   │   └── ListHeaderComponent = <MainContent>     // local function component
│   │       ├── <View sectionHeader> Upcoming Events + See All
│   │       ├── <FlatList horizontal> upcomingEvents.map
│   │       │   └── <EventCard event onPress />     (components/EventCard.jsx)
│   │       │       ├── <View dateBadge> (date/month)
│   │       │       ├── <View imageArea> → <AppIcon type="users" /> going badge
│   │       │       └── <View info> title + <AppIcon type="location" />
│   │       ├── <InviteCard />                      (components/InviteCard.jsx)
│   │       │   └── <Pressable> → <AppIcon type="gift" />
│   │       ├── <View sectionHeader> Nearby You + See All
│   │       └── <FlatList horizontal> nearbyEvents.map → <EventCard />
│   └── <BottomTabBar activeTab onTabPress />       (components/BottomTabBar.jsx)
│       └── 4 tab: Explore / Events / Map / Profile
│           └── Mỗi tab: <AppIcon type> + <Text>
```

---

### 2.5. Nhánh Event Details

```
<EventDetailsScreen>                          (src/screens/eventDetails/EventDetailsScreen.jsx)
├── SafeAreaView
│   ├── <ScrollView>
│   │   ├── <View hero>
│   │   │   └── <View heroOverlay>
│   │   │       ├── <Pressable back> → <AppIcon type="back" />
│   │   │       └── <Pressable bookmark> → <AppIcon type="bookmark" filled={bookmarked} />
│   │   ├── <GoingRow />                       // local function component
│   │   │   ├── <View avatarsRow> (3 avatar + "+20" + "Going")
│   │   │   └── <Pressable invite> → <AppIcon type="plus" />
│   │   └── <View contentPad>
│   │       ├── <Text> title
│   │       ├── <InfoRow icon="calendar" />    // local → <AppIcon type="calendar" />
│   │       ├── <InfoRow icon="clock" />       // local → <AppIcon type="clock" />
│   │       ├── <InfoRow icon="location" />    // local → <AppIcon type="location" />
│   │       ├── <OrganizerSection />           // local function component
│   │       │   ├── avatar + organizer name/role
│   │       │   └── <Pressable> Follow
│   │       └── About Event → <Text>
│   └── <View bottomBar>
│       └── <Pressable buyTicketBtn> BUY TICKET
```

---

### 2.6. Menu Drawer (overlay dùng chung)

```
<MenuDrawer visible onClose>                  (src/screens/menu/MenuDrawer.jsx)
└── (visible === false → return null)
    └── <View overlay>
        ├── <Pressable backdrop onPress={onClose} />   // vùng phủ tối
        └── <View drawer>
            ├── <View profileSection>  (avatar "AS" + tên user)
            ├── <View menuList>
            │   └── menuItems.map → <Pressable>
            │       └── <AppIcon type={item.icon} /> + <Text> label
            └── <Pressable upgradeBtn>
                ├── <AppIcon type="crown" />
                └── <Text> Upgrade Pro
```

---

## 3. Các component dùng chung (`src/components/common/`)

| Component | Được dùng bởi | Ghi chú |
|---|---|---|
| **AppIcon** | HomeScreen, EventDetailsScreen, MenuDrawer, CategoryPill, EventCard, InviteCard, BottomTabBar, AuthIcon | Registry icon: nhận `type`, `color`, `size`, `filled` → render SVG inline |
| **AuthIcon** | AuthField, AuthForm, AuthScreen | Wrapper → `AppIcon` (giữ API cũ `AuthIcon`) |
| **GoogleIcon** | AuthSocialSection → SocialButton | SVG từ `assets/icongoogle.svg` |
| **FacebookIcon** | AuthSocialSection → SocialButton | SVG từ `assets/iconfacebook.svg` |
| **LogoMark** | AuthBrand | SVG từ `assets/Group.svg` |

Mối quan hệ ủy quyền:

```
AuthIcon ──(delegate)──> AppIcon ──(render)──> <Svg><Path/></Svg>
GoogleIcon / FacebookIcon / LogoMark ──(render trực tiếp SVG, không qua AppIcon)
```

---

## 4. Component "local" (khai báo ngay trong file, không export riêng)

| File | Local component | Chức năng |
|---|---|---|
| `AuthSocialSection.jsx` | `SocialButton({ provider })` | Nút đăng nhập Google / Facebook |
| `HomeScreen.jsx` | `MainContent({ onEventPress })` | Danh sách sự kiện (Upcoming + Invite + Nearby) |
| `EventDetailsScreen.jsx` | `GoingRow`, `InfoRow`, `OrganizerSection` | Dòng người tham gia / dòng thông tin / mục organizer |

---

## 5. Data & Theme (không phải component)

- `src/data/events.js` → `categories`, `upcomingEvents`, `nearbyEvents`, `menuItems`
- `src/data/slides.js` → `onboardingSlides`
- `src/theme/colors.js` → `colors` (palette, gradient stops)

---

## 6. Sơ đồ luồng màn hình (điều hướng thủ công bằng state)

```
ONBOARDING ──onFinish──▶ AUTH ──handleLogin──▶ HOME
                              ▲                  │
                              │                  ├── onOpenMenu   → MenuDrawer
                              │                  └── onEventPress → EVENT_DETAILS
                              │                                       │
                              └──────── handleLogout ◀─── onBack ◀────┘
```


