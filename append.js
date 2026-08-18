const fs = require('fs');
const css = fs.readFileSync('client/src/index.css', 'utf8');

// Strip out the futuristic theme that starts at /* Futuristic Light Theme */
const split = css.split('/* Futuristic Light Theme */');
let newCss = split[0];

const enterpriseStyles = `
/* Enterprise Minimalist Theme */
.ent-bg {
  background-color: #F9FAFB;
  min-height: 100vh;
  display: flex;
  color: #111827;
  font-family: 'Inter', sans-serif;
}

.ent-sidebar {
  width: 260px;
  background-color: #FFFFFF;
  border-right: 1px solid #E5E7EB;
  display: flex;
  flex-direction: column;
  height: 100vh;
  position: sticky;
  top: 0;
}

.ent-brand {
  padding: 1.5rem;
  font-size: 1.25rem;
  font-weight: 700;
  color: #111827;
  border-bottom: 1px solid #E5E7EB;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.ent-nav {
  padding: 1.5rem 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  flex: 1;
}

.ent-nav-item {
  padding: 0.75rem 1rem;
  border-radius: 6px;
  font-size: 0.875rem;
  font-weight: 500;
  color: #4B5563;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  cursor: pointer;
  border: none;
  background: transparent;
  width: 100%;
  text-align: left;
  transition: all 0.2s;
}

.ent-nav-item:hover {
  background-color: #F3F4F6;
  color: #111827;
}

.ent-nav-item.active {
  background-color: #EFF6FF;
  color: #2563EB;
}

.ent-nav-footer {
  padding: 1rem;
  border-top: 1px solid #E5E7EB;
}

.ent-main {
  flex: 1;
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.ent-header {
  height: 70px;
  background-color: #FFFFFF;
  border-bottom: 1px solid #E5E7EB;
  display: flex;
  justify-content: flex-end;
  align-items: center;
  padding: 0 2rem;
}

.ent-header-user {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.ent-avatar {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background-color: #E5E7EB;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  color: #4B5563;
}

.ent-content {
  padding: 2rem;
  max-width: 1400px;
  width: 100%;
  margin: 0 auto;
}

.ent-page-title {
  font-size: 1.5rem;
  font-weight: 600;
  color: #111827;
  margin-bottom: 1.5rem;
}

/* Cards */
.ent-stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;
}

.ent-card {
  background-color: #FFFFFF;
  border: 1px solid #E5E7EB;
  border-radius: 8px;
  padding: 1.5rem;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
}

.ent-stat-title {
  font-size: 0.875rem;
  font-weight: 500;
  color: #6B7280;
  margin-bottom: 0.5rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.ent-stat-value {
  font-size: 2.25rem;
  font-weight: 600;
  color: #111827;
}

/* Tables */
.ent-table-container {
  background: #FFFFFF;
  border: 1px solid #E5E7EB;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
}

.ent-table {
  width: 100%;
  border-collapse: collapse;
  text-align: left;
}

.ent-table th {
  padding: 1rem 1.5rem;
  font-size: 0.75rem;
  font-weight: 600;
  color: #6B7280;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  background-color: #F9FAFB;
  border-bottom: 1px solid #E5E7EB;
}

.ent-table td {
  padding: 1rem 1.5rem;
  font-size: 0.875rem;
  color: #374151;
  border-bottom: 1px solid #E5E7EB;
}

.ent-table tr:last-child td {
  border-bottom: none;
}

.ent-badge {
  display: inline-flex;
  padding: 0.125rem 0.625rem;
  border-radius: 9999px;
  font-size: 0.75rem;
  font-weight: 500;
}
.ent-badge-blue { background: #EFF6FF; color: #1D4ED8; }
.ent-badge-gray { background: #F3F4F6; color: #4B5563; }

/* Buttons & Inputs */
.btn-ent {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 0.5rem 1rem;
  border-radius: 6px;
  font-weight: 500;
  font-size: 0.875rem;
  cursor: pointer;
  border: 1px solid transparent;
  transition: all 0.2s;
}

.btn-ent-primary {
  background-color: #2563EB;
  color: #FFFFFF;
}
.btn-ent-primary:hover { background-color: #1D4ED8; }

.btn-ent-secondary {
  background-color: #FFFFFF;
  color: #374151;
  border-color: #D1D5DB;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
}
.btn-ent-secondary:hover { background-color: #F9FAFB; }

.btn-ent-danger {
  background-color: #FFFFFF;
  color: #DC2626;
  border-color: #FCA5A5;
}
.btn-ent-danger:hover { background-color: #FEF2F2; }

.ent-input {
  width: 100%;
  padding: 0.625rem 0.75rem;
  border: 1px solid #D1D5DB;
  border-radius: 6px;
  font-size: 0.875rem;
  color: #111827;
  background-color: #FFFFFF;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
}
.ent-input:focus {
  outline: none;
  border-color: #2563EB;
  box-shadow: 0 0 0 1px #2563EB;
}

/* Modal Overlay */
.ent-modal-overlay {
  position: fixed;
  inset: 0;
  background-color: rgba(17, 24, 39, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  backdrop-filter: blur(2px);
}
.ent-modal-content {
  background-color: #FFFFFF;
  border-radius: 8px;
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
  width: 100%;
  max-width: 600px;
  max-height: 90vh;
  overflow-y: auto;
}
.ent-modal-header {
  padding: 1.25rem 1.5rem;
  border-bottom: 1px solid #E5E7EB;
  font-size: 1.125rem;
  font-weight: 600;
  color: #111827;
}
.ent-modal-body {
  padding: 1.5rem;
}
.ent-modal-footer {
  padding: 1.25rem 1.5rem;
  border-top: 1px solid #E5E7EB;
  background-color: #F9FAFB;
  display: flex;
  justify-content: flex-end;
  gap: 0.75rem;
  border-bottom-left-radius: 8px;
  border-bottom-right-radius: 8px;
}
`;

fs.writeFileSync('client/src/index.css', newCss + enterpriseStyles);
console.log('Appended Enterprise styles to index.css');
