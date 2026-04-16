import React, { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';

/**
 * PATTERN 1: Compound Components
 * Components that work together to form a complete UI
 */

// Edge Case: Using Context to share state between compound components
interface TabsContextValue {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const TabsContext = createContext<TabsContextValue | undefined>(undefined);

interface TabsProps {
  defaultTab?: string;
  children: ReactNode;
}

const Tabs: React.FC<TabsProps> & {
  List: typeof TabList;
  Tab: typeof Tab;
  Panel: typeof TabPanel;
  Panels: typeof TabPanels;
} = ({ defaultTab = '', children }) => {
  const [activeTab, setActiveTab] = useState(defaultTab);

  return (
    <TabsContext.Provider value={{ activeTab, setActiveTab }}>
      <div style={{ border: '1px solid #ccc', borderRadius: '8px', padding: '10px' }}>
        {children}
      </div>
    </TabsContext.Provider>
  );
};

const TabList: React.FC<{ children: ReactNode }> = ({ children }) => {
  return (
    <div style={{ display: 'flex', borderBottom: '2px solid #ccc', marginBottom: '10px' }}>
      {children}
    </div>
  );
};

interface TabProps {
  id: string;
  children: ReactNode;
}

const Tab: React.FC<TabProps> = ({ id, children }) => {
  const context = useContext(TabsContext);
  
  // Edge Case: Handle missing context
  if (!context) {
    throw new Error('Tab must be used within Tabs component');
  }

  const { activeTab, setActiveTab } = context;
  const isActive = activeTab === id;

  return (
    <button
      onClick={() => setActiveTab(id)}
      style={{
        padding: '10px 20px',
        border: 'none',
        background: isActive ? '#007bff' : '#f0f0f0',
        color: isActive ? 'white' : 'black',
        cursor: 'pointer',
        borderRadius: '4px 4px 0 0',
        marginRight: '5px'
      }}
    >
      {children}
    </button>
  );
};

const TabPanels: React.FC<{ children: ReactNode }> = ({ children }) => {
  return <div>{children}</div>;
};

interface TabPanelProps {
  id: string;
  children: ReactNode;
}

const TabPanel: React.FC<TabPanelProps> = ({ id, children }) => {
  const context = useContext(TabsContext);
  
  if (!context) {
    throw new Error('TabPanel must be used within Tabs component');
  }

  const { activeTab } = context;

  // Edge Case: Only render active panel
  if (activeTab !== id) {
    return null;
  }

  return <div style={{ padding: '20px' }}>{children}</div>;
};

// Attach sub-components to main component
Tabs.List = TabList;
Tabs.Tab = Tab;
Tabs.Panel = TabPanel;
Tabs.Panels = TabPanels;

export const CompoundComponentDemo = () => {
  return (
    <div style={{ margin: '20px' }}>
      <h3>Compound Components Pattern</h3>
      
      <Tabs defaultTab="tab1">
        <Tabs.List>
          <Tabs.Tab id="tab1">Profile</Tabs.Tab>
          <Tabs.Tab id="tab2">Settings</Tabs.Tab>
          <Tabs.Tab id="tab3">Notifications</Tabs.Tab>
        </Tabs.List>

        <Tabs.Panels>
          <Tabs.Panel id="tab1">
            <h4>Profile Information</h4>
            <p>Name: John Doe</p>
            <p>Email: john@example.com</p>
          </Tabs.Panel>

          <Tabs.Panel id="tab2">
            <h4>Settings</h4>
            <label>
              <input type="checkbox" /> Enable notifications
            </label>
            <br />
            <label>
              <input type="checkbox" /> Dark mode
            </label>
          </Tabs.Panel>

          <Tabs.Panel id="tab3">
            <h4>Notifications</h4>
            <p>You have 3 new notifications</p>
            <ul>
              <li>New message from Alice</li>
              <li>System update available</li>
              <li>Your subscription expires soon</li>
            </ul>
          </Tabs.Panel>
        </Tabs.Panels>
      </Tabs>
    </div>
  );
};

/**
 * PATTERN 2: Render Props
 * Edge Case: Passing render functions for flexible rendering
 */
interface MouseTrackerProps {
  render: (position: { x: number; y: number }) => ReactNode;
}

const MouseTracker: React.FC<MouseTrackerProps> = ({ render }) => {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent) => {
    setPosition({ x: e.clientX, y: e.clientY });
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      style={{
        height: '200px',
        border: '2px dashed #ccc',
        position: 'relative',
        cursor: 'crosshair'
      }}
    >
      {render(position)}
    </div>
  );
};

export const RenderPropsDemo = () => {
  return (
    <div style={{ margin: '20px' }}>
      <h3>Render Props Pattern</h3>
      
      {/* Edge Case: Different render implementations */}
      <h4>Example 1: Display Coordinates</h4>
      <MouseTracker
        render={({ x, y }) => (
          <div style={{ padding: '20px' }}>
            <h5>Mouse Position:</h5>
            <p>X: {x}, Y: {y}</p>
          </div>
        )}
      />

      <h4>Example 2: Following Dot</h4>
      <MouseTracker
        render={({ x, y }) => (
          <div
            style={{
              position: 'absolute',
              left: x - 10,
              top: y - 10,
              width: '20px',
              height: '20px',
              borderRadius: '50%',
              background: 'red',
              pointerEvents: 'none'
            }}
          />
        )}
      />
    </div>
  );
};

/**
 * PATTERN 3: Higher-Order Component (HOC)
 * Edge Case: Wrapping components with additional functionality
 */
interface WithLoadingProps {
  isLoading: boolean;
}

function withLoading<P extends object>(
  Component: React.ComponentType<P>
): React.FC<P & WithLoadingProps> {
  return ({ isLoading, ...props }: WithLoadingProps & P) => {
    if (isLoading) {
      return (
        <div style={{ padding: '20px', textAlign: 'center', background: '#f0f0f0' }}>
          Loading...
        </div>
      );
    }

    return <Component {...(props as P)} />;
  };
}

interface DataDisplayProps {
  data: string[];
}

const DataDisplay: React.FC<DataDisplayProps> = ({ data }) => {
  return (
    <div>
      <h4>Data List:</h4>
      <ul>
        {data.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
};

const DataDisplayWithLoading = withLoading(DataDisplay);

export const HOCDemo = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [data, setData] = useState<string[]>([]);

  const loadData = () => {
    setIsLoading(true);
    setTimeout(() => {
      setData(['Item 1', 'Item 2', 'Item 3', 'Item 4']);
      setIsLoading(false);
    }, 2000);
  };

  const clearData = () => {
    setData([]);
  };

  return (
    <div style={{ margin: '20px', border: '2px solid purple', padding: '20px' }}>
      <h3>Higher-Order Component Pattern</h3>
      
      <div style={{ marginBottom: '10px' }}>
        <button onClick={loadData}>Load Data</button>
        <button onClick={clearData} style={{ marginLeft: '10px' }}>Clear Data</button>
      </div>

      <DataDisplayWithLoading isLoading={isLoading} data={data} />
    </div>
  );
};

/**
 * PATTERN 4: Container/Presentational Components
 * Edge Case: Separating logic from presentation
 */

// Presentational Component (Pure, no logic)
interface UserCardProps {
  name: string;
  email: string;
  avatar?: string;
  onEdit: () => void;
  onDelete: () => void;
}

const UserCard: React.FC<UserCardProps> = ({ name, email, avatar, onEdit, onDelete }) => {
  return (
    <div style={{
      border: '1px solid #ccc',
      borderRadius: '8px',
      padding: '16px',
      margin: '10px 0',
      display: 'flex',
      alignItems: 'center',
      gap: '15px'
    }}>
      <div
        style={{
          width: '50px',
          height: '50px',
          borderRadius: '50%',
          background: avatar ? `url(${avatar})` : '#ccc',
          backgroundSize: 'cover'
        }}
      />
      <div style={{ flex: 1 }}>
        <h4 style={{ margin: '0 0 5px 0' }}>{name}</h4>
        <p style={{ margin: 0, color: '#666' }}>{email}</p>
      </div>
      <div>
        <button onClick={onEdit} style={{ marginRight: '5px' }}>Edit</button>
        <button onClick={onDelete} style={{ background: '#dc3545', color: 'white' }}>Delete</button>
      </div>
    </div>
  );
};

// Container Component (Handles logic and state)
export const UserListContainer = () => {
  const [users, setUsers] = useState([
    { id: 1, name: 'Alice Johnson', email: 'alice@example.com' },
    { id: 2, name: 'Bob Smith', email: 'bob@example.com' },
    { id: 3, name: 'Charlie Brown', email: 'charlie@example.com' }
  ]);

  const [editingId, setEditingId] = useState<number | null>(null);

  const handleEdit = (id: number) => {
    setEditingId(id);
    console.log(`Editing user ${id}`);
    // In real app, would show edit modal
  };

  const handleDelete = (id: number) => {
    // Edge Case: Confirm before delete
    if (confirm('Are you sure you want to delete this user?')) {
      setUsers(users.filter(user => user.id !== id));
    }
  };

  return (
    <div style={{ margin: '20px', border: '2px solid green', padding: '20px' }}>
      <h3>Container/Presentational Pattern</h3>
      
      {users.length === 0 ? (
        <p>No users to display</p>
      ) : (
        users.map(user => (
          <UserCard
            key={user.id}
            name={user.name}
            email={user.email}
            onEdit={() => handleEdit(user.id)}
            onDelete={() => handleDelete(user.id)}
          />
        ))
      )}

      {editingId && (
        <div style={{ marginTop: '10px', padding: '10px', background: '#e7f3ff' }}>
          Currently editing user ID: {editingId}
          <button onClick={() => setEditingId(null)} style={{ marginLeft: '10px' }}>
            Cancel
          </button>
        </div>
      )}
    </div>
  );
};

/**
 * PATTERN 5: Slot Pattern (Similar to Vue slots)
 */
interface LayoutProps {
  header?: ReactNode;
  sidebar?: ReactNode;
  main: ReactNode;
  footer?: ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ header, sidebar, main, footer }) => {
  return (
    <div style={{ border: '2px solid navy', padding: '10px' }}>
      {header && (
        <header style={{ background: '#007bff', color: 'white', padding: '10px', marginBottom: '10px' }}>
          {header}
        </header>
      )}
      
      <div style={{ display: 'flex', gap: '10px', minHeight: '200px' }}>
        {sidebar && (
          <aside style={{ width: '200px', background: '#f0f0f0', padding: '10px' }}>
            {sidebar}
          </aside>
        )}
        
        <main style={{ flex: 1, background: '#fff', padding: '10px' }}>
          {main}
        </main>
      </div>

      {footer && (
        <footer style={{ background: '#333', color: 'white', padding: '10px', marginTop: '10px' }}>
          {footer}
        </footer>
      )}
    </div>
  );
};

export const SlotPatternDemo = () => {
  return (
    <div style={{ margin: '20px' }}>
      <h3>Slot Pattern</h3>
      
      <Layout
        header={<h2>My Application</h2>}
        sidebar={
          <nav>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              <li><a href="#">Home</a></li>
              <li><a href="#">About</a></li>
              <li><a href="#">Contact</a></li>
            </ul>
          </nav>
        }
        main={
          <div>
            <h3>Main Content</h3>
            <p>This is the main content area where your primary content goes.</p>
            <p>The layout pattern allows flexible composition of UI sections.</p>
          </div>
        }
        footer={<p>&copy; 2024 My Company. All rights reserved.</p>}
      />
    </div>
  );
};

/**
 * PATTERN 6: Composition with Children Manipulation
 * Edge Case: Cloning and manipulating children
 */
interface RadioGroupProps {
  name: string;
  value: string;
  onChange: (value: string) => void;
  children: ReactNode;
}

export const RadioGroup: React.FC<RadioGroupProps> = ({ name, value, onChange, children }) => {
  // Edge Case: Clone children and inject props
  const clonedChildren = React.Children.map(children, (child) => {
    if (React.isValidElement<RadioProps>(child)) {
      return React.cloneElement(child, {
        name,
        checked: child.props.value === value,
        onChange: () => onChange(child.props.value),
      });
    }
    return child;
  });

  return <div>{clonedChildren}</div>;
};

interface RadioProps {
  value: string;
  label: string;
  name?: string;
  checked?: boolean;
  onChange?: () => void;
}

export const Radio: React.FC<RadioProps> = ({ value, label, name, checked, onChange }) => {
  return (
    <label style={{ display: 'block', marginBottom: '8px' }}>
      <input
        type="radio"
        name={name}
        value={value}
        checked={checked}
        onChange={onChange}
        style={{ marginRight: '8px' }}
      />
      {label}
    </label>
  );
};

export const RadioGroupDemo = () => {
  const [selectedOption, setSelectedOption] = useState('option1');

  return (
    <div style={{ margin: '20px', border: '2px solid orange', padding: '20px' }}>
      <h3>Children Manipulation Pattern</h3>
      
      <RadioGroup name="options" value={selectedOption} onChange={setSelectedOption}>
        <Radio value="option1" label="Option 1" />
        <Radio value="option2" label="Option 2" />
        <Radio value="option3" label="Option 3" />
      </RadioGroup>

      <p style={{ marginTop: '10px' }}>Selected: {selectedOption}</p>
    </div>
  );
};
