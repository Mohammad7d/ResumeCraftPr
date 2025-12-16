# إعداد المشروع — تثبيت Node و npm على Windows

مشكلة: عند تشغيل `npm install` ظهرت الرسالة "npm : The term 'npm' is not recognized" — دليل على أن Node.js/npm غير مثبتين أو غير مُضمَّنين في PATH.

الخطوات المقترحة (اختر طريقة واحدة):

1) التثبيت السهل عبر winget (Windows 10/11)
- افتح PowerShell كمسؤول ثم شغّل:
  - winget install -e --id OpenJS.NodeJS.LTS
- بعد الانتهاء:
  - node -v
  - npm -v

2) التثبيت عبر المثبّت الرسمي
- نزّل المثبّت من موقع Node.js (اختر LTS) ثم نفّذ المثبّت.
- بعد التثبيت تحقق:
  - node -v
  - npm -v

3) إذا تفضّل إدارة نسخ Node متعددة: استخدم nvm-windows
- نزّل nvm-setup.exe من صفحة nvm-windows repo ونفّذ التثبيت.
- أمثلة أوامر nvm:
  - nvm install lts
  - nvm use lts
  - node -v
  - npm -v

بعد التأكد من وجود npm:
- ادخل إلى مجلد المشروع:
  - cd "C:\Users\77182\OneDrive\Desktop\ResumeCraftPro"
- ثبّت الحزم:
  - npm install
- شغّل المشروع (حسب package.json):
  - npm run dev
  - أو لتشغيل الخادم: npm run server:dev

ملاحظات سريعة:
- تأكد أن PowerShell/ terminal يعاد فتحه بعد تثبيت Node لتتحقّق التغييرات في PATH.
- إذا ظهرت مشاكل أخرى أثناء npm install، انسخ رسالة الخطأ وسأساعدك بصورة دقيقة.
