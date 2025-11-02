import { useState } from 'react';
import Layout from './components/Layout';
import NSSEnrollmentSection from './components/sections/NSSEnrollment';
import HostelsSection from './components/sections/Hostels';
import DepartmentsSection from './components/sections/Departments';
import ProgrammesSection from './components/sections/Programmes';
import EnrollmentSection from './components/sections/Enrollment';
import ResultsSection from './components/sections/Results';
import PlacementsSection from './components/sections/Placements';
import StaffSection from './components/sections/Staff';
import ScholarshipsSection from './components/sections/Scholarships';

function App() {
  const [currentSection, setCurrentSection] = useState('nss');

  const renderSection = () => {
    switch (currentSection) {
      case 'nss':
        return <NSSEnrollmentSection />;
      case 'hostels':
        return <HostelsSection />;
      case 'departments':
        return <DepartmentsSection />;
      case 'programmes':
        return <ProgrammesSection />;
      case 'enrollment':
        return <EnrollmentSection />;
      case 'results':
        return <ResultsSection />;
      case 'placements':
        return <PlacementsSection />;
      case 'staff':
        return <StaffSection />;
      case 'scholarships':
        return <ScholarshipsSection />;
      default:
        return <NSSEnrollmentSection />;
    }
  };

  return (
    <Layout currentSection={currentSection} onNavigate={setCurrentSection}>
      {renderSection()}
    </Layout>
  );
}

export default App;
