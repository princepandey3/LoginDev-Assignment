import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import {
  User,
  Mail,
  Shield,
  Calendar,
  CheckCircle,
  Server,
  Database,
  Lock,
  Globe,
  Zap,
} from 'lucide-react';

const techStack = [
  { icon: Server, label: 'Node.js + Express', desc: 'REST API with MVC pattern' },
  { icon: Database, label: 'MongoDB + Mongoose', desc: 'Document database with schemas' },
  { icon: Lock, label: 'JWT + bcryptjs', desc: 'Secure token-based authentication' },
  { icon: Globe, label: 'React + Vite', desc: 'Fast frontend with React Router' },
  { icon: Zap, label: 'Tailwind CSS', desc: 'Utility-first responsive styling' },
  { icon: Shield, label: 'Protected Routes', desc: 'Client + server-side guards' },
];

const features = [
  'JWT stored in localStorage with automatic header injection',
  'bcrypt password hashing (salt rounds: 12)',
  'Express-validator input validation on all endpoints',
  'Global error handler with Mongoose error normalisation',
  'CORS configured for production cross-origin requests',
  'MVC architecture: models / controllers / routes / middleware',
  'Token hydration on page refresh via /api/auth/me',
  'Deployment-ready: Render (API) + Vercel (client)',
];

export default function DashboardPage() {
  const { user } = useAuth();

  const memberSince = user
    ? new Intl.DateTimeFormat('en-US', { month: 'long', year: 'numeric' }).format(
        new Date(user.createdAt)
      )
    : '';

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        {/* Hero greeting */}
        <div className="bg-gradient-to-r from-blue-600 to-cyan-500 rounded-2xl p-8 text-white shadow-lg">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center shrink-0">
              <User className="w-8 h-8" />
            </div>
            <div>
              <p className="text-blue-100 text-sm font-medium uppercase tracking-wider">
                Welcome back
              </p>
              <h1 className="text-3xl font-bold mt-0.5">{user?.name}</h1>
              <p className="text-blue-100 text-sm mt-1">
                You are authenticated and viewing a protected route.
              </p>
            </div>
          </div>
        </div>

        {/* Profile card + stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Profile details */}
          <div className="md:col-span-2 bg-white rounded-2xl border border-slate-200 p-6 space-y-5">
            <h2 className="text-lg font-semibold text-slate-800">Profile</h2>

            <div className="space-y-4">
              <InfoRow icon={User} label="Full name" value={user?.name ?? ''} />
              <InfoRow icon={Mail} label="Email address" value={user?.email ?? ''} />
              <InfoRow icon={Shield} label="Role" value={user?.role ?? ''} capitalize />
              <InfoRow icon={Calendar} label="Member since" value={memberSince} />
            </div>
          </div>

          {/* Auth status */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col justify-between">
            <div>
              <h2 className="text-lg font-semibold text-slate-800 mb-4">Auth status</h2>
              <div className="space-y-3">
                <StatusBadge label="JWT verified" />
                <StatusBadge label="Session active" />
                <StatusBadge label="Route protected" />
                <StatusBadge label="Token persisted" />
              </div>
            </div>
            <div className="mt-6 bg-slate-50 rounded-xl p-4">
              <p className="text-xs font-mono text-slate-500 break-all leading-relaxed">
                User ID: {user?.id}
              </p>
            </div>
          </div>
        </div>

        {/* Tech stack */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6">
          <h2 className="text-lg font-semibold text-slate-800 mb-5">Tech stack</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {techStack.map(({ icon: Icon, label, desc }) => (
              <div
                key={label}
                className="flex items-start gap-3 p-4 rounded-xl bg-slate-50 border border-slate-100 hover:border-blue-200 hover:bg-blue-50 transition-colors"
              >
                <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center shrink-0">
                  <Icon className="w-4 h-4 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-800">{label}</p>
                  <p className="text-xs text-slate-500 mt-0.5">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Implementation features */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6">
          <h2 className="text-lg font-semibold text-slate-800 mb-5">Implementation features</h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {features.map((f) => (
              <li key={f} className="flex items-start gap-2 text-sm text-slate-600">
                <CheckCircle className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                {f}
              </li>
            ))}
          </ul>
        </div>
      </main>
    </div>
  );
}

function InfoRow({
  icon: Icon,
  label,
  value,
  capitalize,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
  capitalize?: boolean;
}) {
  return (
    <div className="flex items-center gap-3">
      <div className="w-9 h-9 rounded-lg bg-slate-100 flex items-center justify-center shrink-0">
        <Icon className="w-4 h-4 text-slate-500" />
      </div>
      <div>
        <p className="text-xs text-slate-400 font-medium">{label}</p>
        <p className={`text-sm font-semibold text-slate-800 ${capitalize ? 'capitalize' : ''}`}>
          {value}
        </p>
      </div>
    </div>
  );
}

function StatusBadge({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-2 text-sm text-emerald-700">
      <div className="w-2 h-2 rounded-full bg-emerald-500" />
      {label}
    </div>
  );
}
