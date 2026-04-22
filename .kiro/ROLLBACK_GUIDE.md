# Rollback Guide - Lightswind Integration

## Current Backup Status

✅ **Backup Created**: `94efc64` - "Backup: Clean portfolio before Lightswind integration - Removed Lovable branding"

This commit contains your working portfolio **before** Lightswind UI integration, with all Lovable branding removed.

## How to Rollback

If you encounter issues with Lightswind and want to return to the previous working version:

### Option 1: Complete Rollback (Recommended if major issues)

```bash
# View commit history to confirm backup
git log --oneline

# Rollback to the backup commit (replace with actual commit hash if different)
git reset --hard 94efc64

# Force push if you've already pushed changes (be careful!)
git push --force origin main
```

### Option 2: Selective Rollback (Keep some changes)

```bash
# Create a new branch to save current work
git checkout -b lightswind-attempt

# Go back to main and reset
git checkout main
git reset --hard 94efc64

# Cherry-pick specific commits you want to keep
git cherry-pick <commit-hash>
```

### Option 3: Revert Specific Files

```bash
# Revert specific files to backup state
git checkout 94efc64 -- src/components/Hero.tsx
git checkout 94efc64 -- src/components/Projects.tsx
# ... add more files as needed
```

## What's Included in the Backup

- ✅ Clean portfolio without Lovable branding
- ✅ Updated package.json (no lovable-tagger)
- ✅ Clean vite.config.ts
- ✅ Professional README.md
- ✅ All working components (Hero, About, Projects, Skills, Experience, Contact)
- ✅ Lightswind components already installed (in case you want to try again)

## Testing Before Committing New Changes

After making Lightswind changes, test thoroughly:

1. Run `npm run build` - ensure no build errors
2. Run `npm run dev` - test in browser
3. Check all sections work correctly
4. Test on mobile devices
5. Check browser console for errors
6. Test form submissions

Only commit if everything works!

## Emergency Restore

If you've lost uncommitted work and need to restore:

```bash
# Check reflog for lost commits
git reflog

# Restore from reflog
git reset --hard HEAD@{n}  # where n is the number from reflog
```

## Contact

If you need help with rollback, the backup commit is: **94efc64**

---

**Last Updated**: November 20, 2025
**Backup Commit**: 94efc64
**Status**: Ready for Lightswind integration
