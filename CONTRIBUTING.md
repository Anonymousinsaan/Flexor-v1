# Flexor Suite — Contributing Guidelines

**Version:** 1.0  
**Date:** July 21, 2026  
**Status:** Active Development  
**Repository:** [Anonymousinsaan/Flexor-v1](https://github.com/Anonymousinsaan/Flexor-v1)

---

## 1. Welcome!

Thank you for your interest in contributing to Flexor Suite! This document provides guidelines and instructions for contributing to this project.

### 1.1 What We're Building

Flexor Suite is an AI-powered viral video creation tool. We're building a platform that helps creators generate professional short-form video content using AI.

### 1.2 How You Can Contribute

- **Code**: Fix bugs, add features, improve performance
- **Documentation**: Improve README, add guides, fix typos
- **Design**: UI/UX improvements, accessibility enhancements
- **Testing**: Write tests, report bugs, verify fixes
- **Community**: Help others, answer questions, share feedback

---

## 2. Getting Started

### 2.1 Prerequisites

Before contributing, ensure you have:
- **Node.js** ≥ 18
- **Bun** (recommended) or npm
- **Git**
- **GitHub Account**

### 2.2 Fork and Clone

```bash
# Fork the repository on GitHub

# Clone your fork
git clone https://github.com/YOUR_USERNAME/Flexor-v1.git
cd Flexor-v1

# Add upstream remote
git remote add upstream https://github.com/Anonymousinsaan/Flexor-v1.git

# Checkout V1 branch (main development branch)
git checkout V1
```

### 2.3 Install Dependencies

```bash
bun install
# or
npm install
```

### 2.4 Environment Setup

```bash
# Copy environment template
cp .env.example .env

# Edit .env with your API keys (see README.md for required keys)
```

### 2.5 Start Development

```bash
bun run dev
# Server runs at http://localhost:3000
```

---

## 3. Development Workflow

### 3.1 Branch Naming

Use descriptive branch names with prefixes:

| Prefix | Purpose | Example |
|--------|---------|---------|
| `feat/` | New features | `feat/add-export-button` |
| `fix/` | Bug fixes | `fix/auth-session-persistence` |
| `docs/` | Documentation | `docs/update-readme` |
| `refactor/` | Code refactoring | `refactor/extract-auth-service` |
| `test/` | Tests | `test/add-component-tests` |
| `chore/` | Maintenance | `chore/update-dependencies` |

### 3.2 Creating a Branch

```bash
# Ensure you're on V1 and up to date
git checkout V1
git pull upstream V1

# Create and switch to your branch
git checkout -b feat/your-feature-name
```

### 3.3 Making Changes

1. **Write Code**: Follow coding standards (see Section 4)
2. **Write Tests**: Add tests for new functionality
3. **Update Documentation**: If adding features, update relevant docs
4. **Commit Often**: Make small, focused commits

### 3.4 Commit Messages

Follow Conventional Commits:

```
<type>(<scope>): <description>

[optional body]

[optional footer]
```

**Types:**
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation
- `style`: Formatting (no code change)
- `refactor`: Code refactoring
- `test`: Adding tests
- `chore`: Maintenance

**Examples:**
```bash
feat(generator): add duration selector
fix(auth): handle expired session tokens
docs(readme): update installation instructions
refactor(context): extract auth logic to service
test(dashboard): add unit tests for stats cards
chore(deps): update React to 19.0.1
```

### 3.5 Pushing Changes

```bash
# Push your branch to your fork
git push origin feat/your-feature-name
```

### 3.6 Creating a Pull Request

1. Go to the original repository on GitHub
2. Click "New Pull Request"
3. Select your branch
4. Fill out the PR template:
   - **Description**: What does this PR do?
   - **Motivation**: Why is this change needed?
   - **Testing**: How did you test this?
   - **Screenshots**: If UI changed, add before/after

---

## 4. Coding Standards

### 4.1 TypeScript

- Use **strict mode** (already configured)
- Prefer `interface` over `type` for object shapes
- Use proper typing (avoid `any` when possible)
- Export types for public APIs

```typescript
// Good
interface Project {
  id: string;
  title: string;
  clips: TimelineClip[];
}

// Avoid
type Project = {
  id: string;
  title: string;
  clips: any[];
}
```

### 4.2 React Components

- Use **functional components** with hooks
- Name components with **PascalCase**
- Export components as **named exports**
- Use **TypeScript interfaces** for props

```tsx
// Good
interface DashboardProps {
  onNavigate: (tab: string) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ onNavigate }) => {
  return <div>...</div>;
};

// Avoid
export default function Dashboard({ onNavigate }) {
  return <div>...</div>;
}
```

### 4.3 Styling (Tailwind CSS)

- Use **utility classes** (avoid custom CSS when possible)
- Follow the **color palette** (see DESIGN.md)
- Use **responsive classes** (sm:, md:, lg:)
- Add **transitions** for interactive elements

```tsx
// Good
<button className="px-4 py-2 bg-cyan-500 hover:bg-cyan-600 
  text-white rounded-lg transition-colors">
  Click me
</button>

// Avoid
<button style={{ backgroundColor: '#06B6D4' }}>
  Click me
</button>
```

### 4.4 File Organization

```
src/
├── components/       # Reusable UI components
│   └── ComponentName.tsx
├── context/          # React context providers
│   └── ContextName.tsx
├── services/         # API clients and utilities
│   └── serviceName.ts
├── types/            # TypeScript type definitions
│   └── index.ts
├── App.tsx           # Root component
├── main.tsx          # Entry point
└── index.css         # Global styles
```

### 4.5 Naming Conventions

| Element | Convention | Example |
|---------|-----------|---------|
| Components | PascalCase | `Dashboard.tsx` |
| Functions | camelCase | `fetchStockAsset()` |
| Constants | UPPER_SNAKE_CASE | `API_BASE_URL` |
| Types | PascalCase | `TimelineClip` |
| Files | kebab-case | `stock-media.ts` |
| CSS Classes | Tailwind utilities | `bg-cyan-500` |

---

## 5. Testing

### 5.1 Testing Strategy

| Type | Tool | Coverage Target |
|------|------|-----------------|
| Unit Tests | Vitest | 80% for services/utils |
| Integration Tests | Vitest + MSW | API endpoints |
| E2E Tests | Playwright | Critical user flows |

### 5.2 Writing Tests

```typescript
// Example unit test
import { describe, it, expect } from 'vitest';
import { fetchStockAsset } from './stockMedia';

describe('fetchStockAsset', () => {
  it('should return video URL for valid query', async () => {
    const result = await fetchStockAsset('city street night');
    expect(result.url).toBeDefined();
    expect(result.url).toMatch(/^https?:\/\//);
  });

  it('should throw error for empty query', async () => {
    await expect(fetchStockAsset('')).rejects.toThrow();
  });
});
```

### 5.3 Running Tests

```bash
# Run all tests
bun test

# Run tests in watch mode
bun test --watch

# Run specific test file
bun test src/services/stockMedia.test.ts

# Run with coverage
bun test --coverage
```

### 5.4 Test Guidelines

- **One assertion per test** (when possible)
- **Descriptive test names** that explain the expected behavior
- **Mock external dependencies** (APIs, databases)
- **Test edge cases** (empty inputs, errors, timeouts)
- **Keep tests independent** (no shared state)

---

## 6. Documentation

### 6.1 Documentation Requirements

| Document | When to Update |
|----------|---------------|
| **README.md** | Adding features, changing setup |
| **ARCHITECTURE.md** | Changing system design |
| **DESIGN.md** | Adding UI components |
| **PRD.md** | Adding features, changing requirements |
| **PRIVACY.md** | Changing data practices |
| **CONTRIBUTING.md** | Changing contribution process |

### 6.2 Code Documentation

```typescript
/**
 * Fetches a stock video asset from multiple providers.
 * Tries Pixabay first, then falls back to Pexels.
 * 
 * @param query - Search terms for the video
 * @returns Promise resolving to stock asset result
 * @throws Error if all providers fail
 * 
 * @example
 * const asset = await fetchStockAsset('cyberpunk city night');
 * console.log(asset.url); // https://...
 */
export async function fetchStockAsset(query: string): Promise<StockAssetResult> {
  // Implementation
}
```

### 6.3 README Updates

When adding features:
1. Update the **Features** table
2. Add to **Project Structure** if new files
3. Update **Environment Variables** if new keys
4. Add to **How It Works** if new workflow

---

## 7. Pull Request Process

### 7.1 PR Checklist

Before submitting, ensure:

- [ ] Code follows coding standards
- [ ] Tests pass (`bun test`)
- [ ] TypeScript compiles (`bun tsc -b --noEmit`)
- [ ] No lint errors
- [ ] Documentation updated
- [ ] PR description is clear
- [ ] Screenshots included (if UI changed)

### 7.2 PR Template

```markdown
## Description
Brief description of changes.

## Motivation
Why is this change needed?

## Testing
How did you test this?

## Screenshots
If applicable, add before/after screenshots.

## Checklist
- [ ] Code follows standards
- [ ] Tests added/updated
- [ ] Documentation updated
- [ ] No breaking changes
```

### 7.3 Review Process

1. **Automated Checks**: CI runs tests and type checks
2. **Code Review**: At least one maintainer reviews
3. **Feedback**: Address any requested changes
4. **Merge**: Maintainer merges after approval

### 7.4 After Merge

- Delete your feature branch
- Pull latest changes from upstream
- Celebrate your contribution! 🎉

---

## 8. Reporting Issues

### 8.1 Bug Reports

Use the **Bug Report** template:

```markdown
## Describe the Bug
A clear description of what the bug is.

## Steps to Reproduce
1. Go to '...'
2. Click on '...'
3. Scroll down to '...'
4. See error

## Expected Behavior
What you expected to happen.

## Screenshots
If applicable, add screenshots.

## Environment
- OS: [e.g., macOS 14.0]
- Browser: [e.g., Chrome 120]
- Node.js: [e.g., 18.17.0]
```

### 8.2 Feature Requests

Use the **Feature Request** template:

```markdown
## Is your feature request related to a problem?
A clear description of the problem.

## Describe the Solution
What you want to happen.

## Alternatives Considered
Other solutions you've considered.

## Additional Context
Mockups, examples, or references.
```

### 8.3 Security Issues

**Do NOT open public issues for security vulnerabilities.**

Instead, email [security@flexor.ai] with:
- Description of the vulnerability
- Steps to reproduce
- Potential impact
- Suggested fix (if any)

---

## 9. Code of Conduct

### 9.1 Our Pledge

We pledge to make participation in Flexor Suite a harassment-free experience for everyone, regardless of age, body size, disability, ethnicity, gender identity and expression, level of experience, nationality, personal appearance, race, religion, or sexual identity and orientation.

### 9.2 Our Standards

**Expected behavior:**
- Using welcoming and inclusive language
- Being respectful of differing viewpoints
- Gracefully accepting constructive criticism
- Focusing on what is best for the community

**Unacceptable behavior:**
- Trolling, insulting/derogatory comments
- Public or private harassment
- Publishing others' private information
- Other conduct which could reasonably be considered inappropriate

### 9.3 Enforcement

Instances of abusive, harassing, or otherwise unacceptable behavior may be reported to [conduct@flexor.ai]. All complaints will be reviewed and investigated and will result in a response that is deemed necessary and appropriate.

---

## 10. Recognition

### 10.1 Contributors

All contributors will be recognized in:
- **README.md**: Contributors section
- **GitHub**: Contributor badges
- **Release Notes**: Credit for contributions

### 10.2 Contribution Levels

| Level | Requirements | Benefits |
|-------|-------------|----------|
| **Contributor** | 1 merged PR | GitHub badge |
| **Regular Contributor** | 5 merged PRs | Early access to features |
| **Core Contributor** | 20+ merged PRs | Commit access, planning input |

---

## 11. Getting Help

### 11.1 Resources

- **Documentation**: README.md, ARCHITECTURE.md, DESIGN.md
- **GitHub Discussions**: Ask questions, share ideas
- **GitHub Issues**: Report bugs, request features
- **Discord**: Real-time chat (if available)

### 11.2 Contact

- **General**: [hello@flexor.ai]
- **Security**: [security@flexor.ai]
- **Conduct**: [conduct@flexor.ai]

---

## 12. Thank You!

Thank you for contributing to Flexor Suite! Your help is greatly appreciated.

Together, we're building something amazing. 🚀

---

**Document Author:** Flexor Development Team  
**Last Updated:** July 21, 2026  
**Next Review:** January 21, 2027
