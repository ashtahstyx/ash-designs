# Code Standards — Ash Designs

Patterns derived from the existing codebase. Follow these when adding or editing code.

---

## TypeScript & React

### Component declarations

```tsx
// Page components — plain arrow function, no React.FC
const Home = () => {
  return (...);
};
export default Home;

// Shared / layout components — React.FC with explicit props type
const NavList: React.FC<NavListProps> = ({ basePath, navItems }) => {
  return (...);
};
export default NavList;
```

### Prop types

```tsx
// Use `type`, not `interface`. Name it [Component]Props.
type HeaderProps = {
  brandName: string;
  basePath: string;
  navItems: readonly { label: string; path: string }[];  // readonly on arrays
  className?: string;  // optional with ?
};
```

### Config & derived types

```tsx
export const subbrandConfigs = { ah: { ... }, gamehive: { ... } } as const;
export type SubbrandKey = keyof typeof subbrandConfigs;  // derived, never hand-written
```

### State hooks

```tsx
const [gameList, setGameList] = useState<Game[]>([]);       // explicit generic
const [theme, setTheme] = useState<'light' | 'dark'>('light');
```

### Async / data fetching

```tsx
useEffect(() => {
  GameHiveAPI.getAllGames()
    .then((resp) => setGameList(resp.data.results))
    .catch((err) => console.error('Error:', err))
    .finally(() => setLoading(false));
}, [selectedGenreId]);
```

### Type guards

```tsx
function isSubbrandKey(key: string): key is SubbrandKey {
  return key in subbrandConfigs;
}
```

### Conditional rendering

```tsx
if (!subbrand || !isSubbrandKey(subbrand)) return null;  // early return

{isLoading && <Spinner />}                // && for show/hide
{theme === 'light' ? <Sun /> : <Moon />}  // ternary for toggle
```

### Class composition

```tsx
className={`${styles.gameHive} ${styles[theme]}`}
className={`${styles.navLink} ${isActive ? styles.active : ''}`}
className={`${styles.navList} ${className ?? ''}`}  // nullish coalesce for optional
```

---

## Import Order

```tsx
// 1. React core
import React, { useState, useEffect } from 'react';

// 2. Third-party libraries
import { Link, useParams } from 'react-router-dom';
import { FaArrowRight } from 'react-icons/fa';

// 3. Internal config / utilities
import { subbrandConfigs, type SubbrandKey } from '../../config/subbrandConfigs';

// 4. Internal components
import NavList from '../../NavList/NavList';

// 5. Assets
import { images } from '../../assets/images';

// 6. Styles — always last
import styles from './Header.module.scss';
```

---

## SCSS / CSS Modules

### Variable import — required at top of every SCSS file

```scss
@use '../../styles/variables' as *;
```

### Nesting with parent selector (not BEM `--` / `__`)

```scss
.gameHive {
  background: $gamehive-dark;

  &Brand {    // compiles to .gameHiveBrand
    display: flex;
  }

  &Logo {     // compiles to .gameHiveLogo
    width: 50px;
  }

  .title {    // child class (use when selector doesn't share parent name)
    font-size: $font-size-xl;
  }
}
```

### Responsive — mobile-first, min-width only

```scss
.home {
  padding: 100px 0 0;              // mobile base

  @media (min-width: $breakpoint-md) {
    padding: 50px;
  }

  @media (min-width: $breakpoint-lg) {
    padding: 20px 50px;
  }
}
```

### Available breakpoints

| Variable | Value |
|----------|-------|
| `$breakpoint-sm` | 480px |
| `$breakpoint-md` | 768px |
| `$breakpoint-lg` | 1024px |
| `$breakpoint-xl` | 1280px |

### No magic numbers — use tokens

```scss
// Good
padding: $spacing-lg;
color: $color-accent-light;
font-family: $font-family-secondary;
border-radius: $radius-md;

// Bad
padding: 24px;
color: #fffbeb;
```

---

## Routing & Navigation

- **All nav links live in `src/config/subbrandConfigs.ts`** — do not hardcode nav paths elsewhere.
- Absolute paths (`/loliware/web`) jump between brands; relative paths (`about`) stay in current subbrand.
- Every new page needs both a Route in `App.tsx` and a nav entry in `subbrandConfigs.ts` if it should appear in the nav.
- Group routes by brand with inline comments: `{/* Loliware */}`.

---

## Images

Always import from the barrel export, never with relative paths inside components:

```tsx
import { images } from '../../assets/images';

<img src={images.LogoWhite} alt="Ash Designs logo" />
```

To add a new image: add the file to `src/assets/images/` (or the brand subfolder), then export it from `src/assets/images/index.ts`.

---

## Accessibility

```tsx
// Interactive divs need tabIndex and keyboard handler
<div
  className={styles.card}
  tabIndex={0}
  role="button"
  onClick={handleSelect}
  onKeyDown={(e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleSelect();
    }
  }}
>

// Inputs always have aria-label
<input type="search" aria-label="Search games" />
```

---

## Project Layout Shell

The global `.layout` / `.content` classes (defined in `App.scss`) form the flex shell for every page:

```
.layout  — flex column, min-height: 100vh
  <Header />
  .content  — flex: 1, display: flex (fills remaining height)
    <Outlet />   ← page component renders here
  <Footer />
```

Page root elements should use `flex: 1` (not `min-height: 100vh`) to fill `.content` without overflowing.
