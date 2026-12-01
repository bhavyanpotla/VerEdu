"use client";

import { useCallback, useEffect, useState } from "react";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
} from "recharts";

import { LANGUAGES } from "@/lib/languages";
import { getEvents, type TrackerEvent } from "@/lib/tracker";
import StatCard from "@/components/StatCard";

export default function DashboardPage() {
  const [events, setEvents] = useState<TrackerEvent[]>([]);
  const [mounted, setMounted] = useState(false);

  const loadEvents = useCallback(() => {
    setEvents(getEvents());
  }, []);

  useEffect(() => {
    setMounted(true);
    loadEvents();

    window.addEventListener("storage", loadEvents);
    window.addEventListener("vedu-events-updated", loadEvents);

    return () => {
      window.removeEventListener("storage", loadEvents);
      window.removeEventListener("vedu-events-updated", loadEvents);
    };
  }, [loadEvents]);

  const translations = events.filter(
    (event) => event.type === "translate"
  ).length;

  const lessons = events.filter(
    (event) => event.type === "lesson"
  ).length;

  const quizzes = events.filter(
    (event) => event.type === "quiz"
  );

  const quizCount = quizzes.length;

  const averageScore =
    quizCount > 0
      ? Math.round(
          quizzes.reduce((sum, quiz) => {
            const score = quiz.score ?? 0;
            const total = quiz.total ?? 0;

            return sum + (total > 0 ? (score / total) * 100 : 0);
          }, 0) / quizCount
        )
      : 0;

  const languageData = LANGUAGES.map((language) => {
    const languageEvents = events.filter(
      (event) => event.language === language.code
    );

    return {
      language: language.native,
      translations: languageEvents.filter(
        (event) => event.type === "translate"
      ).length,
      lessons: languageEvents.filter(
        (event) => event.type === "lesson"
      ).length,
      quizzes: languageEvents.filter(
        (event) => event.type === "quiz"
      ).length,
    };
  });

  const quizScoreData = quizzes
    .filter(
      (quiz) =>
        typeof quiz.score === "number" &&
        typeof quiz.total === "number" &&
        quiz.total > 0
    )
    .sort((a, b) => a.ts - b.ts)
    .map((quiz, index) => ({
      attempt: `Quiz ${index + 1}`,
      score: Math.round(
        ((quiz.score ?? 0) / (quiz.total ?? 1)) * 100
      ),
      topic: quiz.topic || "General",
    }));

  function clearData() {
    const confirmed = window.confirm(
      "Are you sure you want to clear all learning activity? This cannot be undone."
    );

    if (!confirmed) return;

    localStorage.removeItem("vedu_events");
    setEvents([]);

    window.dispatchEvent(new Event("vedu-events-updated"));
  }

  if (!mounted) {
    return (
      <main className="min-h-screen bg-[#0b0e14] p-8 text-white">
        <div className="mx-auto max-w-7xl animate-pulse">
          <div className="h-10 w-64 rounded-lg bg-white/10" />
          <div className="mt-8 h-48 rounded-2xl bg-white/5" />
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#0b0e14] px-4 py-10 text-white sm:px-8">

      <div className="mx-auto max-w-7xl">

        <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">

          <div>
            <span className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-400">
              LEARNING ANALYTICS
            </span>

            <h1 className="mt-3 text-3xl font-bold sm:text-4xl">
              Your Dashboard
            </h1>

            <p className="mt-2 text-gray-400">
              Track your learning progress and activity.
            </p>
          </div>

          <button
            type="button"
            onClick={clearData}
            disabled={events.length === 0}
            className="rounded-xl border border-red-500/30 px-5 py-3 text-sm font-medium text-red-400 transition hover:bg-red-500/10 disabled:cursor-not-allowed disabled:opacity-30"
          >
            Clear Data
          </button>

        </div>

        {events.length === 0 ? (
          <div className="flex min-h-[400px] flex-col items-center justify-center rounded-2xl border border-white/10 bg-[#151923] px-6 text-center">

            <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-blue-500/10 text-4xl text-blue-400">
              ↗
            </div>

            <h2 className="mt-6 text-2xl font-bold">
              No Learning Activity Yet
            </h2>

            <p className="mt-3 max-w-md text-sm leading-relaxed text-gray-400">
              Your learning statistics will appear here once you start
              translating, completing lessons and taking quizzes.
            </p>

            <a
              href="/quiz"
              className="mt-7 rounded-xl bg-blue-600 px-6 py-3 font-semibold transition hover:bg-blue-500"
            >
              Start Learning →
            </a>

          </div>
        ) : (
          <>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

              <StatCard
                title="Translations"
                value={translations}
                description="Total translations completed"
                icon={<span className="text-xl">文</span>}
                color="text-blue-400"
              />

              <StatCard
                title="Lessons"
                value={lessons}
                description="Total lessons completed"
                icon={<span className="text-xl">▤</span>}
                color="text-purple-400"
              />

              <StatCard
                title="Quizzes"
                value={quizCount}
                description="Total quizzes completed"
                icon={<span className="text-xl">✓</span>}
                color="text-green-400"
              />

              <StatCard
                title="Average Score"
                value={`${averageScore}%`}
                description="Average quiz accuracy"
                icon={<span className="text-xl">↗</span>}
                color="text-yellow-400"
              />

            </div>

            <div className="mt-8 grid gap-6 lg:grid-cols-2">

              <div className="rounded-2xl border border-white/10 bg-[#151923] p-5 sm:p-7">

                <h2 className="text-lg font-semibold">
                  Language Activity
                </h2>

                <p className="mt-1 text-sm text-gray-400">
                  Learning activity across all eight languages.
                </p>

                <div className="mt-8 h-[320px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={languageData}
                      margin={{
                        top: 10,
                        right: 10,
                        left: -20,
                        bottom: 5,
                      }}
                    >
                      <CartesianGrid
                        strokeDasharray="3 3"
                        stroke="#ffffff12"
                      />

                      <XAxis
                        dataKey="language"
                        stroke="#9ca3af"
                        tick={{ fontSize: 12 }}
                      />

                      <YAxis
                        allowDecimals={false}
                        stroke="#9ca3af"
                        tick={{ fontSize: 12 }}
                      />

                      <Tooltip
                        contentStyle={{
                          backgroundColor: "#151923",
                          border: "1px solid #ffffff20",
                          borderRadius: "12px",
                          color: "#ffffff",
                        }}
                      />

                      <Bar
                        dataKey="translations"
                        name="Translations"
                        fill="#3b82f6"
                        radius={[4, 4, 0, 0]}
                      />

                      <Bar
                        dataKey="lessons"
                        name="Lessons"
                        fill="#a78bfa"
                        radius={[4, 4, 0, 0]}
                      />

                      <Bar
                        dataKey="quizzes"
                        name="Quizzes"
                        fill="#22c55e"
                        radius={[4, 4, 0, 0]}
                      />

                    </BarChart>
                  </ResponsiveContainer>
                </div>

                <div className="mt-4 flex flex-wrap gap-5 text-xs text-gray-400">
                  <span>■ Translations</span>
                  <span>■ Lessons</span>
                  <span>■ Quizzes</span>
                </div>

              </div>

              <div className="rounded-2xl border border-white/10 bg-[#151923] p-5 sm:p-7">

                <h2 className="text-lg font-semibold">
                  Quiz Performance
                </h2>

                <p className="mt-1 text-sm text-gray-400">
                  Your quiz scores over time.
                </p>

                {quizScoreData.length > 0 ? (
                  <div className="mt-8 h-[320px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart
                        data={quizScoreData}
                        margin={{
                          top: 10,
                          right: 15,
                          left: -15,
                          bottom: 5,
                        }}
                      >
                        <CartesianGrid
                          strokeDasharray="3 3"
                          stroke="#ffffff12"
                        />

                        <XAxis
                          dataKey="attempt"
                          stroke="#9ca3af"
                          tick={{ fontSize: 11 }}
                        />

                        <YAxis
                          domain={[0, 100]}
                          stroke="#9ca3af"
                          tick={{ fontSize: 12 }}
                          tickFormatter={(value) => `${value}%`}
                        />

                        <Tooltip
                          contentStyle={{
                            backgroundColor: "#151923",
                            border: "1px solid #ffffff20",
                            borderRadius: "12px",
                            color: "#ffffff",
                          }}
                          formatter={(value) => [
                            `${value}%`,
                            "Score",
                          ]}
                          labelFormatter={(label, payload) => {
                            const topic = payload?.[0]?.payload?.topic;
                            return topic
                              ? `${label} · ${topic}`
                              : label;
                          }}
                        />

                        <Line
                          type="monotone"
                          dataKey="score"
                          name="Score"
                          stroke="#3b82f6"
                          strokeWidth={3}
                          dot={{
                            r: 5,
                            fill: "#3b82f6",
                            strokeWidth: 2,
                          }}
                          activeDot={{ r: 7 }}
                        />

                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                ) : (
                  <div className="flex h-[320px] items-center justify-center text-center text-sm text-gray-500">
                    Complete a quiz to see your performance graph.
                  </div>
                )}

              </div>

            </div>

            <div className="mt-8 rounded-2xl border border-white/10 bg-[#151923] p-6">

              <h2 className="text-lg font-semibold">
                Activity Summary
              </h2>

              <p className="mt-2 text-sm text-gray-400">
                You have completed{" "}
                <span className="font-semibold text-white">
                  {events.length}
                </span>{" "}
                learning activities across the platform.
              </p>

              <div className="mt-5 flex flex-wrap gap-3">
                {LANGUAGES.map((language) => {
                  const activityCount = events.filter(
                    (event) => event.language === language.code
                  ).length;

                  if (activityCount === 0) return null;

                  return (
                    <div
                      key={language.code}
                      className="rounded-xl border border-white/10 bg-white/5 px-4 py-3"
                    >
                      <p className="font-semibold text-white">
                        {language.native}
                      </p>

                      <p className="mt-1 text-xs text-gray-400">
                        {activityCount} activities
                      </p>
                    </div>
                  );
                })}
              </div>

            </div>

          </>
        )}

      </div>
    </main>
  );
}