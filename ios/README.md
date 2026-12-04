# نسخة الآيفون — الحالة والخطوات الباقية

جاهز: مشروع Swift (WKWebView + basma://app)، دخول آبل/جوجل، FCM، تحديث صامت، حذف الحساب (بالموقع).
يبني ويشتغل على المحاكي عبر .github/workflows/ios.yml (صورة الشاشة بفرع ios-shots).

Bundle ID: app.basma.sixth

باقي بعد تفعيل حساب Apple Developer:
1. Firebase → Add app → iOS بالـ Bundle ID أعلاه → نزّل GoogleService-Info.plist وحطه بـ ios/Basma/
2. Firebase → Authentication → Sign-in method → فعّل Apple
3. Apple Developer → Keys → مفتاح APNs (.p8) → ارفعه بـ Firebase → Project settings → Cloud Messaging
4. شهادة التوقيع + Provisioning profile كـ GitHub Secrets، وخطوة archive + رفع لـ App Store Connect
5. صور الشاشة، الوصف، استبيان الخصوصية، والإرسال للمراجعة
