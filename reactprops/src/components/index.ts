/**
 * Central export file for all React pattern examples
 * Import from here to use any example in your own code
 */

// Props Edge Cases
export {
  Button,
  GrandParent,
  Card,
  ComplexList,
  Message,
  Input
} from './PropsEdgeCases';

// Hooks Demonstrations
export {
  UseStateDemo,
  UseEffectDemo,
  UseRefDemo,
  UseMemoCallbackDemo,
  UseReducerDemo,
  CustomHookDemo
} from './HooksDemo';

// Custom Hooks
export { useLocalStorage } from '../hooks/useLocalStorage';

// Controlled Components and Conditional Rendering
export {
  ControlledForm,
  ConditionalRenderingDemo,
  UncontrolledFormDemo
} from './ControlledAndConditional';

// Component Composition Patterns
export {
  CompoundComponentDemo,
  RenderPropsDemo,
  HOCDemo,
  UserListContainer,
  SlotPatternDemo,
  RadioGroupDemo,
  Layout,
  RadioGroup,
  Radio
} from './ComponentComposition';

// Complete Applications
export { ECommerceApp } from './ECommerceApp';
export { AllExamplesDemo } from './AllExamplesDemo';

// Types
export type { User, Product, CartItem, Notification } from '../types';
