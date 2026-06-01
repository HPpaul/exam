const Dashboard = () => {
    return (
        <div>
            <h1 style={{ marginBottom: '20px' }}>Dashboard</h1>
            <div className="grid">
                <div className="card" style={{ borderLeft: '5px solid #0275d8' }}>
                    <h3 style={{ margin: '0 0 10px 0', color: '#555' }}>System Overview</h3>
                    <p>Welcome to the Stock Management System. Use the top navigation bar to manage your inventory, warehouses, and view reports.</p>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
