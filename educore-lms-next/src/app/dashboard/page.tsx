"use client";

import { useEffect, useState } from "react";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/authStore";

export default function DashboardPage() {
  const router = useRouter();

  const user = useAuthStore((state) => state.user);
  const setUser = useAuthStore((state) => state.setUser);
  const clearUser = useAuthStore((state) => state.clearUser);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        setUser({
          uid: currentUser.uid,
          name: currentUser.displayName || "Learner",
          email: currentUser.email || "",
        });
      } else {
        clearUser();
        router.replace("/login");
      }

      setLoading(false);
    });

    return () => unsubscribe();
  }, [setUser, clearUser, router]);

  async function handleLogout() {
    try {
      await signOut(auth);
      clearUser();
      router.replace("/login");
    } catch {
      alert("Logout failed. Please try again.");
    }
  }

  if (loading) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        Loading Dashboard...
      </main>
    );
  }

  if (!user) return null;

  return (
    <main className="min-h-screen bg-gray-100 p-6">
      <nav className="bg-white p-5 rounded-xl shadow flex justify-between items-center">
        <h1 className="text-2xl font-bold text-blue-600">
          EduCore LMS
        </h1>

        <button
          onClick={handleLogout}
          className="bg-red-500 text-white px-5 py-2 rounded-lg"
        >
          Logout
        </button>
      </nav>

      <section className="mt-8 bg-white p-6 rounded-xl shadow">
        <h2 className="text-3xl font-bold">
          Welcome, {user.name}!
        </h2>
        <p className="mt-3">Email: {user.email}</p>
        <p className="mt-2 text-gray-500">User ID: {user.uid}</p>
        <p className="mt-2">
          Welcome to your EduCore learning dashboard.
        </p>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
        <div className="bg-white p-6 rounded-xl shadow">
          <h3 className="text-xl font-bold">My Courses</h3>
          <p className="mt-3 text-gray-500">Explore your enrolled courses.</p>
          <p className="text-3xl font-bold text-blue-600 mt-4">05</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h3 className="text-xl font-bold">Completed Courses</h3>
          <p className="mt-3 text-gray-500">Track your completed courses.</p>
          <p className="text-3xl font-bold text-green-600 mt-4">02</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h3 className="text-xl font-bold">Learning Progress</h3>
          <p className="mt-3 text-gray-500">Keep improving your skills.</p>
          <p className="text-3xl font-bold text-purple-600 mt-4">40%</p>
        </div>
      </section>
    </main>
  );
}