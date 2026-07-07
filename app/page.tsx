'use client';
import Head from 'next/head';

export default function MaintenancePage() {
  return (
    <>
      <Head>
        <title>Maintenance | Comzetrain</title>
        {/* Dies sagt Google: Nicht indexieren und nicht den Links auf der Seite folgen */}
        <meta name="robots" content="noindex, nofollow" />
      </Head>

      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh',
        backgroundColor: '#ffffff',
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
        color: '#1a1a1a',
        textAlign: 'center',
        padding: '20px',
        animation: 'fadeIn 1.5s ease-in'
      }}>
        <style>{`
          @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        `}</style>
        
        <div>
          <h1 style={{ 
            fontWeight: 200, 
            letterSpacing: '0.3em', 
            textTransform: 'uppercase', 
            fontSize: '1.8rem', 
            marginBottom: '20px' 
          }}>
            Maintenance
          </h1>
          
          <div style={{ 
            width: '60px', 
            height: '1px', 
            backgroundColor: '#1a1a1a', 
            margin: '0 auto 25px auto' 
          }}></div>
          
          <p style={{ 
            fontWeight: 300, 
            fontSize: '1rem', 
            color: '#666', 
            letterSpacing: '0.05em',
            maxWidth: '400px',
            margin: '0 auto'
          }}>
            We are currently working on a new digital experience. 
            Thank you for your patience.
          </p>

          <a 
            href="mailto:marco.adam81@yahoo.de" 
            style={{
              display: 'inline-block',
              marginTop: '40px',
              padding: '12px 30px',
              border: '1px solid #1a1a1a',
              textDecoration: 'none',
              color: '#1a1a1a',
              fontSize: '0.75rem',
              textTransform: 'uppercase',
              letterSpacing: '0.2em',
              transition: 'all 0.4s ease',
              cursor: 'pointer'
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.backgroundColor = '#1a1a1a';
              e.currentTarget.style.color = '#ffffff';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.backgroundColor = 'transparent';
              e.currentTarget.style.color = '#1a1a1a';
            }}
          >
            Contact Us
          </a>
        </div>
      </div>
    </>
  );
}