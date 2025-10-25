import React, { useState, useEffect } from 'react';

const MakeBillModal = ({ isOpen, onClose, rows, renderMedia }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredCards, setFilteredCards] = useState([]);

  useEffect(() => {
    // ... (This useEffect for filtering remains the same)
    if (searchTerm.trim() === '') {
      setFilteredCards([]);
      return;
    }
    const filtered = rows.filter(row => 
      row.contractNo.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredCards(filtered);
  }, [searchTerm, rows]);

  useEffect(() => {
    // ... (This useEffect for the Escape key remains the same)
    const handleEsc = (event) => {
      if (event.keyCode === 27) onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => {
      window.removeEventListener('keydown', handleEsc);
    };
  }, [onClose]);
  
  // --- ADDED: Handler for the "Send Email" button ---
  const handleSendEmail = () => {
    if (filteredCards.length > 0) {
      // Get the client name from the first card (it will be the same for all)
      const clientName = filteredCards[0].billTo;
      if (clientName) {
        alert(`The mail will be sent to ${clientName}.`);
      } else {
        alert("The mail will be sent to the client.");
      }
    }
  };

  // --- ADDED: Placeholder handler for the "Upload Bill" button ---
  const handleUploadConsolidatedBill = () => {
    // This would trigger a file input similar to the main page,
    // but for the entire contract shown in the modal.
    alert('Consolidated bill upload functionality can be implemented here.');
  };

  if (!isOpen) {
    return null;
  }

  return (
    <div style={styles.modalOverlay} onClick={onClose}>
      <div style={styles.modalContent} onClick={(e) => e.stopPropagation()}>
        <div style={styles.modalHeader}>
          <h2>Make Bill from Service Cards</h2>
          <button onClick={onClose} style={styles.closeButton}>&times;</button>
        </div>
        
        <div style={styles.modalBody}>
          <div style={styles.searchContainer}>
            <span style={styles.searchIcon}>🔍</span>
            <input
              type="text"
              placeholder="Enter Contract No to filter cards (e.g., A/32)..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={styles.searchInput}
              autoFocus
            />
          </div>
          
          <div style={styles.resultsContainer}>
            {/* ... (The results mapping logic remains the same) ... */}
            {searchTerm && filteredCards.length > 0 ? (
              filteredCards.map(card => (
                <div key={card.serviceId} style={styles.cardItem}>
                  <strong style={styles.cardLabel}>{card.serviceCardLabel}</strong>
                  <div style={styles.imagePair}>
                    <div style={styles.mediaContainer}>
                      <span style={styles.mediaLabel}>Front</span>
                      {renderMedia(card.cardFrontImage)}
                    </div>
                    <div style={styles.mediaContainer}>
                      <span style={styles.mediaLabel}>Back</span>
                      {renderMedia(card.cardBackImage)}
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div style={styles.emptyState}>
                <div style={styles.emptyStateIcon}>📂</div>
                <h3>{searchTerm ? 'No Matching Cards Found' : 'Find Service Cards'}</h3>
                <p>{searchTerm ? 'Try a different contract number.' : 'Enter a contract number above to see the relevant service cards for this billing period.'}</p>
              </div>
            )}
          </div>
        </div>
        
        {/* --- ADDED: Modal footer with action buttons --- */}
        {/* This footer only appears if there are cards to show */}
        {filteredCards.length > 0 && (
            <div style={styles.modalFooter}>
                <button style={styles.secondaryButton} onClick={handleUploadConsolidatedBill}>
                    Upload Bill
                </button>
                <button style={styles.actionButton} onClick={handleSendEmail}>
                    Send Email
                </button>
            </div>
        )}
      </div>
    </div>
  );
};

// --- MODIFIED: Added styles for the new footer and buttons ---
const styles = {
    // ... (all previous styles are the same)
    modalOverlay: { position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0, 0, 0, 0.6)', zIndex: 1000, display: 'flex', justifyContent: 'center', alignItems: 'center', backdropFilter: 'blur(5px)', transition: 'opacity 0.3s ease', opacity: 1 },
    modalContent: { background: '#f8f9fa', borderRadius: '12px', width: '90%', maxWidth: '1000px', maxHeight: '90vh', display: 'flex', flexDirection: 'column', boxShadow: '0 10px 30px rgba(0,0,0,0.2)', transform: 'translateY(0)', transition: 'transform 0.3s ease' },
    modalHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px 25px', borderBottom: '1px solid #dee2e6' },
    closeButton: { background: 'none', border: 'none', fontSize: '2.5rem', cursor: 'pointer', color: '#6c757d', lineHeight: 1 },
    modalBody: { flex: 1, padding: '25px', overflowY: 'auto' },
    searchContainer: { position: 'relative', marginBottom: '25px' },
    searchIcon: { position: 'absolute', top: '50%', left: '15px', transform: 'translateY(-50%)', color: '#adb5bd', fontSize: '1.2rem' },
    searchInput: { width: '100%', padding: '15px 15px 15px 50px', fontSize: '16px', borderRadius: '8px', border: '1px solid #ced4da', backgroundColor: '#fff', transition: 'border-color 0.2s ease, box-shadow 0.2s ease', '&:focus': { borderColor: '#80bdff', outline: '0', boxShadow: '0 0 0 0.2rem rgba(0,123,255,.25)' } },
    resultsContainer: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px', minHeight: '200px' },
    cardItem: { background: '#ffffff', border: '1px solid #e9ecef', borderRadius: '10px', padding: '15px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)', transition: 'transform 0.2s ease, box-shadow 0.2s ease', '&:hover': { transform: 'translateY(-5px)', boxShadow: '0 8px 12px rgba(0,0,0,0.1)' } },
    cardLabel: { display: 'block', marginBottom: '15px', fontWeight: '600', color: '#212529', fontSize: '16px', textAlign: 'center', borderBottom: '1px solid #f1f3f4', paddingBottom: '10px' },
    imagePair: { display: 'flex', justifyContent: 'space-around', gap: '10px' },
    mediaContainer: { textAlign: 'center' },
    mediaLabel: { display: 'block', fontSize: '12px', color: '#6c757d', marginBottom: '5px', textTransform: 'uppercase' },
    emptyState: { gridColumn: '1 / -1', textAlign: 'center', padding: '40px 20px', color: '#6c757d' },
    emptyStateIcon: { fontSize: '4rem', marginBottom: '15px' },

    // --- ADDED STYLES ---
    modalFooter: {
        padding: '20px 25px',
        borderTop: '1px solid #dee2e6',
        display: 'flex',
        justifyContent: 'flex-end',
        gap: '15px',
        backgroundColor: '#fff',
        borderBottomLeftRadius: '12px',
        borderBottomRightRadius: '12px',
    },
    actionButton: {
        background: "#007bff",
        color: "#fff",
        border: "none",
        padding: "10px 20px",
        borderRadius: "5px",
        cursor: "pointer",
        fontSize: "16px",
        fontWeight: "500",
        transition: "background-color 0.2s ease",
        '&:hover': { background: "#0056b3" },
    },
    secondaryButton: {
        background: "#6c757d",
        color: "#fff",
        border: "none",
        padding: "10px 20px",
        borderRadius: "5px",
        cursor: "pointer",
        fontSize: "16px",
        fontWeight: "500",
        transition: "background-color 0.2s ease",
        '&:hover': { background: "#5a6268" },
    },
};

export default MakeBillModal;