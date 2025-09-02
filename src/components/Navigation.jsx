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
				<svg className='w-6 h-6' viewBox='0 0 24 24' fill='none' xmlns='http://www.w3.org/2000/svg'>
					<path d='M8.50004 11.5C6.56704 9.56704 6.56704 6.43303 8.50004 4.50004C10.433 2.56704 13.567 2.56704 15.5 4.50004C17.433 6.43303 17.433 9.56704 15.5 11.5L12 15L8.50004 11.5Z' stroke='currentColor' strokeWidth='2.5'/>
					<path d='M11 8H13' stroke='currentColor' strokeWidth='2'/>
					<path d='M3 21.0001H1.75C1.75 21.4333 1.97432 21.8356 2.34284 22.0634C2.71136 22.2911 3.17153 22.3118 3.55902 22.1181L3 21.0001ZM9 18.0001L9.55902 16.882L9 16.6025L8.44098 16.882L9 18.0001ZM15 21.0001L14.441 22.1181L15 22.3976L15.559 22.1181L15 21.0001ZM21 18.0001L21.559 19.1181L22.25 18.7726V18.0001H21ZM3 11.5H1.75V21.0001H3H4.25V11.5H3ZM3 21.0001L3.55902 22.1181L9.55902 19.1181L9 18.0001L8.44098 16.882L2.44098 19.882L3 21.0001ZM9 18.0001L8.44098 19.1181L14.441 22.1181L15 21.0001L15.559 19.882L9.55902 16.882L9 18.0001ZM15 21.0001L15.559 22.1181L21.559 19.1181L21 18.0001L20.441 16.882L14.441 19.882L15 21.0001ZM21 18.0001H22.25V9.5H21H19.75V18.0001H21Z' fill='currentColor'/>
				</svg>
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
