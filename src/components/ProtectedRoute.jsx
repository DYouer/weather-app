import { Navigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

const ProtectedRoute = ({ children }) => {
	const { user, loading } = useAuth();

	// 如果正在加载，显示加载状态
	if (loading) {
		return (
			<div className='min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-400 to-purple-600'>
				<div className='bg-white p-8 rounded-lg shadow-lg'>
					<div className='flex items-center space-x-2'>
						<div className='animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600'></div>
						<span className='text-gray-700'>加载中...</span>
					</div>
				</div>
			</div>
		);
	}

	// 如果用户未登录，重定向到登录页面
	if (!user) {
		return <Navigate to='/login' replace />;
	}

	// 如果用户已登录，渲染子组件
	return children;
};

export default ProtectedRoute;
