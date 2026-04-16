# React Advanced Patterns & Edge Cases

A comprehensive React project demonstrating advanced patterns, edge cases, and best practices that every senior React developer should know.

## 🎯 Overview

This project contains two main sections:
1. **E-Commerce Demo** - A complete shopping cart application demonstrating all concepts in action
2. **Individual Examples** - Isolated examples for each React concept with detailed explanations

## 📚 Topics Covered

### 1. Props Edge Cases

#### 1.1 Optional Props & Default Values
- ✅ Handling undefined props safely
- ✅ Default values for optional props
- ✅ Nullish coalescing for callbacks
- ✅ Children as props with fallbacks

```typescript
interface ButtonProps {
  label: string;
  onClick?: () => void;  // Optional callback
  variant?: 'primary' | 'secondary';  // Optional with union type
}

const Button = ({ onClick = () => {}, variant = 'primary' }) => {
  // Safe to call onClick without checking
}
```

#### 1.2 Props Drilling & Callback Propagation
- ✅ Passing callbacks through multiple layers
- ✅ Using `useCallback` to prevent unnecessary re-renders
- ✅ Maintaining referential equality

**Edge Cases:**
- Memoizing callbacks with dependencies
- Preventing stale closures
- Performance optimization in deep hierarchies

#### 1.3 Children as Props (Composition Pattern)
- ✅ Flexible component composition
- ✅ Render prop pattern
- ✅ Optional children handling

```typescript
<Card 
  title="Basic"
  renderHeader={() => <CustomHeader />}
  footer={<CustomFooter />}
>
  {children}
</Card>
```

#### 1.4 Complex Props & Type Safety
- ✅ Objects and arrays as props
- ✅ Generic render functions
- ✅ Optional nested properties
- ✅ Handling empty states

#### 1.5 Discriminated Unions
- ✅ Type-safe prop variants
- ✅ Exhaustive type checking
- ✅ Type narrowing

```typescript
type MessageProps = 
  | { type: 'text'; content: string }
  | { type: 'html'; content: string; sanitize?: boolean };
```

#### 1.6 Forward Refs
- ✅ Exposing DOM refs to parent components
- ✅ Imperative handles
- ✅ TypeScript support

### 2. React Hooks Deep Dive

#### 2.1 useState Edge Cases
- ✅ Functional initialization (lazy initial state)
- ✅ Functional updates (accessing previous state)
- ✅ Object/array state immutability
- ✅ Multiple synchronous updates

**Edge Cases:**
```typescript
// ❌ Wrong: Direct mutation
setUser(user.age = 30);

// ✅ Correct: Immutable update
setUser(prev => ({ ...prev, age: 30 }));

// ✅ Functional updates for multiple calls
setCount(prev => prev + 1);
setCount(prev => prev + 1);  // Correctly increments by 2
```

#### 2.2 useEffect Edge Cases
- ✅ Cleanup functions
- ✅ Dependency arrays
- ✅ Async effects with cancellation
- ✅ Event listener management
- ✅ Preventing memory leaks

**Critical Edge Cases:**
```typescript
useEffect(() => {
  let isCancelled = false;
  
  fetchData().then(data => {
    if (!isCancelled) {  // Check before updating state
      setData(data);
    }
  });
  
  return () => {
    isCancelled = true;  // Prevent updates after unmount
  };
}, []);
```

#### 2.3 useRef Edge Cases
- ✅ Mutable values that don't trigger re-renders
- ✅ Storing previous values
- ✅ DOM references
- ✅ Timer/interval management
- ✅ Cleanup on unmount

**Use Cases:**
- Storing timers/intervals
- Tracking previous props/state
- Imperative DOM operations
- Preventing stale closures

#### 2.4 useMemo & useCallback
- ✅ Expensive computation memoization
- ✅ Referential equality for objects/arrays
- ✅ Dependency tracking
- ✅ When NOT to use (over-optimization)

**Edge Cases:**
```typescript
// Memoize expensive calculations
const result = useMemo(() => {
  return expensiveOperation(data);
}, [data]);

// Memoize callbacks passed to children
const handleClick = useCallback(() => {
  doSomething(id);
}, [id]);
```

#### 2.5 useReducer
- ✅ Complex state logic
- ✅ Multiple sub-values
- ✅ Type-safe actions
- ✅ Derived state

**When to use:**
- Complex state transitions
- Multiple related state values
- Next state depends on previous

#### 2.6 Custom Hooks
- ✅ Extracting reusable logic
- ✅ Composition of hooks
- ✅ Error handling
- ✅ TypeScript generics

Example: `useLocalStorage`, `useDebounce`, `useFetch`

### 3. Controlled Components & Forms

#### 3.1 Controlled vs Uncontrolled
- ✅ Controlled components (React controls state)
- ✅ Uncontrolled components (DOM controls state)
- ✅ When to use each

#### 3.2 Form Validation Edge Cases
- ✅ Real-time validation
- ✅ Debounced validation
- ✅ Touch/blur states
- ✅ Multi-field validation
- ✅ Async validation

```typescript
const [errors, setErrors] = useState({});
const [touched, setTouched] = useState({});

// Debounced email validation
useEffect(() => {
  const timer = setTimeout(() => {
    validateEmail(email);
  }, 500);
  return () => clearTimeout(timer);
}, [email]);
```

#### 3.3 Different Input Types
- ✅ Text, email, password, number
- ✅ Checkboxes
- ✅ Radio buttons
- ✅ Select dropdowns
- ✅ Textareas

**Edge Cases:**
- Number inputs (empty string vs 0)
- Checkbox controlled state
- File inputs (uncontrolled by nature)

### 4. Conditional Rendering

#### 4.1 Loading States
- ✅ Initial loading
- ✅ Skeleton screens
- ✅ Spinners/indicators

#### 4.2 Error States
- ✅ Error boundaries
- ✅ Error messages
- ✅ Retry functionality

#### 4.3 Empty States
- ✅ No data scenarios
- ✅ Filtered results empty
- ✅ User-friendly messages

#### 4.4 Role-Based Rendering
- ✅ Permission checks
- ✅ Feature flags
- ✅ Conditional UI elements

**Patterns:**
```typescript
// Ternary
{isLoading ? <Spinner /> : <Content />}

// Logical AND
{user && <Profile user={user} />}

// Nullish coalescing
{data ?? <EmptyState />}

// Multiple conditions
{isLoading ? <Spinner /> 
  : error ? <Error /> 
  : data.length === 0 ? <Empty />
  : <List data={data} />}
```

### 5. Component Composition Patterns

#### 5.1 Compound Components
- ✅ Components that work together
- ✅ Shared context between components
- ✅ Flexible composition

```typescript
<Tabs>
  <Tabs.List>
    <Tabs.Tab>Tab 1</Tabs.Tab>
  </Tabs.List>
  <Tabs.Panels>
    <Tabs.Panel>Content 1</Tabs.Panel>
  </Tabs.Panels>
</Tabs>
```

#### 5.2 Render Props
- ✅ Function as children
- ✅ Flexible rendering
- ✅ Logic sharing

```typescript
<MouseTracker 
  render={({ x, y }) => <div>{x}, {y}</div>}
/>
```

#### 5.3 Higher-Order Components (HOC)
- ✅ Component wrapping
- ✅ Props injection
- ✅ Behavior enhancement

```typescript
const EnhancedComponent = withLoading(Component);
```

#### 5.4 Container/Presentational Pattern
- ✅ Separation of concerns
- ✅ Logic vs presentation
- ✅ Testability

#### 5.5 Slot Pattern
- ✅ Multiple named children
- ✅ Layout composition
- ✅ Flexible content areas

```typescript
<Layout
  header={<Header />}
  sidebar={<Sidebar />}
  main={<Main />}
  footer={<Footer />}
/>
```

#### 5.6 Children Manipulation
- ✅ Cloning children
- ✅ Injecting props
- ✅ React.Children utilities

## 🚀 Running the Project

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## 🛒 E-Commerce Demo Features

The comprehensive e-commerce demo includes:

### Features
- ✅ User authentication (Guest, User, Admin roles)
- ✅ Product catalog with filtering
- ✅ Search functionality
- ✅ Category filtering
- ✅ Stock filtering
- ✅ Shopping cart with quantity management
- ✅ Real-time notifications
- ✅ Role-based UI
- ✅ Admin debug panel

### React Concepts Demonstrated
1. **Props**: Product cards receive complex props, callbacks flow from parent to child
2. **Hooks**: 
   - `useState` for user, products, filters
   - `useReducer` for cart management
   - `useEffect` for loading data
   - `useMemo` for filtered products and totals
   - `useCallback` for memoized handlers
   - Custom `useNotifications` hook
3. **Forms**: Search input, select filters, checkbox controls
4. **Conditional Rendering**: Loading, error, empty states, role-based features
5. **Composition**: Notification system, cart items, product cards

### Edge Cases Covered
- ✅ Loading and error states
- ✅ Empty cart handling
- ✅ Out of stock products
- ✅ Guest vs authenticated users
- ✅ Role-based permissions
- ✅ Optimistic UI updates
- ✅ Notification auto-dismiss
- ✅ Cart quantity controls (min/max)
- ✅ Form validation
- ✅ Search debouncing

## 📖 Key Takeaways for Senior Developers

### 1. Always Handle Edge Cases
- Null/undefined values
- Empty arrays/objects
- Loading/error states
- User permissions

### 2. Performance Optimization
- Memoize callbacks with `useCallback`
- Memoize expensive calculations with `useMemo`
- Use functional updates in `useState`
- Proper dependency arrays in `useEffect`

### 3. Type Safety
- Use TypeScript for prop validation
- Discriminated unions for variants
- Generic types for reusable components
- Exhaustive type checking

### 4. Component Design
- Single Responsibility Principle
- Composition over inheritance
- Controlled vs uncontrolled components
- Container/Presentational pattern

### 5. State Management
- Local state when possible
- Lift state up when needed
- Use reducers for complex state
- Custom hooks for reusable logic

### 6. Side Effects
- Always cleanup in `useEffect`
- Handle async operations properly
- Prevent memory leaks
- Cancel stale requests

## 🔍 Common Pitfalls to Avoid

1. ❌ **Mutating state directly**
   ```typescript
   // Wrong
   user.name = 'New Name';
   setUser(user);
   
   // Correct
   setUser({ ...user, name: 'New Name' });
   ```

2. ❌ **Missing cleanup in effects**
   ```typescript
   // Wrong
   useEffect(() => {
     window.addEventListener('resize', handler);
   }, []);
   
   // Correct
   useEffect(() => {
     window.addEventListener('resize', handler);
     return () => window.removeEventListener('resize', handler);
   }, []);
   ```

3. ❌ **Stale closures**
   ```typescript
   // Wrong
   const handleClick = () => {
     setTimeout(() => {
       console.log(count); // Stale value
     }, 1000);
   };
   
   // Correct
   const handleClick = useCallback(() => {
     setTimeout(() => {
       console.log(count); // Current value
     }, 1000);
   }, [count]);
   ```

4. ❌ **Not handling loading/error states**
5. ❌ **Over-optimization with useMemo/useCallback**
6. ❌ **Incorrect dependency arrays**

## 📝 License

MIT

## 🤝 Contributing

Feel free to explore, learn, and adapt these patterns for your projects!
