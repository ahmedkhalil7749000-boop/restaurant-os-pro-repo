# دليل التركيب (حوالي 15 دقيقة)

1. أنشئ حساباً مجانياً في supabase.com ثم مشروعاً جديداً.
2. من **SQL Editor** شغّل بالترتيب: `supabase/schema.sql` ثم `supabase/recipes.sql`.
3. من **Authentication → Users** أنشئ مستخدمك (بريد وكلمة مرور).
4. **مهم:** من Authentication → Sign In / Providers عطّل **Allow new users to sign up** حتى لا يسجل أحد غيرك.
5. من Project Settings → API انسخ Project URL و anon public key.
6. على جهازك: `npm install` ثم انسخ `.env.example` إلى `.env` وضع القيمتين، ثم `npm run dev`.
7. للنشر: `npm run build` وارفع مجلد `dist` على Netlify أو Vercel (أضف المتغيرين VITE_SUPABASE_URL و VITE_SUPABASE_ANON_KEY في إعدادات الموقع).

## ملاحظات
- كل عميل يستخدم مشروع Supabase خاصاً به، فبياناته معزولة عن غيره.
- بدون مفاتيح Supabase يعمل التطبيق بوضع تجريبي محلي (بيانات في المتصفح فقط).
- خذ نسخة احتياطية دورية من صفحة الإعدادات.
