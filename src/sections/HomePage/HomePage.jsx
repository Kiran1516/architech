import Hero from '../Hero/Hero';
import Vision from '../Vision/Vision';


const HomePage = () => {
  return (
    <main>
      <Hero />
      <Vision />
      

      <footer
        className="footer"
        style={{  borderTop: '0.1px solid var(--border-color)' }}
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
