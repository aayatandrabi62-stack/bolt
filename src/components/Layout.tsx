import { ReactNode } from 'react';
import { Menu, Database } from 'lucide-react';

interface LayoutProps {
  children: ReactNode;
  currentSection: string;
  onNavigate: (section: string) => void;
}

const sections = [
  { id: 'nss', label: 'NSS Enrollment' },
  { id: 'hostels', label: 'Hostels' },
  { id: 'departments', label: 'Departments' },
  { id: 'programmes', label: 'Programmes' },
  { id: 'enrollment', label: 'Student Enrollment' },
  { id: 'results', label: 'Examination Results' },
  { id: 'placements', label: 'Placements' },
  { id: 'staff', label: 'Staff Positions' },
  { id: 'scholarships', label: 'Scholarships' },
];

export default function Layout({ children, currentSection, onNavigate }: LayoutProps) {
  return (
    <div className="min-h-screen bg-slate-50">
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3">
              <Database className="w-8 h-8 text-blue-600" />
              <h1 className="text-xl font-semibold text-slate-800">
                University Database System
              </h1>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-6">
          <aside className="w-64 flex-shrink-0">
            <div className="bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden sticky top-24">
              <div className="p-4 bg-slate-50 border-b border-slate-200">
                <div className="flex items-center space-x-2">
                  <Menu className="w-5 h-5 text-slate-600" />
                  <h2 className="font-semibold text-slate-700">Sections</h2>
                </div>
              </div>
              <nav className="p-2">
                {sections.map((section) => (
                  <button
                    key={section.id}
                    onClick={() => onNavigate(section.id)}
                    className={`w-full text-left px-4 py-2.5 rounded-md transition-colors mb-1 ${
                      currentSection === section.id
                        ? 'bg-blue-50 text-blue-700 font-medium'
                        : 'text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    {section.label}
                  </button>
                ))}
              </nav>
            </div>
          </aside>

          <main className="flex-1 min-w-0">
            <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
              {children}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
