import Hero from '../Hero/Hero';
import Completion from '../Completion/Completion';
import Execution from '../Execution/Execution';
import Feasibility from '../Feasibility/Feasibility';
import SiteDiscovery from '../SiteDiscovery/SiteDiscovery';


const HomePage = () => {
  return (
    <main>
      <Hero />
      <Completion />
      <Execution />
      <Feasibility />
      <SiteDiscovery/>
      
      

      <footer
        className="footer"
        style={{  borderTop: '1px solid var(--border-color)' }}
      >
        <div
          className="container"
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            color: 'var(--text-secondary)',
            fontSize: '0.85rem',
          }}
        >
          
        </div>
      </footer>
    </main>
  );
};

export default HomePage;
