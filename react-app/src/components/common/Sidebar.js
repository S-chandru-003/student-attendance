import React from 'react';

function Sidebar({ activeTab, setActiveTab, menuItems }) {
  return (
    <div className="col-md-3">
      <div className="list-group">
        {menuItems.map(item => (
          <button 
            key={item.key}
            className={`list-group-item list-group-item-action ${activeTab === item.key ? 'active' : ''}`}
            onClick={() => setActiveTab(item.key)}
          >
            {item.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export default Sidebar;