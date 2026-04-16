import React, { useState } from 'react';
import { 
  Button, 
  GrandParent, 
  Card, 
  ComplexList, 
  Message, 
  Input 
} from './PropsEdgeCases';
import {
  UseStateDemo,
  UseEffectDemo,
  UseRefDemo,
  UseMemoCallbackDemo,
  UseReducerDemo,
  CustomHookDemo
} from './HooksDemo';
import {
  ControlledForm,
  ConditionalRenderingDemo,
  UncontrolledFormDemo
} from './ControlledAndConditional';
import {
  CompoundComponentDemo,
  RenderPropsDemo,
  HOCDemo,
  UserListContainer,
  SlotPatternDemo,
  RadioGroupDemo
} from './ComponentComposition';

export const AllExamplesDemo: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'props' | 'hooks' | 'forms' | 'composition'>('props');

  const tabs = [
    { id: 'props' as const, label: '1. Props Edge Cases' },
    { id: 'hooks' as const, label: '2. React Hooks' },
    { id: 'forms' as const, label: '3. Controlled & Conditional' },
    { id: 'composition' as const, label: '4. Component Composition' }
  ];

  return (
    <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '20px' }}>
      <header style={{ 
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        padding: '30px',
        borderRadius: '12px',
        marginBottom: '30px'
      }}>
        <h1 style={{ margin: '0 0 10px 0' }}>React Advanced Concepts Demo</h1>
        <p style={{ margin: 0, opacity: 0.9 }}>
          Comprehensive examples covering Props, Hooks, Forms, Conditional Rendering, and Component Composition
        </p>
      </header>

      {/* Tab Navigation */}
      <div style={{ 
        display: 'flex', 
        gap: '10px', 
        marginBottom: '30px',
        borderBottom: '2px solid #e0e0e0'
      }}>
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            style={{
              padding: '15px 25px',
              background: activeTab === tab.id ? '#667eea' : 'transparent',
              color: activeTab === tab.id ? 'white' : '#333',
              border: 'none',
              borderBottom: activeTab === tab.id ? '3px solid #667eea' : '3px solid transparent',
              cursor: 'pointer',
              fontSize: '16px',
              fontWeight: activeTab === tab.id ? 'bold' : 'normal',
              transition: 'all 0.3s ease'
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Props Edge Cases Tab */}
      {activeTab === 'props' && (
        <div>
          <h2>1. Props Edge Cases</h2>
          <p style={{ color: '#666', marginBottom: '30px' }}>
            Understanding edge cases in props is crucial for building robust React applications.
            This section covers optional props, default values, callback props, children, complex types, and more.
          </p>

          <section>
            <h3>1.1 Optional Props & Callbacks</h3>
            <div style={{ padding: '20px', background: '#f9f9f9', borderRadius: '8px' }}>
              <Button label="Default Button" />
              <Button 
                label="Primary with Click" 
                variant="primary"
                onClick={() => alert('Clicked!')}
              />
              <Button 
                label="Disabled" 
                variant="danger"
                disabled 
              />
              <Button 
                label="" 
                variant="secondary"
                onHover={(hovered) => console.log('Hover:', hovered)}
              >
                Custom Children Content
              </Button>
            </div>
          </section>

          <section style={{ marginTop: '30px' }}>
            <h3>1.2 Props Drilling & Callback Propagation</h3>
            <p style={{ fontSize: '14px', color: '#666' }}>
              Demonstrates passing callbacks through multiple component layers and memoization.
            </p>
            <GrandParent initialCount={5} />
          </section>

          <section style={{ marginTop: '30px' }}>
            <h3>1.3 Children as Props (Composition)</h3>
            <div style={{ padding: '20px', background: '#f9f9f9', borderRadius: '8px' }}>
              <Card title="Basic Card">
                <p>This is content passed as children.</p>
              </Card>

              <Card 
                renderHeader={() => (
                  <div style={{ background: '#667eea', color: 'white', padding: '10px', margin: '-16px -16px 16px' }}>
                    Custom Header via Render Prop
                  </div>
                )}
                footer={<div style={{ textAlign: 'right' }}><button>Action</button></div>}
              >
                <p>Card with custom header and footer</p>
              </Card>
            </div>
          </section>

          <section style={{ marginTop: '30px' }}>
            <h3>1.4 Complex Props & Render Functions</h3>
            <ComplexList
              items={[
                { id: '1', data: { name: 'Alice', metadata: { role: 'admin' } } },
                { id: '2', data: { name: 'Bob', metadata: { role: 'user' } } },
                { id: '3', data: { name: 'Charlie', metadata: { role: 'guest' } } }
              ]}
              renderItem={(item) => (
                <div>
                  <strong>{item.data.name}</strong>
                  {item.data.metadata && (
                    <span style={{ marginLeft: '10px', fontSize: '12px', color: '#666' }}>
                      Role: {item.data.metadata.role as string}
                    </span>
                  )}
                </div>
              )}
              config={{
                showIndex: true,
                highlightFirst: true,
                sortOrder: 'asc'
              }}
            />
          </section>

          <section style={{ marginTop: '30px' }}>
            <h3>1.5 Union Types & Discriminated Unions</h3>
            <div style={{ padding: '20px', background: '#f9f9f9', borderRadius: '8px' }}>
              <Message type="text" content="This is plain text" />
              <Message type="html" content="<strong>Bold HTML</strong>" sanitize />
              <Message 
                type="component" 
                content={() => <div style={{ color: 'blue' }}>Component as content</div>} 
              />
            </div>
          </section>

          <section style={{ marginTop: '30px' }}>
            <h3>1.6 Forward Refs</h3>
            <ForwardRefExample />
          </section>
        </div>
      )}

      {/* Hooks Tab */}
      {activeTab === 'hooks' && (
        <div>
          <h2>2. React Hooks Deep Dive</h2>
          <p style={{ color: '#666', marginBottom: '30px' }}>
            Master React hooks with edge cases including functional updates, cleanup, refs, memoization, and custom hooks.
          </p>

          <UseStateDemo />
          <UseEffectDemo />
          <UseRefDemo />
          <UseMemoCallbackDemo />
          <UseReducerDemo />
          <CustomHookDemo />
        </div>
      )}

      {/* Forms & Conditional Tab */}
      {activeTab === 'forms' && (
        <div>
          <h2>3. Controlled Components & Conditional Rendering</h2>
          <p style={{ color: '#666', marginBottom: '30px' }}>
            Learn proper form handling, validation, controlled vs uncontrolled components, and complex conditional rendering patterns.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
            <ControlledForm />
            <UncontrolledFormDemo />
          </div>

          <div style={{ marginTop: '30px' }}>
            <ConditionalRenderingDemo />
          </div>
        </div>
      )}

      {/* Composition Tab */}
      {activeTab === 'composition' && (
        <div>
          <h2>4. Component Composition Patterns</h2>
          <p style={{ color: '#666', marginBottom: '30px' }}>
            Advanced patterns including Compound Components, Render Props, HOCs, Container/Presentational, and Slots.
          </p>

          <CompoundComponentDemo />
          <RenderPropsDemo />
          <HOCDemo />
          <UserListContainer />
          <SlotPatternDemo />
          <RadioGroupDemo />
        </div>
      )}

      {/* Footer */}
      <footer style={{ 
        marginTop: '60px', 
        padding: '30px', 
        background: '#f5f5f5', 
        borderRadius: '8px',
        textAlign: 'center'
      }}>
        <h3>Key Edge Cases Covered</h3>
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
          gap: '20px',
          marginTop: '20px',
          textAlign: 'left'
        }}>
          <div>
            <h4>Props</h4>
            <ul style={{ fontSize: '14px' }}>
              <li>Optional props with defaults</li>
              <li>Callback memoization</li>
              <li>Children manipulation</li>
              <li>Discriminated unions</li>
              <li>Forward refs</li>
            </ul>
          </div>
          <div>
            <h4>Hooks</h4>
            <ul style={{ fontSize: '14px' }}>
              <li>Functional state updates</li>
              <li>Effect cleanup</li>
              <li>Ref for mutable values</li>
              <li>Expensive computations</li>
              <li>Custom hooks</li>
            </ul>
          </div>
          <div>
            <h4>Forms</h4>
            <ul style={{ fontSize: '14px' }}>
              <li>Controlled components</li>
              <li>Form validation</li>
              <li>Debounced validation</li>
              <li>Multiple input types</li>
              <li>Error handling</li>
            </ul>
          </div>
          <div>
            <h4>Rendering</h4>
            <ul style={{ fontSize: '14px' }}>
              <li>Loading states</li>
              <li>Error boundaries</li>
              <li>Empty states</li>
              <li>Role-based rendering</li>
              <li>Nested conditions</li>
            </ul>
          </div>
        </div>
      </footer>
    </div>
  );
};

// Helper component for forward ref example
const ForwardRefExample: React.FC = () => {
  const inputRef = React.useRef<HTMLInputElement>(null);
  const [value, setValue] = useState('');

  return (
    <div style={{ padding: '20px', background: '#f9f9f9', borderRadius: '8px' }}>
      <Input
        ref={inputRef}
        label="Forwarded Ref Input"
        value={value}
        onChange={setValue}
        placeholder="Type something..."
      />
      <button 
        onClick={() => inputRef.current?.focus()}
        style={{ marginTop: '10px' }}
      >
        Focus Input (via ref)
      </button>
    </div>
  );
};
