"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Github, GitFork, Star } from "lucide-react";

type RepoStats = {
  stargazers_count: number;
  forks_count: number;
  language: string | null;
};

const featured = [
  {
    key: "Stock-Market-Price-Prediction_Using-LSTM",
    title: "Stock Market Price Prediction Using LSTM",
    eyebrow: "01 / MACHINE LEARNING",
    description: "An LSTM-based stock forecasting project using historical market data from yfinance, MinMaxScaler preprocessing and 100-day input sequences to compare predicted prices with actual market trends.",
    href: "https://github.com/AnkanIT24/Stock-Market-Price-Prediction_Using-LSTM",
    fallbackLanguage: "Python",
  },
  {
    key: "ai-budget-management-system",
    title: "AI Budget Management System",
    eyebrow: "02 / APPLIED GENERATIVE AI",
    description: "An AI-powered personal finance system combining Spring Boot, Spring AI, LLM integration, secure APIs and a React experience.",
    href: "https://github.com/AnkanIT24/ai-budget-management-system",
    fallbackLanguage: "Java",
  },
];

export default function GithubRepos() {
  const [stats, setStats] = useState<Record<string, RepoStats>>({});

  useEffect(() => {
    let active = true;
    Promise.all(featured.map(async (repo) => {
      try {
        const response = await fetch(`https://api.github.com/repos/AnkanIT24/${repo.key}`, {
          headers: { Accept: "application/vnd.github+json" },
        });
        if (!response.ok) return null;
        const data = await response.json();
        return [repo.key, {
          stargazers_count: data.stargazers_count ?? 0,
          forks_count: data.forks_count ?? 0,
          language: data.language ?? repo.fallbackLanguage,
        }] as const;
      } catch {
        return null;
      }
    })).then((results) => {
      if (!active) return;
      const next: Record<string, RepoStats> = {};
      results.forEach((item) => { if (item) next[item[0]] = item[1]; });
      setStats(next);
    });
    return () => { active = false; };
  }, []);

  return (
    <div className="repo-grid">
      {featured.map((repo) => {
        const live = stats[repo.key];
        return (
          <a className="repo-card" href={repo.href} target="_blank" rel="noreferrer" key={repo.key} data-reveal data-hover-card data-stagger-group>
            <div className="repo-card-top">
              <span className="mono" data-stagger-item>REPOSITORY / {repo.eyebrow}</span>
              <ArrowUpRight size={19} data-stagger-item />
            </div>
            <h3 data-stagger-item>{repo.title}</h3>
            <p data-stagger-item>{repo.description}</p>
            <div className="repo-meta">
              <span data-stagger-item>{live?.language ?? repo.fallbackLanguage}</span>
              <span data-stagger-item><Star size={13} /> {live?.stargazers_count ?? "—"}</span>
              <span data-stagger-item><GitFork size={13} /> {live?.forks_count ?? "—"}</span>
              <span data-stagger-item><Github size={13} /> GitHub</span>
            </div>
          </a>
        );
      })}
      <div className="github-status">
        <Github size={15} /> FEATURED PUBLIC REPOSITORIES · LIVE GITHUB METADATA WHEN AVAILABLE
      </div>
    </div>
  );
}
