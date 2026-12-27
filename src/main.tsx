import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import {startMotion} from './motion';

createRoot(document.getElementById('root')!).render(<App />);
startMotion();
