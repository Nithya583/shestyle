import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import App from "./App";
import FaceMakeupPage from "./FaceMakeupPage";
import MakeupPage from "./MakeupPage";
import Feedback from "./Feedback";

/* Hair Styling */
import HairstylingPage from "./HairstylingPage";
import HairSerumPage from "./HairSerumPage"; // ✅ ADDED
import HairOilPage from "./HairOilPage";
import HeatProtectantPage from "./HeatProtectantSprayPage";
import HairMoussePage from "./HairMoussePage";
import HairGelPage from "./HairGelPage";
import HairSprayPage from "./HairSprayPage";
/* Eye Makeup */
import EyeMakeupPage from "./EyeMakeupPage";
import EyePencilPage from "./EyePencil";
import EyeMascaraPage from "./EyeMascara";
import EyeShadowPage from "./EyeShadow";
import EyeLinerPage from "./EyeLinerPage";

/* Tools */
import ToolsPage from "./ToolsPage";
import FaceToolsPage from './FaceToolsPage';
import EyeToolsPage from "./EyeToolsPage";
import HairToolsPage from "./HairTools";

/* Primer */
import PrimerPage from "./PrimerPage";
import ExplorePrimerPage from "./ExplorePrimerPage";

/* Foundation */
import FoundationPage from "./FoundationPage";
import ExploreFoundationPage from "./ExploreFoundationPage";

/* Concealer */
import ConcealerPage from "./ConcealerPage";
import ExploreConcealerPage from "./ExploreConcealerPage";

/* Face Extras */
import CompactPowderPage from "./CompactPowderPage";
import BlushPage from "./BlushPage";
import HighlighterPage from "./HighlighterPage";

/* Lip Makeup */
import LipMakeupPage from "./LipMakeupPage";
import LipBalmPage from "./LipBalmPage";
import LipLinerPage from "./LipLinerPage";
import ExploreLipLinerPage from "./ExploreLipLinerPage";
import LipstickPage from "./LipstickPage";
import ExploreLipstickShadesPage from "./ExploreLipstickShadesPage";
import LipGlossPage from "./LipGlossPage";

/* Skin Tone Finder */
import FindTonePage from "./FindTonePage";
import SkinToneQuizPage from "./SkinToneQuizPage";
import SkinTypeQuizPage from "./SkinTypeQuizPage";
import UndertoneQuizPage from "./UndertoneQuizPage";
import ResultPage from "./ResultPage";

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        {/* Landing */}
        <Route path="/" element={<App />} />
        {/* Makeup */}
        <Route path="/makeup" element={<MakeupPage />} />
        {/* Face Makeup */}
        <Route path="/face-makeup" element={<FaceMakeupPage />} />
        <Route path="/feedback" element={<Feedback />} />
        {/* Hair Styling */}
        <Route path="/hairstylingpage" element={<HairstylingPage />} />
        <Route path="/hairserumpage" element={<HairSerumPage />} />{" "}
        <Route path="/hairoilpage" element={<HairOilPage />} />
        <Route path="/heatprotectantpage" element={<HeatProtectantPage />} />
        <Route path="/hairmoussepage" element={<HairMoussePage />} />
        <Route path="/hairgelpage" element={<HairGelPage />} />
        <Route path="/hairspraypage" element={<HairSprayPage />} />
        {/* ✅ ADDED */}
        {/* Eye Makeup */}
        <Route path="/eye-makeup" element={<EyeMakeupPage />} />
        <Route path="/eye-pencil" element={<EyePencilPage />} />
        <Route path="/eye-mascara" element={<EyeMascaraPage />} />
        <Route path="/eye-shadow" element={<EyeShadowPage />} />
        <Route path="/eye-liner" element={<EyeLinerPage />} />
        {/* Tools */}
        <Route path="/tools" element={<ToolsPage />} />
        <Route path="/facetools" element={<FaceToolsPage />} />
        <Route path="/eyetools" element={<EyeToolsPage />} />
        <Route path="/hairtools" element={<HairToolsPage />} />
        {/* Primer */}
        <Route path="/primer" element={<PrimerPage />} />
        <Route path="/explore-primer" element={<ExplorePrimerPage />} />
        {/* Foundation */}
        <Route path="/foundation" element={<FoundationPage />} />
        <Route path="/explore-foundation" element={<ExploreFoundationPage />} />
        {/* Concealer */}
        <Route path="/concealer" element={<ConcealerPage />} />
        <Route path="/explore-concealer" element={<ExploreConcealerPage />} />
        {/* Face Extras */}
        <Route path="/compact-powder" element={<CompactPowderPage />} />
        <Route path="/blush" element={<BlushPage />} />
        <Route path="/highlighter" element={<HighlighterPage />} />
        {/* Lip Makeup */}
        <Route path="/lip-makeup" element={<LipMakeupPage />} />
        <Route path="/lip-balm" element={<LipBalmPage />} />
        <Route path="/lip-liner" element={<LipLinerPage />} />
        <Route path="/explore-lipliner" element={<ExploreLipLinerPage />} />
        <Route path="/lipstick" element={<LipstickPage />} />
        <Route
          path="/explore-lipstick-shades"
          element={<ExploreLipstickShadesPage />}
        />
        <Route path="/lip-gloss" element={<LipGlossPage />} />
        {/* Skin Tone Finder */}
        <Route path="/find-tone" element={<FindTonePage />} />
        <Route path="/skin-tone-quiz" element={<SkinToneQuizPage />} />
        <Route path="/skin-type-quiz" element={<SkinTypeQuizPage />} />
        <Route path="/undertone-quiz" element={<UndertoneQuizPage />} />
        <Route path="/result" element={<ResultPage />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>,
);
