import Layout from '../components/Layout';

const User = () => {
  return (
    <Layout>
      <div>
        <h1 className="text-2xl font-bold text-gray-800 mb-4">Dashboard</h1>
        <div className="bg-white rounded-lg shadow-sm p-6">
          <p className="text-gray-600">Welcome to the admin panel!</p>
        </div>
      </div>
    </Layout>
  );
};

export default User;