import { BrowserRouter, Routes, Route } from "react-router-dom";

import DocsLayout from "./layouts/DocsLayout";
import Home from "./pages/Home";
import Architecture from "./pages/Architecture";
import GettingStarted from "./pages/GettingStarted";
import Frontend from "./pages/Frontend";
import Backend from "./pages/Backend";
import DatabasePage from "./pages/Database";
import Security from "./pages/Security";
import AIIntegration from "./pages/AIIntegration";
import APIReference from "./pages/APIReference";
import Deployment from "./pages/Deployment";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <BrowserRouter>
      <DocsLayout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/architecture" element={<Architecture />} />
          <Route path="/getting-started" element={<GettingStarted />} />
          <Route path="/frontend" element={<Frontend />} />
          <Route path="/backend" element={<Backend />} />
          <Route path="/database" element={<DatabasePage />} />
          <Route path="/security" element={<Security />} />
          <Route path="/ai-integration" element={<AIIntegration />} />
          <Route path="/api-reference" element={<APIReference />} />
          <Route path="/deployment" element={<Deployment />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </DocsLayout>
    </BrowserRouter>
  );
}

export default App;