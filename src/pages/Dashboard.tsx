import Header from '../components/Header';
import DashboardCard from '../components/DashboardCard';
import dashboardData from '../data/dashboardData.json';

const Dashboard: React.FC = () => {
  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f9fafb' }}>
      <Header />
      <main style={{ padding: '2rem' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '1.5rem',
            maxWidth: '1200px',
            margin: '0 auto',
          }}
        >
          <DashboardCard title="Patients" value={dashboardData.patients} />
          <DashboardCard title="Doctors" value={dashboardData.doctors} />
          <DashboardCard title="Appointments" value={dashboardData.appointments} />
          <DashboardCard title="Clinics" value={dashboardData.clinics} />
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
