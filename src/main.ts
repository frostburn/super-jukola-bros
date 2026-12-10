import './styles.css';
import { mountPlaceholder } from './placeholder';

const root = document.querySelector<HTMLDivElement>('#app');

if (!root) {
  throw new Error('The application root #app is missing.');
}

mountPlaceholder(root);
