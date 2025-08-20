import React from "react";
import { useAuth } from "../contexts/AuthContext";

const Navbar = function ({ cityName = "北京市" }) {
	const { signOut } = useAuth();

	const handleLogout = async () => {
		try {
			await signOut();
		} catch (error) {
			console.error("退出登录失败:", error);
		}
	};

	return (
		<div className='flex  w-full justify-between items-center'>
			<div className='flex items-center gap-3'>
				<img
					src='../src/assets/icons/ico-map.svg'
					alt='location'
					className='w-6 h-6 '
				/>
				<h1 className='text-xl font-medium'>{cityName}</h1>
			</div>
			<button
				onClick={handleLogout}
				className='px-4 py-2 text-gray-600 hover:text-red-500 transition-colors duration-200 font-medium'
				title='退出登录'
			>
				退出登录
			</button>
		</div>
	);
};

export default Navbar;
