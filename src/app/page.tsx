"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { createClient } from "@/utils/supabase/client";
import { User } from "@supabase/supabase-js";

export default function Home() {
  const [user, setUser] = useState<User | null>(null);
  const supabase = createClient();

  useEffect(() => {
    const getUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      setUser(user);
    };
    getUser();
  }, [supabase.auth]);

  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      {/* Navigation */}
      <nav className="flex items-center justify-between px-6 py-4 max-w-7xl mx-auto">
        <div className="text-2xl font-bold text-primary flex items-center gap-2">
          <span>🌲</span> SisuLearn
        </div>
        <div className="flex gap-4">
          {user ? (
            <Link
              href="/dashboard"
              className="px-4 py-2 bg-primary text-white rounded-full font-semibold hover:bg-opacity-90 transition-all shadow-md"
            >
              Go to Dashboard
            </Link>
          ) : (
            <>
              <Link
                href="/auth"
                className="px-4 py-2 text-primary font-semibold hover:text-opacity-80 transition-colors"
              >
                Log In
              </Link>
              <Link
                href="/auth"
                className="px-4 py-2 bg-primary text-white rounded-full font-semibold hover:bg-opacity-90 transition-all shadow-md"
              >
                Get Started
              </Link>
            </>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center px-4 py-20 md:py-32 max-w-4xl mx-auto">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-7xl font-bold text-primary mb-6 tracking-tight"
        >
          Master Finnish with <span className="text-accent">Sisu</span>.
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-xl text-gray-600 mb-10 max-w-2xl"
        >
          A structured, grammar-first approach to learning Finnish.
          Built with spaced repetition to ensure you never forget what you learn.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          {user ? (
            <Link
              href="/dashboard"
              className="px-8 py-4 bg-primary text-white text-lg rounded-full font-bold hover:bg-opacity-90 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              Continue Learning
            </Link>
          ) : (
            <Link
              href="/auth"
              className="px-8 py-4 bg-primary text-white text-lg rounded-full font-bold hover:bg-opacity-90 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              Start Learning Free
            </Link>
          )}
        </motion.div>
      </section>

      {/* The Sisu Method */}
      <section className="bg-white py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-primary mb-16">
            The Sisu Method
          </h2>
          <div className="grid md:grid-cols-3 gap-12">
            {/* Feature 1 */}
            <div className="flex flex-col items-center text-center p-6 rounded-2xl bg-background hover:shadow-lg transition-shadow">
              <div className="text-6xl mb-6">🗺️</div>
              <h3 className="text-xl font-bold text-primary mb-4">Structured Path</h3>
              <p className="text-gray-600">
                No more random vocabulary. Follow a logical journey through Finnish grammar, from basics to advanced concepts.
              </p>
            </div>
            {/* Feature 2 */}
            <div className="flex flex-col items-center text-center p-6 rounded-2xl bg-background hover:shadow-lg transition-shadow">
              <div className="text-6xl mb-6">🧠</div>
              <h3 className="text-xl font-bold text-primary mb-4">Spaced Repetition</h3>
              <p className="text-gray-600">
                Our smart algorithm schedules reviews at the perfect time, ensuring you remember what you've learned.
              </p>
            </div>
            {/* Feature 3 */}
            <div className="flex flex-col items-center text-center p-6 rounded-2xl bg-background hover:shadow-lg transition-shadow">
              <div className="text-6xl mb-6">🔥</div>
              <h3 className="text-xl font-bold text-primary mb-4">Sisu Tracking</h3>
              <p className="text-gray-600">
                Build your resilience. Track your daily streaks and watch your Finnish skills grow day by day.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof / Motivation */}
      <section className="py-20 px-4 text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-primary mb-6">
            Built for Serious Learners
          </h2>
          <p className="text-xl text-gray-600 mb-10">
            "Sisu" is a Finnish concept described as stoic determination, tenacity of purpose, grit, bravery, resilience, and hardiness.
            <br /><br />
            SisuLearn is free and open source, designed to help you find your inner Sisu.
          </p>
          <Link
            href="/auth"
            className="text-primary font-bold text-lg hover:underline"
          >
            Join the community &rarr;
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary text-white py-8 text-center">
        <p>&copy; {new Date().getFullYear()} SisuLearn. All rights reserved.</p>
      </footer>
    </div>
  );
}
