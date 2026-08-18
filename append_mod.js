const fs = require('fs');
const css = fs.readFileSync('client/src/index.css', 'utf8');

// Strip out the Google Material Design Theme that starts at /* Google Material Design Theme */
const split = css.split('/* Google Material Design Theme */');
let newCss = split[0];

const modernStyles = `
/* Modern Bento UI Design Theme */
.mod-bg {
  background-color: #09090B;
  min-height: 100vh;
  display: flex;
  color: #FAFAFA;
  font-family: 'Inter', sans-serif;
  letter-spacing: -0.01em;
}

.mod-sidebar {
  width: 250px;
  background-color: #09090B;
  border-right: 1px solid #27272A;
  display: flex;
  flex-direction: column;
  height: 100vh;
  position: sticky;
  top: 0;
}

.mod-brand {
  padding: 1.5rem;
  font-size: 1.125rem;
  font-weight: 600;
  color: #FAFAFA;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 1rem;
}

.mod-nav {
  padding: 0 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  flex: 1;
}

.mod-nav-item {
  padding: 0.5rem 0.75rem;
  border-radius: 6px;
  font-size: 0.875rem;
  font-weight: 500;
  color: #A1A1AA;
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

.mod-nav-item:hover {
  background-color: #27272A;
  color: #FAFAFA;
}

.mod-nav-item.active {
  background-color: #27272A;
  color: #FAFAFA;
}

.mod-nav-footer {
  padding: 1rem;
}

.mod-main {
  flex: 1;
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.mod-header {
  height: 64px;
  background-color: rgba(9, 9, 11, 0.8);
  backdrop-filter: blur(8px);
  border-bottom: 1px solid #27272A;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 2rem;
  position: sticky;
  top: 0;
  z-index: 50;
}

.mod-content {
  padding: 2rem;
  max-width: 1400px;
  width: 100%;
  margin: 0 auto;
}

/* Bento Cards */
.mod-card {
  background-color: #09090B;
  border: 1px solid #27272A;
  border-radius: 12px;
  padding: 1.5rem;
}

.bento-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
  margin-bottom: 1.5rem;
}

.bento-stat {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.bento-stat-label {
  font-size: 0.875rem;
  font-weight: 500;
  color: #A1A1AA;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.bento-stat-val {
  font-size: 2rem;
  font-weight: 700;
  color: #FAFAFA;
  letter-spacing: -0.025em;
}

/* Buttons */
.mod-btn {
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

.mod-btn-primary {
  background-color: #FAFAFA;
  color: #09090B;
}
.mod-btn-primary:hover {
  background-color: #E4E4E7;
}

.mod-btn-outline {
  background-color: transparent;
  color: #FAFAFA;
  border: 1px solid #27272A;
}
.mod-btn-outline:hover {
  background-color: #27272A;
}

.mod-btn-danger {
  background-color: transparent;
  color: #EF4444;
  border: 1px solid #27272A;
}
.mod-btn-danger:hover {
  background-color: #450A0A;
  border-color: #7F1D1D;
}

/* Tables */
.mod-table-wrapper {
  background-color: #09090B;
  border: 1px solid #27272A;
  border-radius: 12px;
  overflow: hidden;
}

.mod-table {
  width: 100%;
  border-collapse: collapse;
}

.mod-table th {
  padding: 1rem 1.25rem;
  text-align: left;
  font-size: 0.875rem;
  font-weight: 500;
  color: #A1A1AA;
  border-bottom: 1px solid #27272A;
}

.mod-table td {
  padding: 1rem 1.25rem;
  font-size: 0.875rem;
  color: #FAFAFA;
  border-bottom: 1px solid #27272A;
}

.mod-table tr:last-child td {
  border-bottom: none;
}

.mod-table tr:hover td {
  background-color: #18181B;
}

.mod-badge {
  padding: 0.25rem 0.5rem;
  border-radius: 4px;
  font-size: 0.75rem;
  font-weight: 500;
  background-color: #27272A;
  color: #FAFAFA;
}

/* Inputs & Modals */
.mod-input {
  width: 100%;
  padding: 0.625rem 0.75rem;
  background-color: #09090B;
  border: 1px solid #27272A;
  border-radius: 6px;
  font-size: 0.875rem;
  color: #FAFAFA;
  transition: border-color 0.2s;
}
.mod-input:focus {
  outline: none;
  border-color: #52525B;
}

.mod-modal-overlay {
  position: fixed;
  inset: 0;
  background-color: rgba(9, 9, 11, 0.8);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  backdrop-filter: blur(4px);
}

.mod-dialog {
  background-color: #09090B;
  border: 1px solid #27272A;
  border-radius: 12px;
  width: 100%;
  max-width: 500px;
  max-height: 90vh;
  overflow-y: auto;
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
}

.mod-dialog-header {
  padding: 1.5rem;
  border-bottom: 1px solid #27272A;
  font-size: 1.125rem;
  font-weight: 600;
  color: #FAFAFA;
}

.mod-dialog-body {
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.mod-dialog-footer {
  padding: 1.25rem 1.5rem;
  border-top: 1px solid #27272A;
  display: flex;
  justify-content: flex-end;
  gap: 0.75rem;
}
`;

fs.writeFileSync('client/src/index.css', newCss + modernStyles);
console.log('Appended Modern styles to index.css');
