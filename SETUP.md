# 🚀 راهنمای راه‌اندازی سایت و دامنه `leilalz.ir`

این ریپو دو نقش دارد:
1. **پروفایل گیتهاب**: فایل `README.md` روی `https://github.com/leilawalz` نمایش داده می‌شود.
2. **سایت شخصی**: محتویات پوشه `docs/` با GitHub Pages روی `https://leilalz.ir` منتشر می‌شود.

---

## 1) تنظیمات GitHub Pages (inside GitHub)

1. وارد [ریپو leilawalz](https://github.com/leilawalz/leilawalz) شو → **Settings** → **Pages**.
2. در بخش **Build and deployment**:
   - **Source**: `Deploy from a branch`
   - **Branch**: `main`
   - **Folder**: `/docs`
   - کلیک **Save**
3. چند دقیقه صبر کن تا اولین دیپلوی موفق شود؛ آدرس موقت سایت:
   `https://leilawalz.github.io/`
4. بعد از تنظیم DNS (مرحله ۲)، در همان صفحه **Pages**:
   - در فیلد **Custom domain** بنویس: `leilalz.ir` → **Save**
   - وقتی تیک سبز DNS تأیید شد، گزینه **Enforce HTTPS** را روشن کن ✅
5. در صفحه اصلی ریپو، کنار **About**:
   - Description بذار: `Personal portfolio & GitHub profile`
   - Website: `https://leilalz.ir`
   - Topics: `portfolio`, `web-development`, `github-pages`

> 💡 فایل `docs/CNAME` از قبل با مقدار `leilalz.ir` در ریپو هست تا دامنه موقع هر دیپلوی حفظ شود.

---

## 2) تنظیمات Cloudflare برای دامنه `leilalz.ir`

### الف) اضافه کردن دامنه به Cloudflare
1. در [dash.cloudflare.com](https://dash.cloudflare.com) روی **Add a site** بزن و `leilalz.ir` رو وارد کن (پلن Free کافیه).
2. Cloudflare دو **Nameserver** بهت میده (مثل `xxx.ns.cloudflare.com`).
3. وارد پنل ثبت‌نام‌کننده دامنه‌ات (برای `.ir` معمولاً پنل سایت ثبت‌نام / IRNIC) شو و Nameserverها رو به مقدارهای Cloudflare تغییر بده.
4. تا تأیید شدن Nameserverها (معمولاً چند دقیقه تا چند ساعت) صبر کن.

### ب) تنظیم رکورد DNS
در Cloudflare → دامنه `leilalz.ir` → **DNS** → **Records** → **Add record**:

| Type | Name | Target / Value | Proxy status |
| --- | --- | --- | --- |
| `CNAME` | `@` (یا `leilalz.ir`) | `leilawalz.github.io` | **DNS only** (ابر خاکستری ☁️) |
| `CNAME` | `www` (اختیاری) | `leilawalz.github.io` | **DNS only** (ابر خاکستری ☁️) |

- **حتماً Proxy رو خاموش (DNS only) بذار**؛ GitHub Pages گواهی SSL خودش رو صادر می‌کند و با پراکسی Cloudflare در حالت پیش‌فرض («Flexible») ممکن است Redirect Loop یا خطای TLS پیش بیاید.
- اگر بعداً خواستی پراکسی Cloudflare (ابر نارنجی) را روشن کنی، حتماً در **SSL/TLS → Overview** حالت رو روی **Full (strict)** بذار.
- نیازی به رکورد A یا AAAA نیست. Cloudflare CNAME را در ریشه دامنه (CNAME flattening) پشتیبانی می‌کند.

### ج) تأیید
```powershell
nslookup leilalz.ir
```
باید `leilawalz.github.io` به‌عنوان CNAME نشان داده شود. سپس در GitHub Pages دامنه را Save کن و **Enforce HTTPS** را روشن کن.

---

## 3) تنظیمات پروفایل گیتهاب

- [Settings → Profile](https://github.com/settings/profile):
  - **Name**: نام نمایشی‌ات
  - **Bio**: معرفی کوتاه (مثلاً `Student & aspiring web developer | Learning in public 🌱`)
  - **Website**: `https://leilalz.ir`
  - لینک‌های اجتماعی را اضافه کن
- چون نام ریپو با نام کاربری برابر است (`leilawalz/leilawalz`)، فایل `README.md` **خودکار** بالای صفحه پروفایل تو نمایش داده می‌شود؛ کاری اضافه لازم نیست.
- برای دیدن بهتر، این ریپو را در پروفایل **Pin** کن.

---

## 4) ویرایش سایت و اضافه کردن پروژه

تمام محتوا در یک فایل است: **`docs/assets/js/data.js`**

- `displayName` و `email`: نام و ایمیل خودت رو بذار
- `projects`: برای هر پروژه دستی یک شیء اضافه کن
- **راه سریع‌تر**: هر ریپو عمومی جدید بسازی و براش Description بذاری، با `fetchFromGitHub: true` به‌صورت خودکار در بخش پروژه‌ها ظاهر می‌شود.
- متن‌های فارسی/انگلیسی در `i18n.fa` و `i18n.en` قابل ویرایش‌اند.

### پیش‌نمایش محلی
```powershell
cd docs
python -m http.server 8000
```
بعد `http://localhost:8000` رو در مرورگر باز کن.

### دیپلوی تغییرات
```bash
git add .
git commit -m "feat: add my new project"
git push
```
هر پوش به `main` طی ۱ تا ۲ دقیقه روی `leilalz.ir` منتشر می‌شود.

---

## 5) عیب‌یابی سریع

| مشکل | راه حل |
| --- | --- |
| صفحه 404 در `leilalz.ir` | در Pages مطمئن شو Branch=`main` و Folder=`/docs` است و `docs/index.html` وجود دارد |
| «DNS check unsuccessful» | رکورد CNAME رو با ابر خاکستری ببین، صبر کن و دوباره Save کن |
| خطای SSL / Redirect Loop | Cloudflare Proxy رو DNS only بذار یا SSL/TLS رو Full (strict) کن |
| README روی پروفایل نشون نمیده | ریپو Public باشد، نامش دقیقاً `leilawalz` باشد و `README.md` روی `main` باشد |
| پروژه‌های گیتهاب لود نمیشن | محدودیت ناشناس API (۶۰ درخواست/ساعت) است؛ پروژه‌ها از `data.js` نمایش داده می‌شوند |
