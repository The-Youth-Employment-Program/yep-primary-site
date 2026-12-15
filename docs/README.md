# YEP documentation and proposals

This branch is intentionally separate from `master`.

- Documentation edits, proposals, and research notes live here.
- Pushes to this branch do **not** trigger the GitHub Pages deploy workflow.
- Site code and content remain on `master` and feature branches.
- Do not merge this branch into `master` unless we intentionally want the
  documentation folder back in the deployed repository branch.

## Contents

- `docs/site-audit-2026-12-15.md` — page audit, completed work, and follow-ups
- `docs/proposals/` — proposals and planning notes that are not part of the site

## Worktree

The local docs worktree is:

```bash
/home/brennen/Code/Client/YEP/yep-primary-site-docs
```

## Typical workflow

```bash
cd /home/brennen/Code/Client/YEP/yep-primary-site-docs
# edit docs or add a proposal
git add docs
git commit -m "Docs: ..."
git push origin docs
```

To pull site changes into the docs branch without deploying anything:

```bash
git merge master
```

- `docs/performance-baseline-2026-12-15.md` — before/after size and page-weight baseline
