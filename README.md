# 🌲 SisuLearn: Master Finnish with Grit

![SisuLearn Banner](https://images.unsplash.com/photo-1516820208784-270b250306e3?q=80&w=2569&auto=format&fit=crop)

**SisuLearn** is a modern, open-source language learning platform designed to help you master Finnish grammar through structured lessons and spaced repetition. Inspired by the Finnish concept of *Sisu*—stoic determination and resilience—our platform guides you through the complexities of the language with a focus on long-term retention.

## ✨ Features

- **🌲 Structured Learning Path:** A logical progression from basics to advanced grammar, ensuring you build a solid foundation.
- **🧠 Spaced Repetition System (SRS):** Built-in algorithm (SM-2) that schedules reviews at the optimal time to maximize memory retention.
- **📝 Interactive Drills:** Engage with dynamic exercises including multiple-choice and fill-in-the-blank questions.
- **🎨 Nordic Design:** A beautiful, calming interface inspired by the Finnish forests, featuring a "Nordic Forest" color palette.
- **🔥 Streak Tracking:** Stay motivated by tracking your daily learning streaks and XP progress.

## 🛠️ Tech Stack

- **Framework:** [Next.js 15](https://nextjs.org/) (App Router)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/) + [Framer Motion](https://www.framer.com/motion/)
- **Database:** [Supabase](https://supabase.com/) (PostgreSQL)
- **Icons:** [Lucide React](https://lucide.dev/)

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/yourusername/sisulearn.git
    cd sisulearn
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Set up Environment Variables:**
    Create a `.env.local` file in the root directory and add your Supabase credentials:
    ```env
    NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
    NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
    ```

4.  **Run the development server:**
    ```bash
    npm run dev
    ```

5.  **Open your browser:**
    Navigate to [http://localhost:3000](http://localhost:3000) to start learning!

## 📚 Documentation

For a deep dive into the technical architecture, component structure, and data models, please refer to our [Technical Documentation](./DOCUMENTATION.md).

## 🤝 Contributing

We welcome contributions! Whether it's fixing bugs, adding new lessons, or improving the UI, your help is appreciated. Please read our [Contributing Guide](./CONTRIBUTING.md) for more details.

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](./LICENSE) file for details.

---

<div align="center">
  <p>Built with 💚 and 🇫🇮 Sisu</p>
</div>
