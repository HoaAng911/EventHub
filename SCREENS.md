# Danh sách màn hình EventHub

Đối chiếu giữa trang Figma **"Free Design File"** (24 frame) và code trong `src/`.

- Figma (bản draft): https://www.figma.com/design/u1zzV60fMNcDKESZltkV1k/Event-Booking-App--EventHub--Community---Community---Copy-?node-id=696-23686
- Điều hướng: `src/navigation/AppNavigator.jsx` (native stack, màn đầu tiên là `Splash`)

## Bảng tổng hợp

| # | Frame Figma | Node ID | Route | File | Mở từ đâu |
|---|---|---|---|---|---|
| 1 | Splash Screen | 704:8069 | `Splash` | `src/screens/splash/SplashScreen.jsx` | Màn mở app, tự chuyển sau 1,5s |
| 2 | Onboarding 1 | 704:8006 | `Onboarding` | `src/screens/onboarding/OnboardingScreen.jsx` | Sau Splash |
| 3 | Onboarding 2 | 704:7942 | `Onboarding` | (cùng file, slide 2) | Vuốt / Next |
| 4 | Onboarding 3 | 704:7878 | `Onboarding` | (cùng file, slide 3) | Vuốt / Next |
| 5 | Sign in | 704:7752 | `Auth` | `src/screens/auth/AuthScreen.jsx` | Skip / Next cuối Onboarding |
| 6 | Sign up | 704:7593 | `Auth` | (cùng file, `mode = 'signup'`) | "Sign up" ở màn Sign in |
| 7 | Verification | 704:7485 | `Verification` | `src/screens/auth/VerificationScreen.jsx` | Sau Sign up hoặc Reset Password |
| 8 | Resset Password | 704:7218 | `ResetPassword` | `src/screens/auth/ResetPasswordScreen.jsx` | "Forgot Password?" |
| 9 | Home | 704:6768 | `Home` | `src/screens/home/HomeScreen.jsx` | Sau đăng nhập |
| 10 | Menu White | 704:4885 | — (overlay) | `src/screens/menu/MenuDrawer.jsx` | Nút menu ở Home |
| 11 | Event Details | 704:6664 | `EventDetails` | `src/screens/eventDetails/EventDetailsScreen.jsx` | Bấm thẻ sự kiện |
| 12 | Map View | 704:6470 | `MapView` | `src/screens/map/MapViewScreen.jsx` | Tab **Map** |
| 13 | Search- White Bar | 704:6183 | `Search` | `src/screens/search/SearchScreen.jsx` | Ô Search ở Home |
| 14 | Empty Events | 704:6055 | `Events` | `src/screens/events/EventsScreen.jsx` | Tab **Events** |
| 15 | See All Events | 704:5795 | `SeeAllEvents` | `src/screens/events/SeeAllEventsScreen.jsx` | "See All" ở Home, "Explore Events" |
| 16 | Filter | 704:8095 | `Filter` | `src/screens/filter/FilterScreen.jsx` | Nút Filters ở Home / Search |
| 17 | My Profile | 704:6394 | `MyProfile` | `src/screens/profile/MyProfileScreen.jsx` | Tab **Profile** |
| 18 | Organizer Profile- About | 704:5541 | `OrganizerProfile` | `src/screens/organizer/OrganizerProfileScreen.jsx` | Bấm người tổ chức ở Event Details |
| 19 | Organizer Profile- Event | 704:5277 | `OrganizerProfile` | (cùng file, tab EVENT) | Tab EVENT |
| 20 | Organizer Profile- Review | 704:5138 | `OrganizerProfile` | (cùng file, tab REVIEWS) | Tab REVIEWS |
| 21 | Notification | 704:4803 | `Notification` | `src/screens/notification/NotificationScreen.jsx` | Chuông ở Home |
| 22 | Empty Notification | 704:8271 | `Notification` | (cùng file, trạng thái rỗng) | Khi không có thông báo |
| 23 | Invite Friend v1 | 704:5643 | — (bottom sheet) | `src/components/sheets/InviteFriendSheet.jsx` | Nút Invite ở Event Details |
| 24 | Share | 704:4979 | — (bottom sheet) | `src/components/sheets/ShareSheet.jsx` | Nút chia sẻ ở Event Details |

24 frame Figma được code thành 17 route, 1 menu overlay và 2 bottom sheet. Các frame cùng loại được gộp vào chung một màn (Onboarding, Sign in/up, Organizer, Notification).

## Luồng điều hướng chính

```
Splash → Onboarding → Auth (Sign in)
                        ├─ Forgot Password → ResetPassword → Verification → Auth
                        ├─ Sign up → Verification → Home
                        └─ Sign in → Home
Home
 ├─ Menu (overlay)        ├─ Search → Filter
 ├─ Notification          ├─ Filter
 ├─ See All → SeeAllEvents → EventDetails
 └─ Thanh tab: Explore | Events | (+) | Map | Profile
EventDetails
 ├─ Share (sheet)   ├─ Invite (sheet)   └─ Organizer → OrganizerProfile
```

## Component dùng chung

| Component | File | Dùng ở |
|---|---|---|
| `PrimaryButton` | `src/components/common/PrimaryButton.jsx` | Verification, Reset Password, Events, Invite |
| `ScreenHeader` | `src/components/common/ScreenHeader.jsx` | Các màn có thanh tiêu đề + nút back |
| `EventListCard` | `src/components/common/EventListCard.jsx` | See All, Map View, Organizer (tab Event) |
| `BottomSheet` | `src/components/common/BottomSheet.jsx` | Invite Friend, Share |
| `AppIcon` | `src/components/common/AppIcon.jsx` | Bộ icon SVG toàn app |
| `LogoMark` | `src/components/common/LogoMark.jsx` | Splash, Sign in |

## Dữ liệu và ảnh

- `src/data/events.js`: sự kiện ở Home, danh mục, menu.
- `src/data/community.js`: See All Events, Organizer, bạn bè (Invite), các mục chia sẻ (Share).
- `assets/images/figma/`: ảnh export từ Figma qua MCP (6 ảnh sự kiện, bản đồ, avatar organizer, 4 avatar bạn bè).

## Còn thiếu / khác Figma

- 6 avatar Invite (Cristofer, David Silbia, Rocks Velkeinjen, Cristofer Nolan, Jhon Wick, Zenifero Bolex) và 3 avatar Review chưa tải được vì hết lượt gọi MCP của gói Figma Starter. Các chỗ này đang hiện chữ viết tắt.
- Icon mạng xã hội ở Share là chữ cái trên nền gradient, chưa phải logo thật.
- Map View dùng ảnh bản đồ tĩnh, chưa phải bản đồ tương tác.
- Tab nút (+) ở thanh dưới chưa mở màn nào (Figma không có màn tạo sự kiện).
- Filter: còn 3 TODO (áp dụng bộ lọc, chọn ngày, chọn địa điểm).
