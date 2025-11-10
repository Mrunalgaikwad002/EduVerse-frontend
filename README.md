# 🎓 EduVerse Frontend

EduVerse is a full-stack **Online Learning Platform** designed to make learning accessible and interactive.  
The **frontend** is developed using **Next.js**, integrated with **Supabase** for authentication, data storage, and course content management.  
It provides seamless experiences for both **students** (learning, tracking, certification) and **instructors** (content creation, analytics, and management).

---

## 🌟 Project Overview

EduVerse aims to bridge the gap between instructors and learners through a digital platform that offers:
- Easy course creation and management for instructors.
- Secure and personalized learning for students.
- Real-time progress tracking, quizzes, and video-based learning.
- A responsive and user-friendly design similar to modern platforms like Udemy and Coursera.

---

## 🚀 Features

### 🏠 Landing & Authentication
- Beautiful and modern **landing page** displaying platform features.
- Secure **login and registration** system using **Supabase Auth**.
- Authentication includes user roles: **Instructor** and **Student**.
- Fully responsive and designed with **Tailwind CSS** for a clean UI.

#### 🖼️ Screenshots:
![Landing Page](https://github.com/Mrunalgaikwad002/EduVerse-frontend/blob/main/landing%20page.png?raw=true)
![Features](https://github.com/Mrunalgaikwad002/EduVerse-frontend/blob/main/features.png?raw=true)
![Login](https://github.com/Mrunalgaikwad002/EduVerse-frontend/blob/main/login.png?raw=true)
![Register](https://github.com/Mrunalgaikwad002/EduVerse-frontend/blob/main/register.png?raw=true)

---

### 🧑‍🏫 Instructor Dashboard
- Instructors can **create, update, delete, and manage courses**.
- Upload **video lectures** directly to Supabase Storage.
- View and manage enrolled students for each course.
- Analyze student activity and engagement through analytics.
- Update personal profile and settings.
  
#### 🖼️ Screenshots:
![Instructor Dashboard](https://github.com/Mrunalgaikwad002/EduVerse-frontend/blob/main/instructor%20dashboard.png?raw=true)
![Instructor Courses](https://github.com/Mrunalgaikwad002/EduVerse-frontend/blob/main/instructor%20courses.png?raw=true)
![Update Course](https://github.com/Mrunalgaikwad002/EduVerse-frontend/blob/main/instructor%20update%20course.png?raw=true)
![Course Creation](https://github.com/Mrunalgaikwad002/EduVerse-frontend/blob/main/instructor%20course%20creation.png?raw=true)
![Instructor Students](https://github.com/Mrunalgaikwad002/EduVerse-frontend/blob/main/instructor%20students.png?raw=true)
![Instructor Analytics](https://github.com/Mrunalgaikwad002/EduVerse-frontend/blob/main/instructor%20analytics.png?raw=true)
![Instructor Settings](https://github.com/Mrunalgaikwad002/EduVerse-frontend/blob/main/instructor%20settings.png?raw=true)

---

### 👩‍🎓 Student Learning Experience
- Students can **browse and enroll** in courses.
- Access **video lessons**, notes, and quizzes.
- **Progress tracking** shows how much of a course is completed.
- Receive and **download completion certificates**.
- Real-time updates on quiz results and notifications.

#### 🖼️ Screenshots:
![User Dashboard](https://github.com/Mrunalgaikwad002/EduVerse-frontend/blob/main/user%20dashboard.png?raw=true)
![User Courses](https://github.com/Mrunalgaikwad002/EduVerse-frontend/blob/main/user%20course.png?raw=true)
![Course Details](https://github.com/Mrunalgaikwad002/EduVerse-frontend/blob/main/user%20course%20details.png?raw=true)
![Quiz](https://github.com/Mrunalgaikwad002/EduVerse-frontend/blob/main/user%20quiz.png?raw=true)
![Quiz Result](https://github.com/Mrunalgaikwad002/EduVerse-frontend/blob/main/user%20quiz%20result.png?raw=true)
![Progress Tracker](https://github.com/Mrunalgaikwad002/EduVerse-frontend/blob/main/user%20progress%20tracker.png?raw=true)
![Certificates](https://github.com/Mrunalgaikwad002/EduVerse-frontend/blob/main/user%20certificates.png?raw=true)
![Certificate Download](https://github.com/Mrunalgaikwad002/EduVerse-frontend/blob/main/user%20certificate%20download.png?raw=true)
![Notifications](https://github.com/Mrunalgaikwad002/EduVerse-frontend/blob/main/user%20notifications.png?raw=true)
![User Settings](https://github.com/Mrunalgaikwad002/EduVerse-frontend/blob/main/user%20settings.png?raw=true)

---

### 🎬 Video Learning Feature
- Instructors upload lecture videos to **Supabase Storage**.
- Each course is associated with multiple video lessons.
- Videos are securely streamed directly from Supabase URLs.
- Students can view, pause, and continue videos anytime.
- Integrated with progress tracking so every view updates completion %.

---

### 🧠 Quiz & Progress Tracking
- Each module includes short quizzes.
- Real-time scoring and instant results display.
- The user’s progress bar updates after every lesson or quiz.
- Helps learners visualize their overall course completion rate.

---

## 🛠️ Tech Stack

| Layer | Technologies |
|:--|:--|
| Frontend | Next.js, React, Tailwind CSS |
| Database & Auth | Supabase (PostgreSQL + Supabase Auth) |
| Storage | Supabase Storage |
| State Management | React Hooks |
| UI Libraries | Next UI, Recharts, HeroIcons |

---

## ⚙️ Installation Guide

```bash
# Clone the repository
git clone https://github.com/Mrunalgaikwad002/EduVerse-frontend.git

# Navigate to the folder
cd EduVerse-frontend

# Install dependencies
npm install

# Run the development server
npm run dev
