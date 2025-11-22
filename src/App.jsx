import { Routes, Route } from "react-router-dom";
import Home from './pages/Home';
import Send from './pages/Send';
import Activity from './pages/Activity';
import Search from './pages/Search';
import Profile from './pages/Profile';
import BottomNav from './components/BottomNav';
import Amount from "./pages/Amount";
import VerifyIdentity from "./pages/VerifyIdentity";
import VerifySSN from "./pages/VerifySSN";
import AddCustomAmount from "./pages/AddCustomAmount";
import LoadingAddMoney from "./pages/LoadingAddMoney";
import SuccessAddMoney from "./pages/SuccessAddMoney";
import SendProcessing from "./pages/SendProcessing";
import SendSuccess from "./pages/SendSuccess";
import ActivityDetail from "./pages/ActivityDetail";

export default function App() {
  return (
    <div className="max-w-md mx-auto p-4 pb-24 min-h-screen">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/send" element={<Send />} />
        <Route path="/activity" element={<Activity />} />
        <Route path="/search" element={<Search />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/amount" element={<Amount />} />
        <Route path="/add-custom-amount" element={<AddCustomAmount />} />
        <Route path="/verify" element={<VerifyIdentity />} />
        <Route path="/verify-ssn" element={<VerifySSN />} />
        <Route path="/loading-add-money" element={<LoadingAddMoney />} />
        <Route path="/success-add-money" element={<SuccessAddMoney />} />
        <Route path="/send-processing" element={<SendProcessing />} />
        <Route path="/send-success" element={<SendSuccess />} />
        <Route path="/tx/:id" element={<ActivityDetail />} />
      </Routes>
      <BottomNav />
    </div>
  );
}
