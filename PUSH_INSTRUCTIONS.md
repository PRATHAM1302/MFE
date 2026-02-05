# Push to new repo (branch: mfe-v1-cursor)

## 1. Create a new repository

- **GitHub:** https://github.com/new  
- **GitLab:** https://gitlab.com/projects/new  
- **Azure DevOps:** create a new repo in your project  

Create it **empty** (no README, no .gitignore).

## 2. Add remote and push

Replace `YOUR_USERNAME` and `YOUR_REPO` with your actual repo URL.

**HTTPS:**
```bash
cd "d:\L&T FINANCE\MFE"
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin mfe-v1-cursor
```

**SSH:**
```bash
git remote add origin git@github.com:YOUR_USERNAME/YOUR_REPO.git
git push -u origin mfe-v1-cursor
```

## 3. Optional: push main branch too

```bash
git push -u origin master
```

---

Current state:
- **Branch:** `mfe-v1-cursor` exists and has the full MFE codebase (1 commit).
- **Branch:** `master` has the same commit.
- **Remote:** none yet — add `origin` with the URL above, then push.
