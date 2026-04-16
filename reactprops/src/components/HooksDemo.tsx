import { useState, useEffect, useRef, useMemo, useCallback, useReducer } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

/**
 * HOOK 1: useState with Edge Cases
 */
export const UseStateDemo = () => {
  // Basic state
  const [count, setCount] = useState(0);
  
  // Edge Case: State initialized with function (expensive computation)
  const [expensiveValue] = useState(() => {
    console.log('Computing initial state (only runs once)');
    return Array.from({ length: 1000 }, (_, i) => i).reduce((a, b) => a + b, 0);
  });

  // Edge Case: Object state and immutability
  const [user, setUser] = useState({ name: 'John', age: 30 });

  // Edge Case: Array state and immutability
  const [items, setItems] = useState<string[]>([]);

  const handleIncrementCount = () => {
    // Edge Case: Using functional update to access previous state
    setCount(prev => prev + 1);
    setCount(prev => prev + 1); // This will increment twice correctly
  };

  const handleUpdateUser = () => {
    // Edge Case: Correct way to update object state
    setUser(prev => ({ ...prev, age: prev.age + 1 }));
  };

  const handleAddItem = () => {
    // Edge Case: Correct way to update array state
    setItems(prev => [...prev, `Item ${prev.length + 1}`]);
  };

  const handleRemoveLastItem = () => {
    // Edge Case: Safe array manipulation
    setItems(prev => prev.slice(0, -1));
  };

  return (
    <div style={{ border: '2px solid purple', padding: '20px', margin: '10px' }}>
      <h3>useState Edge Cases</h3>
      
      <div>
        <h4>Functional Updates:</h4>
        <p>Count: {count}</p>
        <button onClick={handleIncrementCount}>Increment Twice</button>
      </div>

      <div style={{ marginTop: '10px' }}>
        <h4>Object State:</h4>
        <p>Name: {user.name}, Age: {user.age}</p>
        <button onClick={handleUpdateUser}>Increase Age</button>
      </div>

      <div style={{ marginTop: '10px' }}>
        <h4>Array State:</h4>
        <p>Items: {items.join(', ') || 'None'}</p>
        <button onClick={handleAddItem}>Add Item</button>
        <button onClick={handleRemoveLastItem}>Remove Last</button>
      </div>

      <div style={{ marginTop: '10px', fontSize: '12px' }}>
        <p>Expensive initial value: {expensiveValue}</p>
      </div>
    </div>
  );
};

/**
 * HOOK 2: useEffect with Edge Cases
 */
export const UseEffectDemo = () => {
  const [count, setCount] = useState(0);
  const [data, setData] = useState<string | null>(null);
  const [isOnline, setIsOnline] = useState(true);

  // Edge Case 1: Effect runs only once (empty dependency array)
  useEffect(() => {
    console.log('Component mounted - runs once');
    return () => {
      console.log('Component unmounted - cleanup');
    };
  }, []);

  // Edge Case 2: Effect runs when specific dependency changes
  useEffect(() => {
    console.log(`Count changed to ${count}`);
  }, [count]);

  // Edge Case 3: Effect with cleanup (event listeners)
  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    // Edge Case: Always cleanup event listeners
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  // Edge Case 4: Effect with async operations and cleanup
  useEffect(() => {
    let isCancelled = false; // Flag to prevent state updates after unmount

    const fetchData = async () => {
      try {
        // Simulating API call
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        // Edge Case: Check if component is still mounted
        if (!isCancelled) {
          setData(`Data fetched at ${new Date().toLocaleTimeString()}`);
        }
      } catch (error) {
        if (!isCancelled) {
          console.error('Fetch error:', error);
        }
      }
    };

    fetchData();

    return () => {
      isCancelled = true; // Prevent state updates if component unmounts
    };
  }, [count]); // Re-fetch when count changes

  return (
    <div style={{ border: '2px solid orange', padding: '20px', margin: '10px' }}>
      <h3>useEffect Edge Cases</h3>
      
      <div>
        <p>Count: {count}</p>
        <button onClick={() => setCount(c => c + 1)}>Increment (triggers fetch)</button>
      </div>

      <div style={{ marginTop: '10px' }}>
        <p>Network Status: {isOnline ? '🟢 Online' : '🔴 Offline'}</p>
      </div>

      <div style={{ marginTop: '10px' }}>
        <p>Fetched Data: {data || 'Loading...'}</p>
      </div>
    </div>
  );
};

/**
 * HOOK 3: useRef with Edge Cases
 */
export const UseRefDemo = () => {
  const [count, setCount] = useState(0);
  const renderCount = useRef(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const previousCountRef = useRef<number | undefined>(undefined);
  const timerRef = useRef<number | null>(null);

  // Edge Case 1: useRef doesn't trigger re-renders
  useEffect(() => {
    renderCount.current += 1;
  });

  // Edge Case 2: Storing previous value
  useEffect(() => {
    previousCountRef.current = count;
  }, [count]);

  // Edge Case 3: Imperative DOM manipulation
  const focusInput = () => {
    inputRef.current?.focus();
  };

  // Edge Case 4: Storing mutable values (timers, etc.)
  const startTimer = () => {
    if (timerRef.current === null) {
      timerRef.current = window.setInterval(() => {
        setCount(c => c + 1);
      }, 1000);
    }
  };

  const stopTimer = () => {
    if (timerRef.current !== null) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  // Edge Case 5: Cleanup timers on unmount
  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        clearInterval(timerRef.current);
      }
    };
  }, []);

  return (
    <div style={{ border: '2px solid teal', padding: '20px', margin: '10px' }}>
      <h3>useRef Edge Cases</h3>

      <div>
        <p>Count: {count}</p>
        {/* eslint-disable-next-line react-hooks/refs */}
        <p>Previous Count: {previousCountRef.current ?? 'N/A'}</p>
        {/* eslint-disable-next-line react-hooks/refs */}
        <p>Render Count: {renderCount.current}</p>
        <button onClick={() => setCount(c => c + 1)}>Increment</button>
      </div>

      <div style={{ marginTop: '10px' }}>
        <input ref={inputRef} type="text" placeholder="Will be focused" />
        <button onClick={focusInput}>Focus Input</button>
      </div>

      <div style={{ marginTop: '10px' }}>
        <button onClick={startTimer}>Start Auto-Increment</button>
        <button onClick={stopTimer}>Stop Auto-Increment</button>
      </div>
    </div>
  );
};

/**
 * HOOK 4: useMemo and useCallback with Edge Cases
 */
export const UseMemoCallbackDemo = () => {
  const [count, setCount] = useState(0);
  const [items, setItems] = useState(['Apple', 'Banana', 'Cherry']);
  const [filter, setFilter] = useState('');

  // Edge Case 1: Expensive computation with useMemo
  const expensiveCalculation = useMemo(() => {
    console.log('Running expensive calculation...');
    return items.reduce((acc, item) => acc + item.length, 0) * count;
  }, [items, count]); // Only recomputes when items or count changes

  // Edge Case 2: Filtered list with useMemo
  const filteredItems = useMemo(() => {
    console.log('Filtering items...');
    return items.filter(item => 
      item.toLowerCase().includes(filter.toLowerCase())
    );
  }, [items, filter]);

  // Edge Case 3: useCallback to prevent unnecessary re-renders
  const handleAddItem = useCallback(() => {
    const newItem = `Item ${items.length + 1}`;
    setItems(prev => [...prev, newItem]);
  }, [items.length]);

  // Edge Case 4: useCallback with dependencies
  const handleRemoveItem = useCallback((itemToRemove: string) => {
    setItems(prev => prev.filter(item => item !== itemToRemove));
  }, []);

  return (
    <div style={{ border: '2px solid brown', padding: '20px', margin: '10px' }}>
      <h3>useMemo & useCallback Edge Cases</h3>
      
      <div>
        <p>Count: {count}</p>
        <button onClick={() => setCount(c => c + 1)}>Increment</button>
        <p>Expensive Calculation Result: {expensiveCalculation}</p>
      </div>

      <div style={{ marginTop: '10px' }}>
        <input 
          type="text" 
          value={filter} 
          onChange={e => setFilter(e.target.value)}
          placeholder="Filter items..."
          style={{ marginBottom: '10px', padding: '5px' }}
        />
        <p>Filtered Items: {filteredItems.join(', ')}</p>
        <button onClick={handleAddItem}>Add Item</button>
      </div>

      <div style={{ marginTop: '10px' }}>
        {items.map(item => (
          <div key={item}>
            <span>{item}</span>
            <button onClick={() => handleRemoveItem(item)}>Remove</button>
          </div>
        ))}
      </div>
    </div>
  );
};

/**
 * HOOK 5: useReducer with Edge Cases
 */
type TodoState = {
  todos: Array<{ id: string; text: string; completed: boolean }>;
  filter: 'all' | 'active' | 'completed';
};

type TodoAction =
  | { type: 'ADD_TODO'; payload: string }
  | { type: 'TOGGLE_TODO'; payload: string }
  | { type: 'DELETE_TODO'; payload: string }
  | { type: 'SET_FILTER'; payload: 'all' | 'active' | 'completed' }
  | { type: 'CLEAR_COMPLETED' };

// Edge Case: Complex state logic in reducer
const todoReducer = (state: TodoState, action: TodoAction): TodoState => {
  switch (action.type) {
    case 'ADD_TODO':
      return {
        ...state,
        todos: [
          ...state.todos,
          { id: Date.now().toString(), text: action.payload, completed: false }
        ]
      };
    
    case 'TOGGLE_TODO':
      return {
        ...state,
        todos: state.todos.map(todo =>
          todo.id === action.payload
            ? { ...todo, completed: !todo.completed }
            : todo
        )
      };
    
    case 'DELETE_TODO':
      return {
        ...state,
        todos: state.todos.filter(todo => todo.id !== action.payload)
      };
    
    case 'SET_FILTER':
      return { ...state, filter: action.payload };
    
    case 'CLEAR_COMPLETED':
      return {
        ...state,
        todos: state.todos.filter(todo => !todo.completed)
      };
    
    default:
      return state;
  }
};

export const UseReducerDemo = () => {
  const [state, dispatch] = useReducer(todoReducer, {
    todos: [],
    filter: 'all'
  });

  const [inputValue, setInputValue] = useState('');

  const handleAddTodo = () => {
    if (inputValue.trim()) {
      dispatch({ type: 'ADD_TODO', payload: inputValue });
      setInputValue('');
    }
  };

  // Edge Case: Derived state with filtering
  const filteredTodos = useMemo(() => {
    switch (state.filter) {
      case 'active':
        return state.todos.filter(todo => !todo.completed);
      case 'completed':
        return state.todos.filter(todo => todo.completed);
      default:
        return state.todos;
    }
  }, [state.todos, state.filter]);

  return (
    <div style={{ border: '2px solid navy', padding: '20px', margin: '10px' }}>
      <h3>useReducer Edge Cases</h3>
      
      <div>
        <input 
          type="text" 
          value={inputValue}
          onChange={e => setInputValue(e.target.value)}
          onKeyPress={e => e.key === 'Enter' && handleAddTodo()}
          placeholder="Enter todo..."
          style={{ padding: '5px', marginRight: '5px' }}
        />
        <button onClick={handleAddTodo}>Add Todo</button>
      </div>

      <div style={{ marginTop: '10px' }}>
        <button onClick={() => dispatch({ type: 'SET_FILTER', payload: 'all' })}>All</button>
        <button onClick={() => dispatch({ type: 'SET_FILTER', payload: 'active' })}>Active</button>
        <button onClick={() => dispatch({ type: 'SET_FILTER', payload: 'completed' })}>Completed</button>
        <button onClick={() => dispatch({ type: 'CLEAR_COMPLETED' })}>Clear Completed</button>
      </div>

      <div style={{ marginTop: '10px' }}>
        <p>Filter: {state.filter}</p>
        {filteredTodos.map(todo => (
          <div key={todo.id} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <input 
              type="checkbox" 
              checked={todo.completed}
              onChange={() => dispatch({ type: 'TOGGLE_TODO', payload: todo.id })}
            />
            <span style={{ textDecoration: todo.completed ? 'line-through' : 'none' }}>
              {todo.text}
            </span>
            <button onClick={() => dispatch({ type: 'DELETE_TODO', payload: todo.id })}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
};

/**
 * HOOK 6: Custom Hook Demo (using useLocalStorage)
 */
export const CustomHookDemo = () => {
  const [name, setName] = useLocalStorage('user-name', '');
  const [count, setCount] = useLocalStorage('user-count', 0);

  return (
    <div style={{ border: '2px solid green', padding: '20px', margin: '10px' }}>
      <h3>Custom Hook (useLocalStorage)</h3>
      
      <div>
        <input 
          type="text" 
          value={name}
          onChange={e => setName(e.target.value)}
          placeholder="Enter name (saved to localStorage)"
          style={{ padding: '5px', width: '100%', boxSizing: 'border-box' }}
        />
      </div>

      <div style={{ marginTop: '10px' }}>
        <p>Count: {count}</p>
        <button onClick={() => setCount(c => c + 1)}>Increment</button>
        <button onClick={() => setCount(0)}>Reset</button>
      </div>

      <p style={{ fontSize: '12px', marginTop: '10px' }}>
        Values are persisted in localStorage. Refresh the page to see them persist!
      </p>
    </div>
  );
};
