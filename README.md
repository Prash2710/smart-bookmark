# Smart Bookmark App

## 🔗 Live Application

https://smart-bookmark-delta-three.vercel.app

## 💻 GitHub Repository

https://github.com/Prash2710/smart-bookmark

---

# 📌 Assignment Task

Build and deploy a simple bookmark manager with the following requirements:

1. User can sign up and log in using Google (no email/password — Google OAuth only)
2. A logged-in user can add a bookmark (URL + title)
3. Bookmarks are private to each user (User A cannot see User B’s bookmarks)
4. Bookmark list updates in real time without page refresh
   (If two tabs are open and a bookmark is added in one, it appears in the other)
5. User can delete their own bookmarks
6. App must be deployed on Vercel with a working live URL

---

# 🛠️ Tech Stack Used

* **Frontend:** Next.js (App Router)
* **Authentication:** Supabase Google OAuth
* **Database:** Supabase PostgreSQL
* **Realtime:** Supabase Realtime subscriptions
* **Styling:** Tailwind CSS
* **Deployment:** Vercel

---

# 🚀 Features Implemented

* Google login only (no email/password)
* Secure authentication using Supabase
* Add bookmarks with title and URL
* Delete bookmarks
* Bookmarks are private per user
* Real-time bookmark updates across browser tabs
* Dashboard protected from unauthorized access
* Session persists after page reload
* Fully deployed on Vercel with a live URL

---

# 🔐 Security & Privacy

* Row Level Security (RLS) enabled in Supabase
* Policies implemented:

  * Users can view only their bookmarks
  * Users can insert only their bookmarks
  * Users can delete only their bookmarks
* Multi-user testing performed to ensure isolation

---

# ⚡ Realtime Functionality

* Supabase realtime subscriptions enabled
* Database changes broadcast instantly
* Two browser tabs sync without refresh

---

# 🧪 Testing Performed

The application was tested for:

* Google login success
* Dashboard route protection
* Bookmark creation
* Bookmark deletion
* Real-time updates across tabs
* Session persistence after refresh
* Multi-user privacy validation
* Production testing on Vercel

---

# ⚠️ Problems Faced & Solutions

## 1. Google OAuth redirect errors

**Issue:** `redirect_uri_mismatch` during login
**Solution:** Added correct redirect URI in Google Cloud Console and Supabase.

---

## 2. Dashboard showing "Not Found" after deployment

**Issue:** Supabase Site URL not configured for production.
**Solution:** Updated Supabase Authentication → URL configuration with Vercel domain.

---

## 3. Session lost after refresh

**Issue:** Dashboard rendered before Supabase session loaded.
**Solution:** Implemented `supabase.auth.getSession()` before rendering UI.

---

## 4. Realtime not working initially

**Issue:** Bookmarks table not added to Supabase realtime publication.
**Solution:** Executed SQL:

```sql
alter publication supabase_realtime add table public.bookmarks;
```

---

## 5. Privacy issues during early testing

**Issue:** Multiple users could access same bookmarks.
**Solution:** Implemented proper Row Level Security policies.

---

# 🌍 Deployment

Application deployed on Vercel using the following process:

1. Project pushed to GitHub repository
2. Repository imported into Vercel
3. Environment variables configured:

   * NEXT_PUBLIC_SUPABASE_URL
   * NEXT_PUBLIC_SUPABASE_ANON_KEY
4. Supabase production URLs configured
5. Google OAuth verified for production
6. Application tested using live URL

---

# 📂 Project Structure

```
smart-bookmark/
│
├── app/
│   ├── page.tsx
│   └── dashboard/page.tsx
│
├── lib/
│   └── supabaseClient.ts
│
├── public/
├── README.md
├── package.json
```

---

# 📌 Submission Requirements Completed

* Live Vercel URL provided
* Public GitHub repository provided
* README.md included with:

  * project overview
  * tech stack
  * features
  * problems faced and solutions

---

# 👤 Author

**Prash2710**

---

# 🏁 Final Notes

This project fulfills all assignment requirements:

* Next.js App Router implemented
* Supabase Auth, Database, and Realtime used
* Tailwind CSS for styling
* Google OAuth login only
* Private user bookmarks
* Real-time synchronization
* Deployed on Vercel with working live URL
