import React from "react";

function Layout({ children }) {
	return (
		<div className='bg-neutral-100 px-12 py-12 min-h-screen'>
			<div className='flex flex-row gap-[120px] pl-[112px] pr-10 py-12 bg-white w-full rounded-sm relative overflow-hidden'>
				{children}
			</div>
		</div>
	);
}

export default Layout;
