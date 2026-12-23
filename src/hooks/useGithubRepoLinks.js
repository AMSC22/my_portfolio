import { useEffect, useState } from 'react';
import { PROFILE } from '../data/profile';

export function useGithubRepoLinks() {
  const [repos, setRepos] = useState([]);

  useEffect(() => {
    let active = true;
    fetch(`https://api.github.com/users/${PROFILE.handle}/repos?sort=updated&per_page=100`)
      .then((res) => (res.ok ? res.json() : []))
      .then((data) => {
        if (active && Array.isArray(data)) {
          setRepos(data.filter((r) => !r.fork));
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const findRepoUrl = (keywords = []) => {
    if (!repos.length || !keywords.length) return null;
    const match = repos.find((repo) => {
      const target = `${repo.name} ${repo.description || ''}`.toLowerCase();
      return keywords.some((kw) => target.includes(kw.toLowerCase()));
    });
    return match ? match.html_url : null;
  };

  return { repos, findRepoUrl };
}
