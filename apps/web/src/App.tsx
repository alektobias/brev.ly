import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Copy } from '@phosphor-icons/react';
import { Toaster } from "./components/ui/sonner";
import './App.css';
import { Button } from './components/ui/button';
import { IconButton } from './components/ui/icon-button';
import { Input } from './components/ui/input';

import { Dashboard } from './pages/Dashboard';
import { NotFound } from './pages/NotFound';
import { Redirect } from './pages/Redirect';

function DesignSystemPreview() {
  return (
    <div className="flex flex-col min-h-screen bg-gray-100 p-10 font-sans text-gray-600 gap-16">
      <div className="max-w-4xl w-full mx-auto space-y-12 bg-white p-12 rounded-xl shadow-sm">
        <h1 className="text-3xl font-bold text-gray-600 pb-4 border-b border-gray-200">
          Design System Components
        </h1>

        <section className="space-y-6">
          <h2 className="text-xl font-semibold border-b border-gray-100 pb-2">Buttons</h2>
          <div className="grid grid-cols-[200px_1fr] items-center gap-y-8">
            <span className="text-sm font-semibold tracking-wide text-gray-400">PRIMARY / DEFAULT</span>
            <div className="flex flex-wrap gap-4 items-center">
              <Button variant="primary">Label</Button>
            </div>

            <span className="text-sm font-semibold tracking-wide text-gray-400">PRIMARY / DISABLED</span>
            <div className="flex flex-wrap gap-4 items-center">
              <Button variant="primary" disabled>Label</Button>
            </div>

            <span className="text-sm font-semibold tracking-wide text-gray-400">SECONDARY / DEFAULT</span>
            <div className="flex flex-wrap gap-4 items-center">
              <Button variant="secondary"><Copy size={16} /> Label</Button>
            </div>

            <span className="text-sm font-semibold tracking-wide text-gray-400">SECONDARY / DISABLED</span>
            <div className="flex flex-wrap gap-4 items-center">
              <Button variant="secondary" disabled><Copy size={16} /> Label</Button>
            </div>
          </div>
        </section>

        <section className="space-y-6">
          <h2 className="text-xl font-semibold border-b border-gray-100 pb-2">Icon Button</h2>
          <div className="grid grid-cols-[200px_1fr] items-center gap-y-8">
            <span className="text-sm font-semibold tracking-wide text-gray-400">DEFAULT</span>
            <div className="flex flex-wrap gap-4 items-center">
              <IconButton><Copy size={20} /></IconButton>
            </div>
            <span className="text-sm font-semibold tracking-wide text-gray-400">HOVER DEMO</span>
            <div className="flex flex-wrap gap-4 items-center">
              <IconButton className="bg-white border-blue-base text-blue-base"><Copy size={20} /></IconButton>
              <span className="text-xs text-gray-400 opacity-80">(forced hover state class)</span>
            </div>
          </div>
        </section>

        <section className="space-y-6">
          <h2 className="text-xl font-semibold border-b border-gray-100 pb-2">Inputs</h2>
          <div className="grid grid-cols-[200px_1fr] items-center gap-y-10 gap-x-4">
            <span className="text-sm font-semibold tracking-wide text-gray-400">EMPTY / DEFAULT</span>
            <div className="max-w-sm w-full">
              <Input label="TÍTULO" placeholder="Placeholder" />
            </div>

            <span className="text-sm font-semibold tracking-wide text-gray-400">EMPTY / ACTIVE</span>
            <div className="max-w-sm w-full">
              <Input label="TÍTULO" placeholder="|" className="border-blue-base ring-1 ring-blue-base" />
            </div>

            <span className="text-sm font-semibold tracking-wide text-gray-400">EMPTY / ERROR</span>
            <div className="max-w-sm w-full">
              <Input label="TÍTULO" placeholder="|" error="Error message" />
            </div>

            <span className="text-sm font-semibold tracking-wide text-gray-400">FILLED / DEFAULT</span>
            <div className="max-w-sm w-full">
              <Input label="TÍTULO" defaultValue="Text" />
            </div>

            <span className="text-sm font-semibold tracking-wide text-gray-400">FILLED / ERROR</span>
            <div className="max-w-sm w-full">
              <Input label="TÍTULO" defaultValue="Text" error="Error message" />
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/not-found" element={<NotFound />} />
        <Route path="/:code" element={<Redirect />} />
      </Routes>
      <Toaster />
    </BrowserRouter>
  );
}

export default App;
