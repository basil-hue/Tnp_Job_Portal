const fs = require('fs');
const css = fs.readFileSync('client/src/index.css', 'utf8');

// Strip out the enterprise theme that starts at /* Enterprise Minimalist Theme */
const split = css.split('/* Enterprise Minimalist Theme */');
let newCss = split[0];

const materialStyles = `
/* Google Material Design Theme */
.md-bg {
  background-color: #F0F2F5;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  color: #202124;
  font-family: 'Roboto', 'Inter', sans-serif;
}

.md-app-bar {
  background-color: #FFFFFF;
  box-shadow: 0 1px 2px 0 rgba(60,64,67,0.3), 0 1px 3px 1px rgba(60,64,67,0.15);
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 1.5rem;
  height: 64px;
  position: sticky;
  top: 0;
  z-index: 100;
}

.md-brand {
  font-size: 1.375rem;
  font-weight: 500;
  color: #5F6368;
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.md-tabs {
  display: flex;
  height: 100%;
}

.md-tab {
  padding: 0 1.5rem;
  height: 100%;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  background: transparent;
  border: none;
  font-size: 0.875rem;
  font-weight: 500;
  color: #5F6368;
  cursor: pointer;
  position: relative;
  transition: color 0.2s, background-color 0.2s;
}

.md-tab:hover {
  background-color: #F8F9FA;
  color: #202124;
}

.md-tab.active {
  color: #1A73E8;
}

.md-tab.active::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 3px;
  background-color: #1A73E8;
  border-top-left-radius: 3px;
  border-top-right-radius: 3px;
}

.md-avatar-btn {
  background: transparent;
  border: 1px solid #DADCE0;
  padding: 0.25rem 1rem;
  border-radius: 100px;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-weight: 500;
  color: #3C4043;
  cursor: pointer;
  transition: background 0.2s;
}
.md-avatar-btn:hover {
  background: #F8F9FA;
}

.md-main {
  flex: 1;
  padding: 2rem;
  max-width: 1400px;
  width: 100%;
  margin: 0 auto;
}

/* Cards */
.md-card {
  background-color: #FFFFFF;
  border-radius: 16px;
  box-shadow: 0 1px 2px 0 rgba(60,64,67,0.3), 0 1px 3px 1px rgba(60,64,67,0.15);
  overflow: hidden;
  transition: box-shadow 0.2s, transform 0.2s;
}

.md-card-hoverable:hover {
  box-shadow: 0 4px 6px 0 rgba(60,64,67,0.3), 0 4px 8px 3px rgba(60,64,67,0.15);
  transform: translateY(-2px);
}

.md-stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;
}

.md-stat-card {
  padding: 1.5rem;
  display: flex;
  align-items: center;
  gap: 1.25rem;
}

.md-stat-icon {
  width: 56px;
  height: 56px;
  border-radius: 50%;
  background-color: #E8F0FE;
  color: #1A73E8;
  display: flex;
  align-items: center;
  justify-content: center;
}

.md-stat-info h3 {
  margin: 0;
  font-size: 2rem;
  font-weight: 400;
  color: #202124;
}

.md-stat-info span {
  font-size: 0.875rem;
  color: #5F6368;
  font-weight: 500;
}

/* Buttons */
.md-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 0 1.5rem;
  height: 36px;
  border-radius: 18px;
  font-weight: 500;
  font-size: 0.875rem;
  cursor: pointer;
  border: none;
  transition: all 0.2s;
}

.md-btn-primary {
  background-color: #1A73E8;
  color: #FFFFFF;
  box-shadow: 0 1px 2px 0 rgba(60,64,67,0.3), 0 1px 3px 1px rgba(60,64,67,0.15);
}
.md-btn-primary:hover {
  background-color: #174EA6;
  box-shadow: 0 2px 3px 0 rgba(60,64,67,0.3), 0 2px 6px 2px rgba(60,64,67,0.15);
}

.md-btn-outline {
  background-color: transparent;
  color: #1A73E8;
  border: 1px solid #DADCE0;
}
.md-btn-outline:hover {
  background-color: #F8F9FA;
}

.md-btn-danger {
  color: #D93025;
  background-color: transparent;
}
.md-btn-danger:hover {
  background-color: #FCE8E6;
}

/* Data Tables */
.md-table {
  width: 100%;
  border-collapse: collapse;
}

.md-table th {
  padding: 1rem 1.5rem;
  text-align: left;
  font-size: 0.875rem;
  font-weight: 500;
  color: #5F6368;
  border-bottom: 1px solid #DADCE0;
}

.md-table td {
  padding: 1rem 1.5rem;
  font-size: 0.875rem;
  color: #202124;
  border-bottom: 1px solid #DADCE0;
}

.md-table tr:hover td {
  background-color: #F8F9FA;
}

/* Inputs & Modals */
.md-input {
  width: 100%;
  background-color: #F1F3F4;
  border: none;
  border-bottom: 2px solid transparent;
  padding: 1rem;
  border-radius: 4px 4px 0 0;
  font-size: 1rem;
  color: #202124;
  transition: background-color 0.2s, border-color 0.2s;
}
.md-input:focus {
  outline: none;
  background-color: #E8EAED;
  border-color: #1A73E8;
}

.md-modal-overlay {
  position: fixed;
  inset: 0;
  background-color: rgba(32, 33, 36, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.md-dialog {
  background-color: #FFFFFF;
  border-radius: 16px;
  box-shadow: 0 11px 15px -7px rgba(0,0,0,0.2), 0 24px 38px 3px rgba(0,0,0,0.14), 0 9px 46px 8px rgba(0,0,0,0.12);
  width: 100%;
  max-width: 560px;
  max-height: 90vh;
  overflow-y: auto;
}

.md-dialog-header {
  padding: 1.5rem 1.5rem 0.5rem;
  font-size: 1.5rem;
  font-weight: 400;
  color: #202124;
}

.md-dialog-body {
  padding: 1rem 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.md-dialog-footer {
  padding: 1rem 1.5rem 1.5rem;
  display: flex;
  justify-content: flex-end;
  gap: 0.5rem;
}
`;

fs.writeFileSync('client/src/index.css', newCss + materialStyles);
console.log('Appended Material styles to index.css');
