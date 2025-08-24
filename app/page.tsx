/* eslint-disable @next/next/no-img-element */
/* eslint-disable react/no-unescaped-entities */
import Image from "next/image";
import RefreshButton from "./components/RefreshButton";
import { LoginLink, LogoutLink } from "@kinde-oss/kinde-auth-nextjs/components";
import { getKindeServerSession } from "@kinde-oss/kinde-auth-nextjs/server";
import { Suspense } from "react";

async function DynamicUserInfo() {
  const { getUser } = getKindeServerSession();
  const user = await getUser();
  const response = await fetch("https://api.github.com/zen", {
    cache: "no-store",
    headers: {
      Authorization: `Bearer ${process.env.GITHUB_ACCESS_TOKEN}`,
      "User-Agent": "PPR-Demo-App",
    },
  });
  const quote = await response.text();

  return (
    <div className="bg-blue-50 dark:bg-blue-900/20 p-6 rounded-lg border border-blue-200 dark:border-blue-800">
      <h3 className="text-lg font-semibold text-blue-900 dark:text-blue-100 mb-2">
        🔄 Dynamic User Content (PPR)
      </h3>
      {user ? (
        <div className="space-y-2">
          <p className="text-blue-800 dark:text-blue-200">
            Welcome back,{" "}
            <span className="font-bold">{user.given_name || user.email}</span>!
          </p>
          <p className="text-blue-800 dark:text-blue-200 text-sm">
            Email: <span className="font-mono">{user.email}</span>
          </p>
          <p className="text-blue-800 dark:text-blue-200 text-sm">
            GitHub Zen: <span className="font-mono italic">"{quote}"</span>
          </p>
        </div>
      ) : (
        <div className="space-y-2">
          <p className="text-blue-800 dark:text-blue-200">
            Sign in to see personalized content
          </p>
          <p className="text-blue-800 dark:text-blue-200 text-sm">
            GitHub Zen: <span className="font-mono italic">"{quote}"</span>
          </p>
        </div>
      )}
      <p className="text-xs text-blue-600 dark:text-blue-400 mt-2">
        This content is dynamically rendered using authentication
      </p>
    </div>
  );
}

// Another async component with user-specific data
async function DynamicServerStats() {
  const { getUser } = getKindeServerSession();
  const user = await getUser();

  await new Promise((resolve) => setTimeout(resolve, 10000));
  // Fetch some real dynamic data with GitHub token
  const response = await fetch("https://api.github.com/repos/vercel/next.js", {
    cache: "no-store",
    headers: {
      Authorization: `Bearer ${process.env.GITHUB_ACCESS_TOKEN}`,
      "User-Agent": "PPR-Demo-App",
    },
  });
  const data = await response.json();

  return (
    <div className="bg-green-50 dark:bg-green-900/20 p-6 rounded-lg border border-green-200 dark:border-green-800">
      <h3 className="text-lg font-semibold text-green-900 dark:text-green-100 mb-2">
        📊 Next.js GitHub Stats
      </h3>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <p className="text-green-800 dark:text-green-200 text-sm">Stars</p>
          <p className="font-mono font-bold text-xl text-green-900 dark:text-green-100">
            {data.stargazers_count.toLocaleString()}
          </p>
        </div>
        <div>
          <p className="text-green-800 dark:text-green-200 text-sm">Forks</p>
          <p className="font-mono font-bold text-xl text-green-900 dark:text-green-100">
            {data.forks_count.toLocaleString()}
          </p>
        </div>
      </div>
      {user && (
        <div className="mt-3 pt-3 border-t border-green-300 dark:border-green-700">
          <p className="text-green-800 dark:text-green-200 text-sm">
            Hey {user.given_name || "there"}, these stats update dynamically!
          </p>
        </div>
      )}
      <p className="text-xs text-green-600 dark:text-green-400 mt-2">
        Real-time GitHub repository stats with user context
      </p>
    </div>
  );
}

// Auth component to handle login/logout
async function AuthSection() {
  const { getUser } = getKindeServerSession();
  const user = await getUser();

  return (
    <div className="bg-purple-50 dark:bg-purple-900/20 p-6 rounded-lg border border-purple-200 dark:border-purple-800 w-full">
      <h3 className="text-lg font-semibold text-purple-900 dark:text-purple-100 mb-3">
        🔐 Authentication Demo
      </h3>
      {user ? (
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            {user.picture && (
              <img
                src={`https://avatar.vercel.sh/${user.email}`}
                alt="Profile"
                className="w-10 h-10 rounded-full"
              />
            )}
            <div>
              <p className="text-purple-800 dark:text-purple-200 font-medium">
                {user.given_name} {user.family_name}
              </p>
              <p className="text-purple-600 dark:text-purple-400 text-sm">
                {user.email}
              </p>
            </div>
          </div>
          <LogoutLink className="inline-block bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg transition-colors">
            Sign out
          </LogoutLink>
        </div>
      ) : (
        <div className="space-y-3">
          <p className="text-purple-800 dark:text-purple-200">
            Sign in to see how PPR works with user authentication
          </p>
          <LoginLink className="inline-block bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg transition-colors">
            Sign in
          </LoginLink>
        </div>
      )}
      <p className="text-xs text-purple-600 dark:text-purple-400 mt-2">
        Authentication state is checked server-side, making this component
        dynamic
      </p>
    </div>
  );
}

export default function Home() {
  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <main className="flex flex-col gap-8 row-start-2 items-center sm:items-start max-w-4xl w-full">
        {/* Static content - pre-rendered */}
        <div className="text-center sm:text-left">
          <Image
            className="dark:invert mx-auto sm:mx-0"
            src="/next.svg"
            alt="Next.js logo"
            width={180}
            height={38}
            priority
          />
          <h1 className="text-3xl font-bold mt-4 mb-2">PPR + Auth Demo</h1>
          <p className="text-gray-600 dark:text-gray-400">
            Partial Pre-rendering with authentication and dynamic content
          </p>
        </div>

        {/* Static section */}
        <div className="bg-gray-50 dark:bg-gray-900/50 p-6 rounded-lg border border-gray-200 dark:border-gray-700 w-full">
          <h2 className="text-xl font-semibold mb-3">⚡ Static Content</h2>
          <p className="text-gray-700 dark:text-gray-300 mb-4">
            This section is statically pre-rendered at build time and served
            instantly. The layout, styling, and this text are all cached and
            served from the edge.
          </p>
          <ol className="font-mono list-inside list-decimal text-sm/6 space-y-1">
            <li>Static HTML is pre-generated</li>
            <li>Served instantly from cache</li>
            <li>Perfect for content that doesn't change</li>
          </ol>
        </div>

        {/* Authentication section */}

        <Suspense fallback={<div>Loading...</div>}>
          <AuthSection />
        </Suspense>

        {/* Dynamic sections with Suspense boundaries */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
          <Suspense fallback={<div>Loading...</div>}>
            <DynamicUserInfo />
          </Suspense>

          <Suspense fallback={<div>Loading...</div>}>
            <DynamicServerStats />
          </Suspense>
        </div>

        {/* Instructions */}
        <div className="bg-yellow-50 dark:bg-yellow-900/20 p-6 rounded-lg border border-yellow-200 dark:border-yellow-800 w-full">
          <h3 className="text-lg font-semibold text-yellow-900 dark:text-yellow-100 mb-2">
            🚀 How PPR + Auth Works Here
          </h3>
          <ul className="text-yellow-800 dark:text-yellow-200 space-y-1 text-sm">
            <li>• Components use authentication session to trigger PPR</li>
            <li>• Static content loads immediately</li>
            <li>• Dynamic sections show loading skeletons</li>
            <li>• User authentication and API data stream in when ready</li>
            <li>• Sign in to see personalized dynamic content</li>
          </ul>
        </div>

        {/* Action buttons */}
        <div className="flex gap-4 items-center flex-col sm:flex-row w-full justify-center">
          <RefreshButton />
          <a
            className="rounded-full border border-solid border-black/[.08] dark:border-white/[.145] transition-colors flex items-center justify-center hover:bg-[#f2f2f2] dark:hover:bg-[#1a1a1a] hover:border-transparent font-medium text-sm sm:text-base h-10 sm:h-12 px-4 sm:px-5"
            href="#"
            target="_blank"
            rel="noopener noreferrer"
          >
            📚 Learn about Auth
          </a>
        </div>
      </main>

      <footer className="row-start-3 flex gap-6 flex-wrap items-center justify-center text-sm text-gray-500 dark:text-gray-400">
        <span>🎯 Static Shell</span>
        <span>🔐 Auth State</span>
        <span>⚡ Dynamic Islands</span>
        <span>🔄 Streaming UI</span>
      </footer>
    </div>
  );
}
