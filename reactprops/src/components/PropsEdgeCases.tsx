import React, { useState, useCallback } from 'react';

/**
 * EDGE CASE 1: Optional Props with Defaults
 * Demonstrates proper handling of optional props and default values
 */
interface ButtonProps {
  label: string;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'danger';
  disabled?: boolean;
  // Edge Case: Function as prop that might be undefined
  onHover?: (isHovered: boolean) => void;
  // Edge Case: Children can be anything
  children?: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({ 
  label, 
  onClick = () => {}, // Default no-op function prevents undefined errors
  variant = 'primary', 
  disabled = false,
  onHover,
  children 
}) => {
  const handleMouseEnter = () => {
    // Edge Case: Check if callback exists before calling
    onHover?.(true);
  };

  const handleMouseLeave = () => {
    onHover?.(false);
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`btn btn-${variant}`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {children || label}
    </button>
  );
};

/**
 * EDGE CASE 2: Props Drilling and Callback Propagation
 * Demonstrates how to properly pass callbacks through multiple layers
 */
interface GrandParentProps {
  initialCount?: number;
}

export const GrandParent: React.FC<GrandParentProps> = ({ initialCount = 0 }) => {
  const [count, setCount] = useState(initialCount);
  const [history, setHistory] = useState<string[]>([]);

  // Edge Case: Memoizing callbacks to prevent unnecessary re-renders
  const handleIncrement = useCallback(() => {
    setCount(prev => prev + 1);
    setHistory(prev => [...prev, `Incremented at ${new Date().toLocaleTimeString()}`]);
  }, []);

  const handleDecrement = useCallback(() => {
    setCount(prev => prev - 1);
    setHistory(prev => [...prev, `Decremented at ${new Date().toLocaleTimeString()}`]);
  }, []);

  return (
    <div style={{ border: '2px solid blue', padding: '20px', margin: '10px' }}>
      <h2>GrandParent - Count: {count}</h2>
      <Parent 
        count={count} 
        onIncrement={handleIncrement} 
        onDecrement={handleDecrement}
      />
      <div style={{ marginTop: '20px', fontSize: '12px' }}>
        <strong>Action History:</strong>
        <ul>
          {history.map((item, idx) => (
            <li key={idx}>{item}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

interface ParentProps {
  count: number;
  onIncrement: () => void;
  onDecrement: () => void;
}

const Parent: React.FC<ParentProps> = ({ count, onIncrement, onDecrement }) => {
  return (
    <div style={{ border: '2px solid green', padding: '20px', margin: '10px' }}>
      <h3>Parent - Passing props down</h3>
      <Child count={count} onIncrement={onIncrement} onDecrement={onDecrement} />
    </div>
  );
};

interface ChildProps {
  count: number;
  onIncrement: () => void;
  onDecrement: () => void;
}

const Child: React.FC<ChildProps> = ({ count, onIncrement, onDecrement }) => {
  return (
    <div style={{ border: '2px solid red', padding: '20px', margin: '10px' }}>
      <h4>Child - Count: {count}</h4>
      <button onClick={onIncrement}>+</button>
      <button onClick={onDecrement}>-</button>
    </div>
  );
};

/**
 * EDGE CASE 3: Children as Props (Composition Pattern)
 * Demonstrates flexible component composition with children
 */
interface CardProps {
  title?: string;
  footer?: React.ReactNode;
  children: React.ReactNode;
  // Edge Case: Render prop pattern
  renderHeader?: () => React.ReactNode;
}

export const Card: React.FC<CardProps> = ({ title, footer, children, renderHeader }) => {
  return (
    <div style={{ border: '1px solid #ccc', borderRadius: '8px', padding: '16px', margin: '10px' }}>
      {renderHeader ? (
        renderHeader()
      ) : title ? (
        <h3>{title}</h3>
      ) : null}
      <div>{children}</div>
      {footer && <div style={{ marginTop: '10px', borderTop: '1px solid #eee', paddingTop: '10px' }}>{footer}</div>}
    </div>
  );
};

/**
 * EDGE CASE 4: Props with Complex Types
 * Demonstrates handling objects, arrays, and nested structures
 */
interface ComplexItem {
  id: string;
  data: {
    name: string;
    metadata?: Record<string, unknown>;
  };
}

interface ComplexListProps {
  items: ComplexItem[];
  // Edge Case: Function that returns different types
  renderItem: (item: ComplexItem, index: number) => React.ReactNode;
  emptyMessage?: string;
  // Edge Case: Object with optional nested properties
  config?: {
    showIndex?: boolean;
    highlightFirst?: boolean;
    sortOrder?: 'asc' | 'desc';
  };
}

export const ComplexList: React.FC<ComplexListProps> = ({ 
  items, 
  renderItem, 
  emptyMessage = 'No items to display',
  config = {}
}) => {
  const { showIndex = false, highlightFirst = false, sortOrder } = config;

  // Edge Case: Handle empty arrays
  if (!items || items.length === 0) {
    return <div style={{ padding: '20px', textAlign: 'center' }}>{emptyMessage}</div>;
  }

  // Edge Case: Handle sorting without mutating original array
  const sortedItems = sortOrder 
    ? [...items].sort((a, b) => {
        const comparison = a.data.name.localeCompare(b.data.name);
        return sortOrder === 'asc' ? comparison : -comparison;
      })
    : items;

  return (
    <div>
      {sortedItems.map((item, index) => (
        <div 
          key={item.id} 
          style={{ 
            backgroundColor: highlightFirst && index === 0 ? '#ffffcc' : 'transparent',
            padding: '10px',
            borderBottom: '1px solid #eee'
          }}
        >
          {showIndex && <span style={{ fontWeight: 'bold', marginRight: '10px' }}>#{index + 1}</span>}
          {renderItem(item, index)}
        </div>
      ))}
    </div>
  );
};

/**
 * EDGE CASE 5: Props with Union Types and Type Guards
 */
type MessageProps = 
  | { type: 'text'; content: string; }
  | { type: 'html'; content: string; sanitize?: boolean; }
  | { type: 'component'; content: React.ComponentType; props?: Record<string, unknown>; };

export const Message: React.FC<MessageProps> = (props) => {
  // Edge Case: Type narrowing with discriminated unions
  switch (props.type) {
    case 'text':
      return <p>{props.content}</p>;
    
    case 'html':
      // Edge Case: Dangerous HTML with optional sanitization warning
      if (!props.sanitize) {
        console.warn('Rendering unsanitized HTML');
      }
      return <div dangerouslySetInnerHTML={{ __html: props.content }} />;
    
    case 'component': {
      const Component = props.content;
      return <Component {...(props.props || {})} />;
    }

    default: {
      // Edge Case: Exhaustive type checking
      // This line ensures all cases are handled at compile time
      return null;
    }
  }
};

/**
 * EDGE CASE 6: Forward Refs and Imperative Handles
 */
interface InputProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: 'text' | 'email' | 'password' | 'number';
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ label, value, onChange, placeholder, type = 'text' }, ref) => {
    return (
      <div style={{ marginBottom: '10px' }}>
        <label style={{ display: 'block', marginBottom: '5px' }}>{label}</label>
        <input
          ref={ref}
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          style={{ padding: '8px', width: '100%', boxSizing: 'border-box' }}
        />
      </div>
    );
  }
);

Input.displayName = 'Input';
