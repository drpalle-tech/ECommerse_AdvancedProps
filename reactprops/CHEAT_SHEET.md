# React Edge Cases Cheat Sheet
**Quick reference for senior developers**

## 1. PROPS EDGE CASES

### Optional props with defaults
```typescript
interface Props {
  required: string;
  optional?: string;
  callback?: () => void;
}

const Component = ({ 
  required, 
  optional = 'default',  // ✅ Default value
  callback = () => {}    // ✅ No-op function prevents undefined errors
}: Props) => {
  callback?.();  // ✅ Optional chaining
};
```

### Forward refs
```typescript
const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (props, ref) => <input ref={ref} {...props} />
);
```

### Discriminated unions
```typescript
type Action = 
  | { type: 'increment' }
  | { type: 'set'; value: number };
```

## 2. HOOKS EDGE CASES

### useState: Lazy initialization
```typescript
const [value] = useState(() => expensiveComputation());
```

### useState: Functional updates
```typescript
setCount(prev => prev + 1);
setCount(prev => prev + 1);  // ✅ Increments by 2
```

### useState: Object immutability
```typescript
setUser(prev => ({ ...prev, age: 30 }));  // ✅
// setUser({ ...user, age: 30 });  // ❌ Can be stale
```

### useEffect: Cleanup
```typescript
useEffect(() => {
  const handler = () => {};
  window.addEventListener('resize', handler);
  return () => window.removeEventListener('resize', handler);  // ✅
}, []);
```

### useEffect: Async with cancellation
```typescript
useEffect(() => {
  let cancelled = false;
  
  fetchData().then(data => {
    if (!cancelled) setData(data);  // ✅ Check before state update
  });
  
  return () => { cancelled = true; };  // ✅ Cancel on unmount
}, []);
```

### useRef: Store mutable values
```typescript
const timerRef = useRef<number | null>(null);
timerRef.current = setTimeout(() => {}, 1000);
```

### useRef: Store previous value
```typescript
const prevValueRef = useRef();
useEffect(() => {
  prevValueRef.current = value;
}, [value]);
```

### useMemo: Expensive calculations
```typescript
const result = useMemo(() => {
  return expensiveCalc(data);
}, [data]);
```

### useCallback: Memoize callbacks
```typescript
const handleClick = useCallback(() => {
  doSomething(id);
}, [id]);  // ✅ Only recreate when id changes
```

### useReducer: Complex state
```typescript
type State = { count: number; loading: boolean };
type Action = { type: 'increment' } | { type: 'loading' };

const reducer = (state: State, action: Action): State => {
  switch (action.type) {
    case 'increment': return { ...state, count: state.count + 1 };
    case 'loading': return { ...state, loading: true };
    default: return state;
  }
};

const [state, dispatch] = useReducer(reducer, { count: 0, loading: false });
```

## 3. CONTROLLED COMPONENTS

### Text input
```typescript
const [value, setValue] = useState('');
<input value={value} onChange={e => setValue(e.target.value)} />
```

### Checkbox
```typescript
const [checked, setChecked] = useState(false);
<input type="checkbox" checked={checked} onChange={e => setChecked(e.target.checked)} />
```

### Number input (handle empty string)
```typescript
const [num, setNum] = useState<number | ''>('');
<input 
  type="number" 
  value={num} 
  onChange={e => setNum(e.target.value === '' ? '' : Number(e.target.value))} 
/>
```

### Debounced input
```typescript
useEffect(() => {
  const timer = setTimeout(() => validate(value), 500);
  return () => clearTimeout(timer);  // ✅ Cleanup
}, [value]);
```

## 4. CONDITIONAL RENDERING

```typescript
// Loading state
{isLoading && <Spinner />}

// Error state
{error && <Error message={error} />}

// Empty state
{items.length === 0 && <EmptyState />}

// Multiple conditions
{isLoading ? <Spinner />
  : error ? <Error />
  : items.length === 0 ? <Empty />
  : <List items={items} />}

// Short-circuit evaluation (safe)
{user && user.name}  // ✅
{items?.map(...)}    // ✅ Optional chaining
```

## 5. PERFORMANCE

### Avoid inline objects/arrays in props
```typescript
// ❌ Bad: Creates new object every render
<Component config={{ a: 1, b: 2 }} />

// ✅ Good: Memoized or constant
const config = useMemo(() => ({ a: 1, b: 2 }), []);
<Component config={config} />
```

### Avoid inline functions in props
```typescript
// ❌ Bad: Creates new function every render
<Component onClick={() => doSomething()} />

// ✅ Good: Memoized callback
const handleClick = useCallback(() => doSomething(), []);
<Component onClick={handleClick} />
```

### React.memo for expensive components
```typescript
const ExpensiveComponent = React.memo(({ data }) => {
  // Only re-renders if data changes
});
```

## 6. COMMON PITFALLS

### ❌ WRONG: Mutating state
```typescript
user.name = 'New';
setUser(user);
```

### ✅ CORRECT: Immutable update
```typescript
setUser({ ...user, name: 'New' });
```

### ❌ WRONG: Missing cleanup
```typescript
useEffect(() => {
  const timer = setInterval(() => {}, 1000);
}, []);
```

### ✅ CORRECT: With cleanup
```typescript
useEffect(() => {
  const timer = setInterval(() => {}, 1000);
  return () => clearInterval(timer);
}, []);
```

### ❌ WRONG: Stale closure
```typescript
const handleClick = () => {
  setTimeout(() => console.log(count), 1000);  // Stale count
};
```

### ✅ CORRECT: Fresh value
```typescript
const handleClick = useCallback(() => {
  setTimeout(() => console.log(count), 1000);
}, [count]);
```

### ❌ WRONG: Async in useEffect
```typescript
useEffect(async () => {  // ❌ useEffect can't be async
  await fetchData();
}, []);
```

### ✅ CORRECT: Async inside useEffect
```typescript
useEffect(() => {
  const load = async () => {
    await fetchData();
  };
  load();
}, []);
```

### ❌ WRONG: Incorrect dependencies
```typescript
useEffect(() => {
  doSomething(prop);
}, []);  // ❌ Missing prop
```

### ✅ CORRECT: All dependencies
```typescript
useEffect(() => {
  doSomething(prop);
}, [prop]);
```

## 7. TYPESCRIPT TIPS

### Generic components
```typescript
interface ListProps<T> {
  items: T[];
  renderItem: (item: T) => React.ReactNode;
}

function List<T>({ items, renderItem }: ListProps<T>) {
  return <>{items.map(renderItem)}</>;
}
```

### Children types
```typescript
children: React.ReactNode  // Any valid React child
children: React.ReactElement  // Single React element
children: React.ReactElement[]  // Array of elements
```

### Event handlers
```typescript
onClick: (e: React.MouseEvent<HTMLButtonElement>) => void
onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
```

### Refs
```typescript
const ref = useRef<HTMLDivElement>(null);
const ref = useRef<HTMLInputElement>(null);
```

## 8. CUSTOM HOOKS PATTERNS

### useLocalStorage
```typescript
function useLocalStorage<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : initial;
    } catch {
      return initial;
    }
  });

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue] as const;
}
```

### usePrevious
```typescript
function usePrevious<T>(value: T): T | undefined {
  const ref = useRef<T>();
  useEffect(() => {
    ref.current = value;
  }, [value]);
  return ref.current;
}
```

### useDebounce
```typescript
function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState(value);
  
  useEffect(() => {
    const timer = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);
  
  return debouncedValue;
}
```

## 9. COMPOSITION PATTERNS

### Compound Components
```typescript
// Usage
<Tabs>
  <Tabs.Tab>One</Tabs.Tab>
  <Tabs.Panel>Content</Tabs.Panel>
</Tabs>
```

### Render Props
```typescript
<DataProvider render={data => <Display data={data} />} />
```

### HOC
```typescript
const Enhanced = withLoading(Component);
```

### Slots
```typescript
<Layout 
  header={<Header />}
  main={<Main />}
  footer={<Footer />}
/>
```

## 10. TESTING CONSIDERATIONS

### Testable component structure
```typescript
const Component = ({ data, onAction }) => {
  // Pure logic, easy to test
  const result = processData(data);
  return <div onClick={onAction}>{result}</div>;
};
```

### Separate logic from presentation
```typescript
const useBusinessLogic = () => {
  // Complex logic here
  return { state, handlers };
};

const Component = () => {
  const { state, handlers } = useBusinessLogic();
  return <Presentation {...state} {...handlers} />;
};
```
